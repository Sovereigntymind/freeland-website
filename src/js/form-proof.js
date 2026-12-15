/* Silent first-party spam check. Start on interaction, keep answers in this
   tab only and never send a visitor's form fields to the challenge endpoint. */
(function () {
  'use strict';
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  async function solve(type, id, attempt) {
    const response = await window.fetch('/api/form-proof', {
      method: 'POST', credentials: 'omit', redirect: 'error', mode: 'same-origin',
      cache: 'no-store', referrerPolicy: 'no-referrer', signal: attempt.controller?.signal,
      headers: { 'X-Form-Type': type, 'X-Application-Id': id }
    });
    if (!response.ok || attempt.done) return '';
    const { challenge } = await response.json();
    if (typeof challenge !== 'string' ||
        !/^\d{13}\.[a-f0-9]{32}\.[a-f0-9]{64}\.[a-f0-9]{64}$/.test(challenge)) return '';
    const [, nonce, target] = challenge.split('.');
    const encoder = new TextEncoder();
    const expected = Uint8Array.from(target.match(/../g), hex => parseInt(hex, 16));
    // Wait against local time since receipt. This avoids trusting the device clock.
    const ready = wait(1100);
    for (let start = 0; start < 4096 && !attempt.done; start += 32) {
      const batch = [];
      for (let index = start; index < start + 32; index++) {
        batch.push(window.crypto.subtle.digest('SHA-256', encoder.encode(nonce + '.' + index)));
      }
      const hashes = await Promise.all(batch);
      const index = hashes.findIndex(buffer => new Uint8Array(buffer).every((byte, i) => byte === expected[i]));
      if (index !== -1) {
        await ready;
        return attempt.done ? '' : challenge + '.' + (start + index);
      }
    }
    return '';
  }

  window.flFormProof = function (type) {
    let current;
    function reset() {
      if (!current) return;
      current.done = true;
      current.controller?.abort();
      current = null;
    }
    function prepare(id) {
      // Reuse the in-flight work on submit. Allow a minute for slow networks.
      if (current && current.id === id && Date.now() - current.start < 240000) return current.result;
      reset();
      const attempt = current = {
        id, start: Date.now(), done: false,
        controller: window.AbortController ? new window.AbortController() : null
      };
      let timer;
      const deadline = new Promise(resolve => { timer = setTimeout(() => resolve(''), 8000); });
      attempt.result = Promise.race([solve(type, id, attempt), deadline])
        .catch(() => '').then(token => {
          clearTimeout(timer);
          if (!token && current === attempt) reset();
          return token;
        });
      return attempt.result;
    }
    return { prepare, reset };
  };
})();
