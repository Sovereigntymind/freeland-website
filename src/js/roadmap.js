/* The sample can be read or watched before sharing any information. */
(() => {
  'use strict';
  const plan = document.getElementById('plan');
  const tour = document.getElementById('tour');
  const action = document.getElementById('read-plan');
  const watch = document.querySelector('.play-demo');
  const video = tour.querySelector('video');
  if (!plan.showModal) {
    plan.setAttribute('open','');
    return;
  }
  const open = dialog => {
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  action.addEventListener('click', event => {
    event.preventDefault();
    open(plan);
  });
  watch.setAttribute('aria-haspopup', 'dialog');
  watch.addEventListener('click', event => {
    event.preventDefault();
    open(tour);
    if (video.ended) video.currentTime = 0;
    video.play().catch(() => { /* Native controls remain available. */ });
  });
  for (const dialog of [plan, tour]) {
    dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close());
    dialog.querySelector('a[href="#apply"]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
  }
  tour.addEventListener('close', () => video.pause());
  plan.querySelector('.save-plan').addEventListener('click', () => window.print());
  if (location.hash === '#plan') open(plan);
  if (location.hash === '#tour') open(tour);
  const panel = document.getElementById('workflow-request');
  if (location.hash === '#workflow-request') panel.open = true;
})();
