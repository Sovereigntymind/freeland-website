/* The estimate stays on this device until the visitor chooses to share it. */
(function () {
  "use strict";
  const panel = document.querySelector('#time-check .time-check');
  if (!panel) return;
  const frequency = panel.querySelector('#task-frequency');
  const minutes = panel.querySelector('#task-duration');
  const kind = panel.querySelector('#task-kind');
  const include = panel.querySelector('#task-include');
  const label = panel.querySelector('[data-time-label]');
  const problem = panel.querySelector('#task-limit');
  const sum = panel.querySelector('.time-sum');
  const total = panel.querySelector('[data-time-total]');
  const choices = document.querySelector('#draft-start');
  const lead = document.querySelector('[data-workflow-intro]');
  const advice = lead.textContent;
  const preview = document.querySelector('[data-preview-draft]');
  const box = document.querySelector('#email-draft');
  const draft = box.querySelector('[data-draft-body]');
  const address = document.querySelector('[data-cta="workflow_email_address"]').textContent.trim();
  const emailLinks = document.querySelectorAll('[data-cta="workflow_email_top"],[data-cta="workflow_email_close"]');
  const copyDraft = box.querySelector('[data-copy-draft]');
  const copyEmail = document.querySelector('[data-copy-email]');
  const feedback = document.querySelector('[data-copied]');
  const inquiry = document.getElementById('workflow-form');
  const estimate = inquiry.querySelector('[name="estimate"]');
  const summary = inquiry.querySelector('[data-wf-estimate]');
  let build = false;

  // The two numeric fields stay in memory and only enter the draft on opt-in.
  // The draft is a handoff to the visitor's mail app. This page never submits it.
  function update() {
    const runs = frequency.valueAsNumber;
    const duration = minutes.valueAsNumber;
    const frequencyOK = Number.isInteger(runs) && frequency.validity.valid;
    const minutesOK = Number.isInteger(duration) && minutes.validity.valid;
    const valid = frequencyOK && minutesOK;
    frequency.setAttribute('aria-invalid', String(!frequencyOK));
    minutes.setAttribute('aria-invalid', String(!minutesOK));
    problem.hidden = valid;
    problem.textContent = valid ? '' : !frequencyOK
      ? 'Enter a whole number from 1 to 10,000 for times per week.'
      : 'Enter a whole number from 1 to 1,440 for minutes each.';
    sum.hidden = !valid;
    panel.querySelector('.time-note').hidden = !valid;
    include.disabled = !valid;
    if (!valid) include.checked = false;
    const monthly = Math.round(runs * duration * 52 / 12);
    const h = Math.floor(monthly / 60);
    const m = monthly % 60;
    const amount = [h ? h.toLocaleString('en-US') + 'h' : '', m ? m + 'm' : ''].filter(Boolean).join(' ');
    total.textContent = valid ? amount : '';
    const intro = build ? 'I’d like to discuss building a workflow for my team.' : 'I’d like help deciding which parts of a task to automate.';
    const task = include.checked
      ? 'The task we repeat is ' + kind.value + '. We do it ' + runs + (runs === 1 ? ' time' : ' times') +
        ' per week at about ' + duration + (duration === 1 ? ' minute' : ' minutes') + ' each. That adds up to roughly ' + amount + ' a month.'
      : 'The task we repeat is ...\nWe do it about ... times a week.';
    inquiry.querySelector('[name="intent"]').value = build ? 'build' : 'review';
    inquiry.querySelector('[data-wf-mode]').textContent = build ? 'Build it for us' : 'Help me decide';
    estimate.value = include.checked ? task : '';
    summary.textContent = estimate.value;
    summary.hidden = !include.checked;
    const message = ['Hi Kevin,', intro, task, 'The part that slows us down is ...\nA good result would be ...'].join('\n\n');
    const subject = build ? 'AI workflow build' : 'AI workflow advice';
    const href = 'mailto:' + address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message.replace(/\n/g, '\r\n'));
    emailLinks.forEach(link => { link.href = href; });
    draft.textContent = message;
    copyDraft.textContent = 'Copy draft';
    feedback.textContent = '';
  }
  function openPreview(open) {
    box.hidden = !open;
    preview.setAttribute('aria-expanded', String(open));
    preview.textContent = open ? 'Hide email' : 'Preview email';
  }
  choices.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
      build = button.dataset.intent === 'build';
      lead.textContent = build
        ? 'Tell me where the work starts, what tools you use and what should happen next. We’ll agree on a first version and how to test it before I quote the build.'
        : advice;
      choices.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      update();
    });
  });
  inquiry.addEventListener('workflow:saved', () => {
    include.checked = false;
    update();
    openPreview(false);
  });
  panel.addEventListener('input', () => {
    label.textContent = 'Your workload estimate';
    update();
  });
  preview.addEventListener('click', () => openPreview(box.hidden));
  panel.querySelector('.return-draft').addEventListener('click', () => openPreview(true));
  if (navigator.clipboard && navigator.clipboard.writeText) {
    for (const button of [copyEmail, copyDraft]) {
      button.hidden = false;
      button.addEventListener('click', async () => {
        const isDraft = button === copyDraft;
        try {
          await navigator.clipboard.writeText(isDraft ? draft.textContent : address);
          button.textContent = 'Copied';
          feedback.textContent = isDraft ? 'Draft copied.' : 'Email copied.';
        } catch (_) {
          feedback.className = 'helper';
          feedback.textContent = isDraft ? 'Select the text above to copy the draft.' : 'Select the email address to copy it.';
        }
      });
    }
  }
  update();
  document.querySelector('[data-time-fallback]').hidden = true;
  choices.hidden = preview.hidden = panel.hidden = false;
})();
