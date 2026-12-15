/* Keep all excerpts readable without scripting. No automatic rotation. */
(() => {
  const topics = {
    'google-robert-s': 'Communication',
    'google-danielle-silva': 'Growth',
    'google-jakim-hartford': 'Web design'
  };
  const groups = {
    'All reviews': [],
    'Website and SEO': ['sasha-gooray', 'jakim-hartford', 'crowded-market-report'],
    'Social media': ['danielle-silva', 'joshua-archer', 'crowded-market-report'],
    'AI': ['the-underdog-report', 'gary-scarano'],
    'Working together': ['robert-s', 'palm-coast-farmers-market', 'brody-guy', 'miesha-davis', 'irishprince247']
  };

  for (const section of document.querySelectorAll('.testimonials')) {
    const cards = Array.from(section.querySelectorAll('[data-review-id]'));
    const name = card => card.querySelector('[data-review-name], [data-review-business]').textContent;
    cards.forEach(card => {
      card.querySelector('figcaption').dataset.initials = name(card).split(/\s+/).slice(0, 2).map(x => x[0]).join('').toUpperCase();
    });
    const controls = section.querySelector('.review-controls');
    if (!controls || cards.length < 2) continue;
    const spotlight = section.dataset.view === 'spotlight';
    const status = section.querySelector('.review-status');
    const options = controls.querySelector('.review-options');
    const more = section.querySelector('[data-expand-reviews]');
    const labels = spotlight ? cards.map(card => topics[card.dataset.reviewId] || name(card)) : Object.keys(groups);
    let current = 0;
    const buttons = labels.map((label, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click', () => show(i));
      options.append(button);
      return button;
    });
    function show(index, expanded = false) {
      current = (index + labels.length) % labels.length;
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === current)));
      if (spotlight) {
        cards.forEach((card, i) => { card.hidden = i !== current; });
        controls.querySelector('.review-arrows span').textContent = (current + 1) + ' / ' + cards.length;
        status.textContent = name(cards[current]) + '. ' + cards[current].querySelector('blockquote').textContent;
      } else {
        const matches = groups[labels[current]];
        const selected = cards.filter(card => !matches.length || matches.includes(card.dataset.reviewId.slice(7)));
        const visible = expanded ? selected : selected.slice(0, 4);
        cards.forEach(card => { card.hidden = !visible.includes(card); });
        more.hidden = selected.length < 5;
        more.textContent = expanded ? 'Show fewer reviews' : 'Show all ' + selected.length + ' reviews';
        more.setAttribute('aria-expanded', String(expanded));
        status.textContent = 'Showing ' + visible.length + ' of ' + selected.length + ' reviews.';
      }
    }
    if (spotlight) {
      const [prev, next] = controls.querySelectorAll('.review-arrows button');
      prev.addEventListener('click', () => show(current - 1));
      next.addEventListener('click', () => show(current + 1));
      const deck = section.querySelector('.review-grid');
      let start;
      deck.addEventListener('touchstart', event => {
        start = event.touches.length === 1 ? event.touches[0] : null;
      }, { passive: true });
      deck.addEventListener('touchend', event => {
        if (!start || event.touches.length) return;
        const end = event.changedTouches[0], dx = end.clientX - start.clientX;
        if (Math.abs(dx) > Math.max(55, Math.abs(end.clientY - start.clientY) * 2)) show(current + (dx < 0 ? 1 : -1));
        start = null;
      }, { passive: true });
    } else {
      more.addEventListener('click', () => {
        const expand = more.getAttribute('aria-expanded') !== 'true';
        show(current, expand);
        if (expand) {
          const firstNew = cards.filter(card => !card.hidden)[4];
          firstNew.tabIndex = -1;
          firstNew.focus({ preventScroll: true });
          firstNew.scrollIntoView({ block: 'start' });
        } else {
          buttons[current].focus({ preventScroll: true });
          section.scrollIntoView({ block: 'start' });
        }
      });
    }
    options.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const index = buttons.indexOf(event.target);
      if (event.key === 'Home') show(0);
      else if (event.key === 'End') show(buttons.length - 1);
      else show(index + (event.key === 'ArrowLeft' ? -1 : 1));
      buttons[current].focus();
    });
    show(0);
    controls.hidden = false;
  }
})();
