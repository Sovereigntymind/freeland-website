/* The free guide form (/guide/) and the fit form (/fit/). Both use the AI inquiry endpoint, so each
   request is stored first and then emailed to Kevin. No answers enter analytics or browser storage. */
(function () {
  'use strict';
  const form = document.querySelector('form[data-ask]');
  if (!form) return;
  const guide = form.dataset.ask === 'guide';
  const formId = guide ? 'guide_request' : 'fit_request';
  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector('[data-form-status]');
  const trap = form.elements.contact_check;
  const EMAIL = 'kevin@freelandme.com';
  const loadedAt = Date.now();
  const WHO = {
    sales: ['Yearly sales', 'Choose a range.'], role: ['Role', 'Choose your role.'],
    name: ['Name', 'Add your name.'], email: ['Email', 'Add a valid email, like you@company.com.']
  };
  const RULES = guide ? {
    job: ['Job holding them back', 'Choose the job that fits best.'], ...WHO,
    phone: ['Phone', 'Add a full phone number.']
  } : {
    help: ['Wants help with', 'Tell us what you want help with, in up to 600 characters.'],
    when: ['Wants it fixed', 'Choose a time frame.'], spend: ['Marketing spend', 'Choose a range.'],
    website: ['Website', 'Add your website, like yourcompany.com.'], ...WHO
  };
  let busy = false, saved = false, started = false, retryAt = 0, attempt = null;

  form.addEventListener('submit', submit);
  function uuid() {
    if (window.crypto.randomUUID) return window.crypto.randomUUID();
    const b = window.crypto.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    return Array.from(b, (x, i) => ([4, 6, 8, 10].includes(i) ? '-' : '') + x.toString(16).padStart(2, '0')).join('');
  }
  let source = {};
  try { source = window.FL.attribution() || {}; } catch (_) { /* Analytics is optional. */ }
  const cta = /^[a-z0-9_-]{1,100}$/i.test(source.last_cta_id || '') ? source.last_cta_id : '';
  function track(name, params, response) {
    try { window.FL.formEvent(name, { form_id: formId, ...params }, response); } catch (_) { /* Never blocks the form. */ }
  }
  function start() { if (!started) { started = true; track('form_start'); } }
  function say(title, text, withEmail) {
    status.textContent = '';
    const h = document.createElement('h3'), p = document.createElement('p');
    h.textContent = title; p.textContent = text + (withEmail ? ' You can also email ' : '');
    if (withEmail) { const a = document.createElement('a'); a.href = 'mailto:' + EMAIL; a.textContent = EMAIL; p.append(a, '.'); }
    status.append(h, p); status.hidden = false; status.focus();
  }
  function problem(type, title, text) { track('form_error', { error_type: type }); say(title, text, true); }
  function fieldError(name, text) {
    form.querySelector('[data-error-for="' + name + '"]').textContent = text;
    if (text) form.elements[name].setAttribute('aria-invalid', 'true'); else form.elements[name].removeAttribute('aria-invalid');
  }
  function check() {
    const data = {}; let first = null;
    for (const name of Object.keys(RULES)) {
      const value = data[name] = form.elements[name].value.trim();
      const bad = !value || value.length > (name === 'help' ? 600 : 254) ||
        (name === 'email' && !/^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i.test(value)) ||
        (name === 'phone' && value.replace(/\D/g, '').length < 10) ||
        (name === 'website' && !/^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(value));
      fieldError(name, bad ? RULES[name][1] : '');
      if (bad && !first) first = form.elements[name];
    }
    if (first) { track('form_error', { error_type: 'validation' }); first.focus(); return null; }
    return data;
  }
  if (!button || !status) return;
  if (!window.fetch || !window.crypto || typeof window.flFormProof !== 'function') return say('The form could not start.', 'Reload the page and try again.', true);
  const proof = window.flFormProof('workflow');
  let nextId = uuid();

  async function submit(event) {
    event.preventDefault();
    if (busy || saved) return;
    start();
    if (Date.now() < retryAt) return problem('rate_limited', 'Too many requests from this connection.', 'Try again later.');
    const data = check();
    if (!data) return;
    const title = guide ? 'FREE GUIDE REQUEST: send The AI Marketing Department' : 'FIT REQUEST: wants us to do the work';
    const lines = Object.keys(RULES).filter(k => k !== 'email').map(k => RULES[k][0] + ': ' + data[k]);
    const fields = { email: data.email, intent: guide ? 'review' : 'build', task: [title, ...lines].join('\n') };
    const signature = JSON.stringify(fields);
    if (!attempt || attempt.signature !== signature) { attempt = { id: nextId, signature }; nextId = uuid(); }
    const label = button.textContent;
    busy = button.disabled = true; button.textContent = 'Sending…'; status.hidden = true;
    let code = 0, body = null;
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 30000);
    try {
      const pending = proof.prepare(attempt.id), wait = 2600 - (Date.now() - loadedAt);
      if (wait > 0) await new Promise(r => setTimeout(r, wait));
      const token = await pending;
      if (!token) return problem('challenge_failed', 'That didn’t send.', 'Your answers are still here. Try again.');
      const response = await window.fetch(form.dataset.endpoint, {
        method: 'POST', mode: 'same-origin', redirect: 'error', referrerPolicy: 'no-referrer', signal: controller.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          application_id: attempt.id, form_type: 'workflow', fields: { workflow: fields }, form_proof: token,
          contact_check: trap.value, elapsed_ms: Math.min(Date.now() - loadedAt, 86400000),
          attribution: { landing_path: source.landing_path, last_cta_path: source.last_cta_path, last_cta_id: cta, utm: source.utm }
        })
      });
      code = response.status; body = await response.json().catch(() => null);
    } catch (_) {
      return problem('network', 'We couldn’t confirm that it sent.', 'Your answers are still here. Try again.');
    } finally {
      clearTimeout(timer); busy = button.disabled = false; button.textContent = label;
    }
    if (code === 200 && body && body.accepted === true && body.application_id === attempt.id) {
      saved = true;
      track('generate_lead', {
        application_id: attempt.id, source_page: source.last_cta_path || source.landing_path || location.pathname,
        originating_page: source.originating_page || source.landing_path || location.pathname, cta_id: cta || 'direct_' + formId
      }, { test: body.test === true || body.status === 'test' });
      form.reset();
      for (const child of Array.from(form.children)) if (child !== status) child.hidden = true;
      form.classList.add('sent');
      // Saved but the alert to Kevin was not confirmed: say so, with his address as the backup.
      if (!['delivered', 'test'].includes(body.status)) say('Your answers are saved.', 'We couldn’t confirm that Kevin was notified.', true);
      else if (guide) say('You’re on the list.', 'Kevin will email your copy as soon as it’s ready.');
      else say('Your answers are in.', 'Kevin reads every one and replies by email. If we can help, you’ll pick a time to talk.');
      return;
    }
    if (code === 200 && body && body.accepted === false) trap.value = '';
    if (code === 403) proof.reset();
    if (code === 409) attempt = null;
    if (code === 429) retryAt = Date.parse(body && body.retry_at) || 0;
    if (code === 400 && body && body.fields && body.fields.email) { fieldError('email', RULES.email[1]); form.elements.email.focus(); return; }
    if (code === 429) return problem('rate_limited', 'Too many requests from this connection.', 'Try again later.');
    problem(code === 200 ? 'unconfirmed' : 'server', 'We couldn’t confirm that it sent.', 'Your answers are still here. Try again.');
  }
  form.addEventListener('focusin', () => proof.prepare(attempt ? attempt.id : nextId), { once: true });
  form.addEventListener('input', event => {
    if (event.target === trap) return;
    start();
    if (RULES[event.target.name] && event.target.getAttribute('aria-invalid')) fieldError(event.target.name, '');
  });
  form.noValidate = true;
  button.disabled = false;
})();
