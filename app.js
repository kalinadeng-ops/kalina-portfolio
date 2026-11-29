const workMenu = document.querySelector('.work-menu');
const workMenuButton = document.querySelector('.work-menu-trigger');
const workMenuPanel = document.querySelector('.work-menu-panel');
let workMenuOpenTimer = 0;
let workMenuCloseTimer = 0;
let workMenuOpenedBy = null;
const cancelWorkMenuTimers = () => {
  clearTimeout(workMenuOpenTimer);
  clearTimeout(workMenuCloseTimer);
  workMenuOpenTimer = workMenuCloseTimer = 0;
};
const closeWorkMenu = (restoreFocus = false) => {
  cancelWorkMenuTimers();
  if (!workMenuButton || !workMenuPanel) return;
  const wasOpen = !workMenuPanel.hidden;
  workMenuButton.setAttribute('aria-expanded', 'false');
  workMenuPanel.hidden = true;
  workMenu.classList.remove('is-menu-open');
  workMenuOpenedBy = null;
  if (restoreFocus && wasOpen) workMenuButton.focus();
};
if (workMenu && workMenuButton && workMenuPanel) {
  const currentCategory = document.body.dataset.case;
  const parentCategory = currentCategory
    ? window.kalinaSiteURL(`/work/${currentCategory}/`)
    : document.querySelector('.project-topline a')?.href.split('#')[0];
  workMenuPanel.querySelectorAll('.work-menu-option').forEach(link => {
    if (link.href === parentCategory) {
      link.classList.add('is-current');
      link.setAttribute('aria-current', currentCategory ? 'page' : 'location');
    }
  });
  const openWorkMenu = (source = 'click') => {
    cancelWorkMenuTimers();
    workMenuOpenedBy = source;
    // The narrow layout anchors the panel to the whole navigation, so bridge
    // only the space directly under this button, without covering About/Contact.
    workMenu.style.setProperty('--work-menu-trigger-left', `${workMenuButton.offsetLeft}px`);
    workMenu.style.setProperty('--work-menu-trigger-width', `${workMenuButton.offsetWidth}px`);
    workMenuPanel.hidden = false;
    workMenuButton.setAttribute('aria-expanded', 'true');
    workMenu.classList.add('is-menu-open');
  };
  workMenuButton.addEventListener('click', () => {
    // A click following hover keeps the menu open; the next click toggles it.
    if (workMenuPanel.hidden || workMenuOpenedBy === 'hover') openWorkMenu('click');
    else closeWorkMenu();
  });
  workMenu.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(workMenuCloseTimer);
    workMenuCloseTimer = 0;
    if (workMenuPanel.hidden && !workMenuOpenTimer) {
      workMenuOpenTimer = window.setTimeout(() => openWorkMenu('hover'), 120);
    }
  });
  workMenu.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(workMenuOpenTimer);
    clearTimeout(workMenuCloseTimer);
    workMenuOpenTimer = workMenuCloseTimer = 0;
    if (!workMenuPanel.hidden) {
      workMenuCloseTimer = window.setTimeout(() => {
        workMenuCloseTimer = 0;
        // Do not hide a link while someone is navigating the panel by keyboard.
        if (!workMenuPanel.contains(document.activeElement)) closeWorkMenu();
      }, 300);
    }
  });
  workMenuButton.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    openWorkMenu('keyboard');
    const links = [...workMenuPanel.querySelectorAll('a')];
    links[event.key === 'ArrowDown' ? 0 : links.length - 1]?.focus();
  });
  workMenuPanel.addEventListener('keydown', event => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    const links = [...workMenuPanel.querySelectorAll('a')];
    const index = links.indexOf(document.activeElement);
    if (index < 0) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? links.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
    links[next].focus();
  });
  document.addEventListener('pointerdown', event => {
    if (!workMenu.contains(event.target)) closeWorkMenu();
  });
  document.addEventListener('focusin', event => {
    if (!workMenu.contains(event.target)) closeWorkMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      const wasOpen = !workMenuPanel.hidden;
      if (wasOpen) event.preventDefault();
      closeWorkMenu(wasOpen);
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) closeWorkMenu();
  });
}

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');
if (menuButton && nav) {
  const closeMenu = () => {
    closeWorkMenu();
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', '打开导航');
    nav.classList.remove('is-open');
  };
  menuButton.addEventListener('click', () => {
    closeWorkMenu();
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    menuButton.setAttribute('aria-label', open ? '打开导航' : '关闭导航');
    nav.classList.toggle('is-open', !open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.defaultPrevented) {
      const wasOpen = menuButton.getAttribute('aria-expanded') === 'true';
      closeMenu();
      if (wasOpen) menuButton.focus();
    }
  });
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.collage-sheet, .feature-art, .case-cover').forEach(el => {
    let frame = 0;
    el.addEventListener('pointermove', event => {
      const x = event.clientX;
      const y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = el.getBoundingClientRect();
        const horizontal = Math.max(-1, Math.min(1, ((x - rect.left) / rect.width - .5) * 2));
        const vertical = Math.max(-1, Math.min(1, ((y - rect.top) / rect.height - .5) * 2));
        el.style.setProperty('--tilt-y', `${(horizontal * 3.5).toFixed(2)}deg`);
        el.style.setProperty('--tilt-x', `${(-vertical * 3.5).toFixed(2)}deg`);
      });
    });
    el.addEventListener('pointerleave', () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      el.style.removeProperty('--tilt-x');
      el.style.removeProperty('--tilt-y');
    });
  });
}
