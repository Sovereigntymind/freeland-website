/* Separate from Roadmap applications. Keep the request and retry ID on this page only. */
(function () {
  'use strict';
  const form = document.querySelector('#workflow-form');
  if (!form) return;
  const find = selector => form.querySelector(selector);
  const button = find('button[type="submit"]');
  const fields = find('[data-wf-fields]');
  const status = find('#wf-status');
  const task = find('#wf-task');
  const email = find('#wf-email');
  const intent = find('[name="intent"]');
  const estimate = find('[name="estimate"]');
  const trap = find('[name="contact_check"]');
  const slot = find('#wf-captcha');
  const key = (form.getAttribute('data-hcaptcha-sitekey') || '').trim();
  const endpoint = form.getAttribute('data-endpoint');
  const loadedAt = Date.now();
  const fallback = ' You can also email kevin@freelandme.com.';
  let ready = false, started = false, busy = false, saved = false;
  let retryAt = 0, attempt = null, loading = null;

  // Never allow a native submission, including on a file preview or an incomplete build.
  form.addEventListener('submit', submit);
  if (button) button.disabled = true;
  if (!status || !/^https?:$/.test(location.protocol)) return;
  if (!button || !fields || !task || !email || !intent || !estimate || !trap || !slot || !key ||
      !find('#wf-email-error') || !find('#wf-task-error') || endpoint !== '/api/workflow-inquiry' ||
      !window.fetch || !window.crypto || !(window.crypto.randomUUID || window.crypto.getRandomValues)) {
    message('This form is unavailable. Please email kevin@freelandme.com.');
    return;
  }

  function uuid() {
    if (window.crypto.randomUUID) return window.crypto.randomUUID();
    const bytes = window.crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 15) | 64;
    bytes[8] = (bytes[8] & 63) | 128;
    return Array.from(bytes, (byte, i) => ([4, 6, 8, 10].includes(i) ? '-' : '') + byte.toString(16).padStart(2, '0')).join('');
  }

  // Capture the referring CTA before on-page calculator and intent clicks change it.
  let source = {};
  try { source = window.FL.attribution() || {}; } catch (_) { /* Analytics is optional. */ }
  const attribution = {
    landing_path: source.landing_path, last_cta_path: source.last_cta_path,
    last_cta_id: /^[a-z0-9_-]{1,100}$/i.test(source.last_cta_id || '') ? source.last_cta_id : '', utm: source.utm
  };
  function track(name, params, response) {
    try { window.FL.formEvent(name, { form_id: 'workflow_inquiry', ...params }, response); }
    catch (_) { /* Tracking must not affect submission or confirmation. */ }
  }
  function start() {
    if (!started) { started = true; track('form_start'); }
  }
  function message(text, focus) {
    status.textContent = text;
    status.hidden = !text;
    if (focus) status.focus();
  }
  function problem(type, text) {
    track('form_error', { error_type: type });
    message(text + fallback, true);
  }
  function fieldError(input, text) {
    const error = find('#' + input.id + '-error');
    error.textContent = text;
    error.hidden = !text;
    if (text) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }
  function invalid(errors) {
    const first = errors.task ? task : errors.email ? email : null;
    if (!first) return problem('validation', 'Check your request and try again.');
    fieldError(task, errors.task ? 'Describe one recurring task in up to 1,000 characters.' : '');
    fieldError(email, errors.email ? 'Enter a valid email address, like you@example.com.' : '');
    track('form_error', { error_type: 'validation' });
    message('Check the highlighted fields and try again.');
    first.focus();
  }
  function setBusy(value) {
    busy = value;
    button.disabled = busy || saved;
    task.readOnly = email.readOnly = busy;
    form.setAttribute('aria-busy', String(busy));
  }

  // Preload on first interaction. A blocked or stalled script can be retried.
  function loadCaptcha() {
    if (loading) return loading;
    if (window.hcaptcha && window.hcaptcha.render) return Promise.resolve(window.hcaptcha);
    loading = new Promise(resolve => {
      const script = document.createElement('script');
      const timer = setTimeout(() => finish(null), 8000);
      function finish(api) {
        clearTimeout(timer);
        script.onerror = null;
        if (!api) script.remove();
        resolve(api);
      }
      window.flWorkflowHcaptchaReady = () => finish(window.hcaptcha || null);
      script.src = 'https://js.hcaptcha.com/1/api.js?render=explicit&onload=flWorkflowHcaptchaReady';
      script.async = true;
      script.onerror = () => finish(null);
      document.head.appendChild(script);
    }).catch(() => null).finally(() => { loading = null; });
    return loading;
  }
  // Both forms can appear on the Roadmap page. Reuse one loader, with a fresh challenge per request.
  if (document.querySelector('form[data-apply-form]')) window.flWorkflowCaptchaReady = loadCaptcha;
  async function captchaToken() {
    const api = await loadCaptcha();
    if (!api) return '';
    // One widget per attempt so late callbacks cannot authorize a later submission.
    return new Promise(resolve => {
      let widget = null, done = false, timer;
      const fail = () => finish('');
      function deadline(ms) {
        clearTimeout(timer);
        timer = setTimeout(fail, ms);
      }
      function finish(token) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        if (widget !== null) {
          try { api.reset(widget); } catch (_) { /* Already closed. */ }
          try { api.remove(widget); } catch (_) { /* Already removed. */ }
        }
        resolve(typeof token === 'string' ? token.trim() : '');
      }
      try {
        deadline(8000);
        widget = api.render(slot, {
          sitekey: key, size: 'invisible',
          'open-callback': () => { if (!done) deadline(120000); },
          'close-callback': fail, 'error-callback': fail, 'expired-callback': fail, 'chalexpired-callback': fail
        });
        api.execute(widget, { async: true }).then(result => finish(result && result.response), fail);
      } catch (_) { fail(); }
    });
  }

  async function send(payload) {
    const controller = window.AbortController ? new window.AbortController() : null;
    let timer;
    const limit = new Promise(resolve => {
      timer = setTimeout(() => {
        resolve({ code: 0 });
        if (controller) controller.abort();
      }, 30000);
    });
    try {
      const request = window.fetch(endpoint, {
        method: 'POST', mode: 'same-origin', redirect: 'error', referrerPolicy: 'no-referrer',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload), signal: controller ? controller.signal : undefined
      }).then(async response => ({ code: response.status, body: await response.json().catch(() => null) }));
      // The deadline also covers a stalled response body. Ignore any late receipt.
      return await Promise.race([request, limit]);
    } finally { clearTimeout(timer); }
  }
  function limited() {
    const wait = retryAt > Date.now() ? ' after ' + new Date(retryAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : ' later';
    problem('rate_limited', 'Too many requests. Try again' + wait + '.');
  }
  function handle({ code, body }) {
    if (code === 200 && body && body.accepted === true && body.application_id === attempt.id &&
        ['delivered', 'pending', 'delivery_failed', 'test'].includes(body.status)) {
      saved = true;
      button.disabled = fields.hidden = true;
      task.value = email.value = trap.value = '';
      track('generate_lead', {
        application_id: attempt.id, status: body.status,
        source_page: source.last_cta_path || source.landing_path || location.pathname,
        originating_page: source.originating_page || source.landing_path || location.pathname,
        cta_id: attribution.last_cta_id || 'direct_workflow_inquiry'
      }, { test: body.test === true || body.status === 'test' });
      attempt = null;
      const text = body.status === 'delivered' ? 'Thanks. Your request is saved for Kevin to review.'
        : body.status === 'test' ? 'Test request saved.'
        : 'Your request was saved. We couldn’t confirm that Kevin was notified.' + fallback;
      message(text, true);
      form.dispatchEvent(new Event('workflow:saved', { bubbles: true }));
      return;
    }
    if (code === 400) return invalid((body && body.fields) || {});
    if (code === 403) return problem('challenge_failed', 'The spam check failed. Please try again.');
    if (code === 409) {
      attempt = null;
      return problem('conflict', 'This request conflicts with an earlier one. Check your details and try again.');
    }
    if (code === 429) {
      retryAt = Date.parse(body && body.retry_at) || 0;
      return limited();
    }
    if (code === 200 && body && body.accepted === false) trap.value = '';
    problem(code === 0 ? 'timeout' : code === 200 ? 'unconfirmed' : 'server',
      'We couldn’t confirm your request. Please try again with the same details.');
  }

  async function submit(event) {
    event.preventDefault();
    if (!ready || busy || saved) return;
    start();
    if (Date.now() < retryAt) return limited();
    const note = estimate.value;
    const data = { task: task.value.trim(), email: email.value.trim(), intent: intent.value };
    const errors = {};
    if (!data.task || data.task.length > 1000 || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(data.task)) errors.task = true;
    if (data.email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i.test(data.email)) errors.email = true;
    if (!['review', 'build'].includes(data.intent) || note.length > 180 || /[\x00-\x1f\x7f]/.test(note)) errors.form = true;
    if (Object.keys(errors).length) return invalid(errors);
    if (note.trim()) data.task += '\n' + note.trim();
    setBusy(true);
    message('Checking your request…');
    let result;
    try {
      const remaining = 2500 - (Date.now() - loadedAt);
      if (remaining > 0) await new Promise(resolve => setTimeout(resolve, remaining));
      const token = await captchaToken();
      if (!token) return problem('challenge_failed', 'The spam check couldn’t finish. Please try again.');
      // Calculator and intent controls live outside the form. Respect a change during the challenge.
      if (estimate.value !== note || intent.value !== data.intent) {
        return problem('changed', 'Your choices changed. Check them and send again.');
      }
      const signature = JSON.stringify(data);
      if (!attempt || attempt.signature !== signature) attempt = { id: uuid(), signature };
      message('Sending your request…');
      result = await send({
        application_id: attempt.id, form_type: 'workflow', fields: { workflow: data },
        hcaptcha_token: token, contact_check: trap.value, attribution,
        elapsed_ms: Math.min(Date.now() - loadedAt, 86400000)
      });
    } catch (_) {
      return problem('network', 'We couldn’t confirm your request. Check your connection and try again.');
    } finally { setBusy(false); }
    handle(result);
  }

  form.addEventListener('focusin', loadCaptcha, { once: true });
  form.addEventListener('input', event => {
    if (event.target !== task && event.target !== email) return;
    start();
    fieldError(event.target, '');
    if (!busy && !saved) message('');
  });
  form.noValidate = true;
  ready = true;
  button.disabled = false;
})();
