(() => {
  'use strict';
  const controls = [
    '.primary-nav > a', '.work-menu-trigger', '.work-menu-option', '.work-menu-all',
    '.menu-toggle', '.replay', '.ip-motion-replay', '.creator-direction', '.creator-resume-link',
    '.creator-work-link', '.resume-primary-link', '.resume-index a',
    '.hall-tabs > a', '.hall-next > a', '.story-information-jump', '.project-next a',
    '.coffee-carousel-arrow', '.reader-arrow', '.reader-button', '.reader-scale-step',
    '.reader-scale-trigger', '.reader-scale-option', '.reader-thumb', '.depth-thumb',
    '.album-thumb', '.process-thumb', '.process-turn button', '.process-stages button', '.poster-view-switch button',
    '.poster-wall-index button', '.space-album-nav a', '.site-recap-open'
  ].join(',');
  const cards = [
    '.category-card', '.photo-panel', '.work-panel', '.hall-project-link', '.contact-ticket',
    '.packaging-overview', '.poster-design-intro', '.coffee-information-row', '.project-information',
    '.resume-entry', '.resume-surface', '.resume-award'
  ].join(',');
  const selectors = `${controls},${cards}`;
  const drifting = '.category-card,.hall-project-link,.contact-ticket';
  const registered = new WeakSet();
  function enhance(element) {
    if (registered.has(element)) {
      ensureInk(element);
      return;
    }
    registered.add(element);
    const position = getComputedStyle(element).position;
    element.classList.add('exhibit-feedback');
    if (position === 'static') element.classList.add('exhibit-feedback-positioned');
    if (!element.matches(drifting)) element.classList.add('exhibit-feedback-move');
    ensureInk(element);
    // Photo-wall links include a little space outside their painted card surface.
    const link = element.matches('.photo-panel,.work-panel') ? element.closest('a') : null;
    if (link) {
      link.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') element.classList.add('exhibit-feedback-hover');
      });
      link.addEventListener('pointerleave', () => element.classList.remove('exhibit-feedback-hover'));
    }
  }
  function ensureInk(element) {
    if (element.querySelector(':scope > .exhibit-feedback-ink')) return;
    const ink = document.createElement('kalina-hover-tint');
    ink.className = 'exhibit-feedback-ink';
    ink.setAttribute('aria-hidden', 'true');
    element.append(ink);
  }
  function scan(root) {
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    if (root.matches(selectors)) enhance(root);
    root.querySelectorAll(selectors).forEach(enhance);
  }
  scan(document.body);
  // Project galleries and reader controls are built dynamically, including after resize.
  new MutationObserver(records => {
    for (const record of records) {
      if (registered.has(record.target)) ensureInk(record.target);
      for (const node of record.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE && !node.classList.contains('exhibit-feedback-ink')) scan(node);
      }
    }
  }).observe(document.body, { childList: true, subtree: true });
})();
