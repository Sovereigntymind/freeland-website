import { configured, issueProof } from '../lib/form-proof.mjs';

export const config = { path: '/api/form-proof' };
const response = (status, data) => Response.json(data, {
  status, headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }
});

// No form answers, contact data, cookies or database writes are needed here.
export function createHandler({ env = process.env, now = Date.now } = {}) {
  return async request => {
    if (request.method !== 'POST') return response(405, { error: 'method' });
    const site = request.headers.get('sec-fetch-site');
    if (site && site !== 'same-origin') return response(403, { error: 'origin' });
    if (!configured(env.FORM_PROOF_SECRET)) return response(503, { error: 'unavailable' });
    const challenge = issueProof(env.FORM_PROOF_SECRET, request.headers.get('x-form-type'),
      request.headers.get('x-application-id'), now());
    return challenge ? response(200, { challenge }) : response(400, { error: 'validation' });
  };
}
export default createHandler();
