(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;

  // Choose content units, not the hero IP, navigation, sliding prints or reader dialogs.
  const selector = [
    '.work-room .room-heading', '.photo-wall > .photo-card',
    '.creator-copy > .creator-role', '.creator-copy > h2',
    '.creator-copy > .creator-statement', '.creator-copy > .creator-intro',
    '.creator-directions > .creator-direction', '.creator-resume-actions',
    '.contact-heading', '.contact-tickets > .contact-ticket',
    '.hall-intro > div:first-child', '.hall-section-heading',
    '.hall-project-grid > .hall-project', '.hall-next',
    '.packaging-overview', '.poster-design-intro', '.coffee-design-heading', '.coffee-motion-heading',
    '.coffee-motion-player', '.poster-details-head',
    '.poster-details-grid > figure', '.poster-comparison-grid > figure',
    '.poster-wall-display', '.single-poster-art', '.process-figure',
    '.coffee-information-heading', '.coffee-information-inner > .coffee-information-row',
    '.project-next', '.resume-section-heading', '.resume-timeline > .resume-entry',
    '.resume-education', '.resume-skills-grid > .resume-skill',
    '.resume-awards > .resume-award', '.resume-outro',
    '.section-title', '.feature-item', '.about-side', '.about-copy',
    '.more-list a', '.contact-list > div', '.case-hero',
    '.case-info-grid > div', '.case-story-item', '.case-asset-slot', '.case-outro'
  ].join(',');
  const records = new WeakMap();
  const groupStarts = new WeakMap();
  const pending = new Set();
  const additive = 'KeyframeEffect' in window && 'composite' in KeyframeEffect.prototype;
  let disabled = false;

  function finish(record) {
    if (record.state === 'done') return;
    record.state = 'done';
    record.surface.classList.remove('scroll-reveal-waiting', 'scroll-reveal-playing');
    record.target.dataset.scrollReveal = 'done';
    record.animations.forEach(animation => animation.cancel());
    pending.delete(record);
    observer.unobserve(record.target);
    sizeObserver?.unobserve(record.target);
  }
  function play(record, delay) {
    observer.unobserve(record.target);
    sizeObserver?.unobserve(record.target);
    record.state = 'playing';
    record.target.dataset.scrollReveal = 'playing';
    record.target.dataset.revealDelay = String(delay);
    record.surface.classList.add('scroll-reveal-playing');
    const timing = { duration: 400, delay, easing: 'ease-out', fill: 'both' };
    try {
      const fade = record.surface.animate([{ opacity: 0 }, { opacity: 1 }], timing);
      record.animations.push(fade);
      if (additive) {
        // Add a short entrance to the existing rotation; never replace a card's drift.
        record.animations.push(record.surface.animate(
          [{ transform: 'translateY(24px)' }, { transform: 'translateY(0px)' }],
          { ...timing, composite: 'add' }
        ));
      }
      Promise.all(record.animations.map(animation => animation.finished)).then(
        () => finish(record), () => finish(record)
      );
    } catch {
      finish(record);
    }
  }
  const observer = new IntersectionObserver(entries => {
    const groups = new Map();
    for (const entry of entries) {
      const record = records.get(entry.target);
      if (!record || record.state !== 'waiting' || !entry.isIntersecting || entry.intersectionRatio < .15) continue;
      if (disabled) { finish(record); continue; }
      const group = groups.get(record.group) || [];
      group.push(record);
      groups.set(record.group, group);
    }
    for (const group of groups.values()) {
      group.sort((a, b) => a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
      const now = performance.now();
      const lastStart = groupStarts.get(group[0].group);
      let start = lastStart === undefined ? now : Math.max(now, lastStart + 80);
      group.forEach(record => {
        // A fast flick may pass several rows while earlier ones are still
        // animating. Don't leave the destination hidden behind a long queue.
        start = Math.min(start, now + 320);
        play(record, Math.round(start - now));
        groupStarts.set(record.group, start);
        start += 80;
      });
    }
  }, { threshold: .15, rootMargin: '0px' });

  function unreachable(element) {
    const box = element.getBoundingClientRect();
    // An exceptionally long print can never expose 15% on a small screen.
    // Keep such content visible instead of leaving it permanently hidden.
    return box.width > 0 && box.height > 0 &&
      Math.min(1, innerWidth / box.width) * Math.min(1, innerHeight / box.height) < .15;
  }
  const sizeObserver = 'ResizeObserver' in window ? new ResizeObserver(entries => {
    for (const entry of entries) {
      const record = records.get(entry.target);
      if (record?.state === 'waiting' && unreachable(entry.target)) finish(record);
    }
  }) : null;

  function register(target) {
    if (disabled || records.has(target) || target.closest('dialog, .site-header, .hero-split')) return;
    // The photo panel receives the entrance while its parent keeps the guide animation.
    const surface = target.matches('.photo-card') ? target.querySelector('.photo-panel') : target;
    if (!surface) return;
    const record = { target, surface, group: target.parentElement, state: 'waiting', animations: [] };
    records.set(target, record);
    pending.add(record);
    if (unreachable(target)) { finish(record); return; }
    surface.classList.add('scroll-reveal-waiting');
    target.dataset.scrollReveal = 'waiting';
    observer.observe(target);
    sizeObserver?.observe(target);
  }
  function scan(root) {
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    if (root.matches(selector)) register(root);
    root.querySelectorAll(selector).forEach(register);
  }
  scan(document.body);
  // Project details are rendered after the shared shell; capture those content units too.
  const additions = new MutationObserver(mutations => {
    for (const mutation of mutations) {
      mutation.addedNodes.forEach(scan);
    }
  });
  additions.observe(document.body, { childList: true, subtree: true });
  let resizeFrame = 0;
  window.addEventListener('resize', () => {
    if (disabled || resizeFrame || !pending.size) return;
    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = 0;
      for (const record of pending) {
        if (record.state === 'waiting' && unreachable(record.target)) finish(record);
      }
    });
  }, { passive: true });
  const showAll = () => {
    disabled = true;
    [...pending].forEach(finish);
    observer.disconnect();
    sizeObserver?.disconnect();
    additions.disconnect();
  };
  document.addEventListener('focusin', event => {
    for (let element = event.target; element; element = element.parentElement) {
      const record = records.get(element);
      if (record) finish(record);
    }
  });
  reduced.addEventListener('change', event => { if (event.matches) showAll(); });
  window.addEventListener('beforeprint', showAll);
})();
