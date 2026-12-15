import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const forms = new Set(['roadmap', 'partner', 'workflow']);
const valid = (type, id) => forms.has(type) && typeof id === 'string' && uuid.test(id);
export const configured = secret => typeof secret === 'string' && secret.trim().length >= 32;
const digest = (nonce, answer) => createHash('sha256').update(nonce + '.' + answer).digest('hex');
const sign = (secret, type, id, challenge) => createHmac('sha256', secret)
  .update('freeland.form.v1.' + type + '.' + id + '.' + challenge).digest();

// A small amount of background work raises the cost of scripted form posts.
// The signature binds one answer to one form and ID. Exactly-once capture and
// rate limits still come from the handlers' conditional writes, never the UI.
export function issueProof(secret, type, id, now) {
  if (!configured(secret) || !valid(type, id)) return null;
  const nonce = randomBytes(16).toString('hex');
  const target = digest(nonce, randomInt(4096));
  const challenge = [now, nonce, target].join('.');
  return challenge + '.' + sign(secret, type, id, challenge).toString('hex');
}

export function verifyProof(secret, type, id, token, now) {
  if (!configured(secret) || !valid(type, id) || typeof token !== 'string' ||
      !/^\d{13}\.[a-f0-9]{32}\.[a-f0-9]{64}\.[a-f0-9]{64}\.(0|[1-9]\d{0,3})$/.test(token)) return false;
  const [issued, nonce, target, signature, answer] = token.split('.');
  const age = now - Number(issued);
  if (!Number.isFinite(age) || age < 750 || age > 300000 || Number(answer) >= 4096) return false;
  const expected = sign(secret, type, id, [issued, nonce, target].join('.'));
  return timingSafeEqual(expected, Buffer.from(signature, 'hex')) && target === digest(nonce, answer);
}
