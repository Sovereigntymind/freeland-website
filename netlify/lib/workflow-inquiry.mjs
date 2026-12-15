import { bounded } from './leads-delivery.mjs';

// The existing freeland-leads export accepts only Roadmap and partner records.
export const workflowStore = 'freeland-workflow-inquiries';
export const workflowId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const hasOnly = (value, keys) => object(value) && Object.keys(value).every(key => keys.includes(key));
const plain = (value, limit) => typeof value === 'string' && value.length <= limit && !/[\u0000-\u001f\u007f]/.test(value);

export async function readInput(request, budget) {
  const limit = 16384;
  if (Number(request.headers.get('content-length')) > limit) throw new RangeError();
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError();
  let size = 0;
  const chunks = [];
  try {
    for (;;) {
      const { done, value } = await budget.run(() => reader.read());
      if (done) break;
      size += value.byteLength;
      if (size > limit) throw new RangeError();
      chunks.push(Buffer.from(value));
    }
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } finally {
    void reader.cancel().catch(() => {});
  }
}

// Attribution is optional. Never store query strings, free-form campaign text,
// email addresses or arbitrary extra fields from the visitor's browser.
function attribution(raw) {
  const attr = object(raw) ? raw : {};
  const path = value => plain(value, 200) && /^\/(?!\/)[a-z0-9_/-]*$/i.test(value) ? value : '';
  const tag = value => plain(value, 100) && /^[a-z0-9_. -]+$/i.test(value) ? value : '';
  const utm = {};
  for (const key of ['source', 'medium', 'campaign', 'term', 'content']) utm[key] = tag(attr.utm?.[key]);
  return { landing_path: path(attr.landing_path), last_cta_path: path(attr.last_cta_path), last_cta_id: tag(attr.last_cta_id), utm };
}

export function validateWorkflow(value) {
  const form = { errors: { form: 'Reload the form and try again.' } };
  if (!object(value)) return form;
  if (value.contact_check != null && value.contact_check !== '') return { silent: true };
  if (!Number.isSafeInteger(value.elapsed_ms) || value.elapsed_ms < 0 || value.elapsed_ms > 86400000) return form;
  if (value.elapsed_ms < 2500) return { silent: true };
  if (!hasOnly(value, ['application_id', 'form_type', 'fields', 'hcaptcha_token', 'contact_check', 'elapsed_ms', 'attribution']) ||
      value.form_type !== 'workflow' || !plain(value.application_id, 36) || !workflowId.test(value.application_id) ||
      !hasOnly(value.fields, ['workflow']) || !hasOnly(value.fields.workflow, ['email', 'intent', 'task']) ||
      !plain(value.hcaptcha_token ?? '', 8192)) return form;
  const { email, task, intent } = value.fields.workflow;
  const errors = {};
  if (!plain(email, 254) || !/^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i.test(email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (typeof task !== 'string' || !task.trim() || task.length > 1200 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(task)) {
    errors.task = 'Describe the task in up to 1,200 characters.';
  }
  if (!['review', 'build'].includes(intent)) errors.intent = 'Choose a review or a custom build.';
  if (Object.keys(errors).length) return { errors };
  return {
    id: value.application_id.toLowerCase(),
    fields: { email: email.trim().toLowerCase(), task: task.trim().replace(/\r\n?/g, '\n'), intent },
    token: value.hcaptcha_token || '',
    attribution: attribution(value.attribution)
  };
}

// One internal message. Do not send these leads to the Roadmap autoresponder
// or allow visitor-controlled recipients, headers, template keys or reply URLs.
export async function notifyWorkflow(record, env, fetcher, budget, timeout = 5000) {
  if (!env.WEB3FORMS_KEY) return false;
  const label = record.fields.intent === 'review' ? 'Review' : 'Build';
  const safeText = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const alert = {
    access_key: env.WEB3FORMS_KEY,
    from_name: 'Freeland workflow inquiry',
    subject: (record.test ? '[SITE TEST] ' : '') + 'AI workflow inquiry - ' + label + ' - ' + record.id,
    application_id: record.id,
    message: [
      'Request: ' + label,
      'Contact: ' + safeText(record.fields.email),
      'Inquiry: ' + record.id,
      '',
      'Visitor-provided task:',
      safeText(record.fields.task)
    ].join('\n')
  };
  try {
    return await bounded(fetcher, 'https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(alert)
    }, Math.max(0, Math.min(timeout, budget.remaining() - 300)), async response =>
      response.ok && (await response.json()).success === true, budget);
  } catch {
    // An ambiguous send might have reached the provider. Never retry automatically.
    return false;
  }
}
