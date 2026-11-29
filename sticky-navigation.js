(() => {
  'use strict';
  const header = document.querySelector('.site-header.gallery-header');
  if (!header || header.hasAttribute('data-sticky-ready')) return;

  // Preserve each project's original top-of-page palette, including the space exhibition.
  const original = getComputedStyle(header);
  header.style.setProperty('--navigation-rest-color', original.backgroundColor);
  header.style.setProperty('--navigation-rest-image', original.backgroundImage);
  header.style.transition = 'none';
  const slot = document.createElement('div');
  slot.className = 'navigation-slot';
  slot.setAttribute('aria-hidden', 'true');
  header.after(slot);
  header.setAttribute('data-sticky-ready', '');

  let pending = false;
  function update() {
    pending = false;
    const compact = window.scrollY > 80;
    if (header.hasAttribute('data-compact') !== compact) {
      header.toggleAttribute('data-compact', compact);
    }
  }
  window.addEventListener('scroll', () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener('pageshow', update);
  update();
  // Establish the first state without animating from the old 78/68px header.
  header.getBoundingClientRect();
  header.style.removeProperty('transition');
})();
