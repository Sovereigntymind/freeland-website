import { getStore } from '@netlify/blobs';
import { boundedStore, deadline, storageFetch } from '../lib/leads-deadline.mjs';
import { configured, verifyProof } from '../lib/form-proof.mjs';
import { hashIP, hashPayload, increment, read, transition } from '../lib/leads-store.mjs';
import { notifyWorkflow, readInput, validateWorkflow, workflowStore } from '../lib/workflow-inquiry.mjs';

export const config = { path: '/api/workflow-inquiry' };
const json = (status, data) => new Response(JSON.stringify(data), {
  status,
  headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
});
const failure = (code, error, extra = {}) => json(code, { accepted: false, error, ...extra });
const unavailable = () => failure(503, 'server');
const inList = (email, list = '') => list.split(/[,;\s]+/).some(item => item.toLowerCase() === email);
const hourMs = 3600000;

function receipt(record) {
  return json(200, {
    accepted: true, application_id: record.id, status: record.delivery_status,
    ...(record.test ? { test: true } : {})
  });
}

export function createHandler({ store, env = process.env, fetcher = fetch, now = Date.now, clock, timeouts } = {}) {
  return async (request, context = {}) => {
    const budget = deadline(timeouts?.total, clock);
    if (request.method !== 'POST') return failure(405, 'validation', { fields: { form: 'Use POST.' } });
    if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') || '')) {
      return failure(400, 'validation', { fields: { form: 'Send JSON.' } });
    }
    let input;
    try {
      input = validateWorkflow(await readInput(request, budget));
    } catch (error) {
      return error.name === 'TimeoutError' ? unavailable()
        : failure(400, 'validation', { fields: { form: 'Send valid JSON no larger than 16 KB.' } });
    }
    if (input.silent) return json(200, { accepted: false });
    if (input.errors) return failure(400, 'validation', { fields: input.errors });
    if (!env.LEADS_IP_SALT || !configured(env.FORM_PROOF_SECRET)) return unavailable();

    const { id, fields, attribution } = input;
    const ip = context.ip || request.headers.get('x-nf-client-connection-ip') || null;
    const knownIP = ip && ip !== 'unknown';
    const payloadHash = hashPayload({ form_type: 'workflow', fields });
    const replay = snapshot => {
      if (!snapshot) return unavailable();
      return snapshot.data.payload_hash === payloadHash ? receipt(snapshot.data) : failure(409, 'conflict');
    };
    let captured;
    try {
      const db = boundedStore(store || getStore({
        name: workflowStore, consistency: 'strong', fetch: storageFetch(fetcher, budget)
      }), budget);
      // Proof expires. Replays disclose only a matching receipt,
      // and never trigger a second notification, including after an ambiguous send.
      const previous = await read(db, id);
      if (previous) return replay(previous);
      if (!verifyProof(env.FORM_PROOF_SECRET, 'workflow', id, input.token, now())) {
        const raced = await read(db, id);
        return raced ? replay(raced) : failure(403, 'challenge_failed');
      }

      // Conditional counters remember the ID. A retry after storage contention
      // can resume without double counting and rejected submissions store no PII.
      const timestamp = now(), hour = Math.floor(timestamp / hourMs);
      const ipBucket = knownIP ? hashIP(ip, env.LEADS_IP_SALT) : 'unknown';
      for (const [key, limit] of [['rl/ip/' + ipBucket + '/' + hour, knownIP ? 5 : 2], ['rl/site/' + hour, 60]]) {
        const result = await increment(db, key, limit, id);
        if (!result.allowed) {
          const raced = await read(db, id);
          if (raced) return replay(raced);
          if (result.contention) return unavailable();
          return failure(429, 'rate_limited', { retry_at: new Date((hour + 1) * hourMs).toISOString() });
        }
      }

      const recordOnly = inList(fields.email, env.TEST_EMAILS);
      const record = {
        id, form_type: 'workflow', fields, attribution,
        created_at: new Date(timestamp).toISOString(), payload_hash: payloadHash,
        test: recordOnly || inList(fields.email, env.TEST_DELIVERY_EMAILS),
        delivery_status: recordOnly ? 'test' : 'pending'
      };
      const saved = await db.set(id, JSON.stringify(record), { onlyIfNew: true });
      if (!saved.modified) return replay(await read(db, id));
      captured = record;
      if (recordOnly) return receipt(record);

      // Only the request that durably created the record may send this alert.
      const delivered = await notifyWorkflow(record, env, fetcher, budget, timeouts?.notification);
      const completed = await transition(db, id, {
        delivery_status: delivered ? 'delivered' : 'delivery_failed',
        delivery_completed_at: new Date(now()).toISOString()
      }, current => current.delivery_status === 'pending' && current.payload_hash === payloadHash);
      return receipt(completed || captured);
    } catch {
      // Never log contact details, task text, request headers or credentials.
      // A saved inquiry survives a failed provider or storage acknowledgment.
      return captured ? receipt(captured) : unavailable();
    }
  };
}

export default createHandler();
