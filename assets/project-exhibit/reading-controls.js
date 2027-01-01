/* Shared project routes and a compact, accessible contents list. */
(() => {
  'use strict';
  const root = document.getElementById('project-root');
  const slug = document.body.dataset.project;
  if (!root || !slug) return;
  const compact = matchMedia('(max-width:760px)');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');

  function connectHall() {
    if (typeof cases === 'undefined') return;
    const section = Object.entries(cases).find(([, hall]) => hall.projects.some(project => project.slug === slug));
    if (!section) return;
    const [key, hall] = section;
    const index = hall.projects.findIndex(project => project.slug === slug);
    const entry = key === 'posters' ? 'poster-' : 'exhibit-';
    const hallLink = window.kalinaSiteURL('/work/' + key + '/#' + entry + slug);
    for (const link of root.querySelectorAll('.project-topline > a:first-child, .project-next > a:first-child')) {
      link.href = hallLink;
    }
    const marker = root.querySelector('.project-topline > span');
    if (marker) marker.textContent = marker.textContent.replace(/\/\s*\d+\s*$/, '/ ' + String(index + 1).padStart(2,'0'));
    const jump = root.querySelector('.project-next > a:last-child');
    // Follow the same ordering as the actual hall, including later additions.
    // Retain the exhibition cross-link and the dedicated single-IP exit.
    if (!jump || hall.projects.length < 2 || slug === 'graduation-exhibition-space') return;
    const next = hall.projects[(index + 1) % hall.projects.length];
    jump.href = window.kalinaSiteURL('/projects/' + next.slug + '/');
    const label = (index === hall.projects.length - 1 ? '回到首个项目' : '下一项目') + '：' + next.name + ' ↗';
    const text = Array.from(jump.childNodes).find(n => n.nodeType === 3 && n.textContent.trim());
    if (text) text.nodeValue = label;
    else jump.prepend(document.createTextNode(label));
  }

  function contents(nav) {
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    if (links.length < 4) {
      // Short inline chapter lists can keep the scrolling index without a disclosure.
      if (links.length && nav.hasAttribute('data-reading-index')) setupReadingIndex(nav, links);
      return;
    }
    const summary = document.createElement('button');
    summary.className = 'chapter-switch';
    summary.type = 'button';
    summary.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 5h1m4 0h11M2 10h1m4 0h11M2 15h1m4 0h11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>展册目录<small>共 ' + links.length + ' 项</small>';
    const list = document.createElement('div');
    list.className = 'chapter-options';
    list.id = 'chapter-options-' + nav.classList[0];
    summary.setAttribute('aria-controls',list.id);
    summary.setAttribute('aria-expanded','false');
    list.append(...links);
    nav.classList.add('project-contents');
    nav.append(summary,list);
    const toggle = expanded => summary.setAttribute('aria-expanded',String(expanded));
    summary.addEventListener('click',() => toggle(summary.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('keydown',event => {
      if (event.key !== 'Escape' || !compact.matches || summary.getAttribute('aria-expanded') !== 'true') return;
      toggle(false);
      summary.focus({preventScroll:true});
    });
    // Collapse before native anchor navigation so that the scroll target is stable.
    nav.addEventListener('click',event => {
      const link = event.target.closest('a');
      if (!link || !compact.matches || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      toggle(false);
      const target = document.getElementById(link.hash.slice(1));
      if (target && event.detail === 0) {
        target.tabIndex = -1;
        target.focus({preventScroll:true});
      }
    },true);
    compact.addEventListener('change',() => toggle(false));
    setupReadingIndex(nav, links);
  }

  // Move wayfinding into the existing header only after the in-page list has left.
  function setupReadingIndex(nav, links) {
    const title = document.querySelector('.gallery-header .header-gallery-title');
    if (!title) return;
    const destinations = links.map(a => document.getElementById(a.hash.slice(1))).filter(Boolean);
    const motion = root.querySelector('section.coffee-motion');
    if (motion && !motion.id) motion.id = 'project-film';
    for (const extra of [motion, root.querySelector('#manual-archives'), root.querySelector('#project-information')]) {
      if (extra && !destinations.includes(extra)) destinations.push(extra);
    }
    destinations.sort((a,b) => a === b ? 0 : a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    const dock = document.createElement('div');
    dock.className = 'reading-index';
    dock.hidden = true;
    dock.innerHTML = '<button class="reading-index-toggle" type="button" aria-controls="reading-index-links" aria-expanded="false">目录<span></span></button><nav id="reading-index-links" aria-label="切换展册章节" hidden></nav>';
    const control = dock.querySelector('button');
    const label = control.querySelector('span');
    const menu = dock.querySelector('nav');
    const items = destinations.map((section,i) => {
      const a = document.createElement('a');
      a.href = '#' + section.id;
      const name = section.querySelector('h2')?.textContent.trim() || section.id;
      const no = document.createElement('small');
      no.setAttribute('aria-hidden','true');
      no.textContent = String(i + 1).padStart(2, '0');
      a.append(no, name);
      menu.append(a);
      return {section,a,name};
    });
    if (!items.length) return;
    title.after(dock);
    let active = -1;
    const setOpen = (open, focus = false) => {
      if (menu.hidden === !open) return;
      menu.hidden = !open;
      control.setAttribute('aria-expanded',String(open));
      if (open) {
        const current = items[active]?.a;
        if (current) menu.scrollTop = current.offsetTop - (menu.clientHeight - current.offsetHeight) / 2;
      } else if (focus) control.focus({preventScroll:true});
    };
    control.addEventListener('click',() => setOpen(menu.hidden));
    dock.addEventListener('keydown',event => {
      if (event.key === 'Escape' && !menu.hidden) {
        event.preventDefault();
        setOpen(false,true);
        return;
      }
      if (!['ArrowDown','ArrowUp','Home','End'].includes(event.key)) return;
      event.preventDefault();
      setOpen(true);
      const i = items.findIndex(it => it.a === document.activeElement);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length-1
        : i < 0 ? Math.max(0,active) : (i + (event.key === 'ArrowUp' ? -1 : 1) + items.length) % items.length;
      items[next].a.focus();
    });
    menu.addEventListener('click',event => {
      const a = event.target.closest('a');
      if (!a || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      setOpen(false);
      if (event.detail === 0) {
        const target = document.getElementById(a.hash.slice(1));
        target.tabIndex = -1;
        target.focus({preventScroll:true});
      }
    });
    function dismiss(event) {
      if (!menu.hidden && !dock.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.querySelector('.work-menu')?.addEventListener('pointerenter',dismiss);
    document.addEventListener('keydown',event => {
      if (event.key === 'Escape' && !menu.hidden) setOpen(false,true);
    });
    let scheduled = false;
    function update() {
      scheduled = false;
      // A chapter anchor lands 78px from the top. Keep the control available
      // when its original link row has scrolled under the 64px fixed header.
      const show = nav.getBoundingClientRect().bottom <= 84;
      if (show === dock.hidden) {
        if (!show) setOpen(false);
        title.hidden = show;
        dock.hidden = !show;
      }
      if (!show) return;
      const line = Math.min(215,Math.max(110,window.innerHeight * .25));
      let index = 0;
      if (Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 1) index = items.length - 1;
      else for (let i = 1; i < items.length; i++) {
        if (items[i].section.getBoundingClientRect().top > line) break;
        index = i;
      }
      if (index === active) return;
      items[active]?.a.removeAttribute('aria-current');
      active = index;
      const {a, name} = items[active];
      a.setAttribute('aria-current','location');
      label.textContent = name;
      control.setAttribute('aria-label','展册目录，当前章节 ' + name);
    }
    function requestUpdate() {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(update);
    }
    window.addEventListener('scroll',requestUpdate,{passive:true});
    window.addEventListener('resize',requestUpdate);
    window.addEventListener('pageshow',requestUpdate);
    if ('ResizeObserver' in window) new ResizeObserver(requestUpdate).observe(root);
    update();
  }
  connectHall();
  root.querySelectorAll('nav.book-chapters,nav.lum-chapters,nav.manual-section-nav').forEach(contents);

  // One frame per group, derived from artwork metadata (no measuring on load).
  function sizeExhibit(gallery) {
    const pages = [...gallery.querySelectorAll('.album-art img')];
    if (!pages.length) return;
    const ratios = pages.map(img => Number(img.getAttribute('width')) / Number(img.getAttribute('height')))
      .filter(n => isFinite(n) && n > 0);
    if (!ratios.length) return;
    const narrow = Math.min(...ratios), wide = Math.max(...ratios);
    const type = wide < 1 ? 'vertical' : narrow >= 1.18 ? 'landscape' : 'varied';
    gallery.dataset.format = type;
    const frame = type === 'varied' ? 1 : Math.max(.65,Math.min(narrow,1.8));
    gallery.style.setProperty('--print-proportion',String(frame));
    if (pages.length === 1) gallery.dataset.solo = '';
    const stage = gallery.querySelector('.depth-stage');
    // A landscape print behind a portrait must only peek out on its own side.
    if (stage && wide / narrow > 1.55) {
      const fitRears = () => {
        const current = Number(stage.style.getPropertyValue('--depth-current-ratio'));
        for (const back of stage.querySelectorAll('.depth-back')) {
          const ratio = Number(back.style.getPropertyValue('--depth-ratio'));
          if (ratio && current) back.style.setProperty('--back-print-scale',String(Math.min(.68, .12 + .98 * current / ratio)));
        }
      };
      fitRears();
      new MutationObserver(fitRears).observe(stage,{attributes:true,attributeFilter:['style']});
    }
  }
  root.querySelectorAll('.curated-gallery').forEach(sizeExhibit);

  // When rotating between layouts, the previously hidden rail may still have
  // a zero width at the media-query change. Position it after the reflow.
  if ('ResizeObserver' in window) {
    const alignThumbs = new ResizeObserver(entries => {
      for (const {target:rail,contentRect} of entries) {
        if (!contentRect.width || rail.scrollWidth <= rail.clientWidth) continue;
        const selected = rail.querySelector('[aria-pressed="true"]');
        if (!selected) continue;
        const item = selected.getBoundingClientRect();
        const track = rail.getBoundingClientRect();
        const delta = (item.left + item.right - track.left - track.right) / 2;
        rail.scrollTo({left:rail.scrollLeft + delta,behavior:'instant'});
      }
    });
    root.querySelectorAll('.curated-gallery .album-thumbs,.curated-gallery .depth-thumbs')
      .forEach(rail => alignThumbs.observe(rail));
  }

  // One original and one installation share a heading and their existing readers.
  function pairPosterViews() {
    const intro = root.querySelector('.poster-design-intro');
    const original = intro?.closest('.coffee-design-gallery');
    const scene = original?.nextElementSibling;
    if (!intro || !scene) return;
    const first = original.querySelector('.curated-gallery[data-solo][data-format="vertical"]');
    const second = scene.querySelector('.curated-gallery[data-solo][data-format="landscape"]');
    const poster = original.querySelector('.single-poster-art img');
    const installations = scene.querySelectorAll('.poster-wall-display figure img');
    const legacy = poster && scene.id === 'poster-wall' && installations.length === 1;
    if ((!first || !second) && !legacy) return;
    const imageRatio = img => Number(img.getAttribute('width')) / Number(img.getAttribute('height'));
    const originalRatio = legacy ? imageRatio(poster) : Number(first.style.getPropertyValue('--print-proportion'));
    const sceneRatio = legacy ? imageRatio(installations[0]) : Number(second.style.getPropertyValue('--print-proportion'));
    if (![originalRatio,sceneRatio].every(r => Number.isFinite(r) && r > 0)) return;
    const spread = document.createElement('section');
    spread.className = 'poster-spread';
    spread.setAttribute('aria-labelledby','spread-title');
    spread.style.setProperty('--spread-columns','minmax(0,' + originalRatio + 'fr) minmax(0,' + sceneRatio + 'fr)');
    spread.innerHTML = '<div class="coffee-design-heading"><h2 id="spread-title">海报与应用</h2><small lang="en">Poster in Context</small></div>';
    original.before(intro, spread);
    spread.append(original, scene);
  }
  pairPosterViews();

  // The pocket album owns its own page changes. Give both displays a short
  // follow-through under the finger, adding horizontal navigation to the depth stage.
  function touchStage(stage) {
    const depth = stage.classList.contains('depth-stage');
    const panel = stage.parentElement;
    const itemSelector = depth ? '.depth-current' : '.album-art.is-current';
    let gesture = null, suppressTap = false;
    function release() {
      const item = gesture?.item;
      if (item && gesture.shift) {
        item.style.removeProperty('translate');
        if (!reduced.matches && item.animate) {
          item.animate([{translate:gesture.shift + 'px 0'},{translate:'0px 0'}],
            {duration:175,easing:'cubic-bezier(.25,.75,.25,1)'});
        }
      }
      gesture = null;
    }
    stage.addEventListener('pointerdown',event => {
      suppressTap = false;
      if (!event.isPrimary) { release(); return; }
      if (event.pointerType === 'mouse' || event.button !== 0) return;
      gesture = {id:event.pointerId, x:event.clientX, y:event.clientY, axis:'', item:stage.querySelector(itemSelector)};
    },{passive:true});
    stage.addEventListener('pointermove',event => {
      if (!gesture || event.pointerId !== gesture.id) return;
      const x = event.clientX - gesture.x, y = event.clientY - gesture.y;
      if (!gesture.axis && Math.max(Math.abs(x),Math.abs(y)) > 8) {
        gesture.axis = Math.abs(x) > 1.2 * Math.abs(y) ? 'x' : 'y';
        if (depth && gesture.axis === 'x') {
          stage.setPointerCapture(event.pointerId);
          suppressTap = true;
        }
      }
      if (gesture.axis !== 'x') return;
      gesture.distance = x;
      if (reduced.matches || !gesture.item) return;
      const direction = x < 0 ? 'next' : 'prev';
      const arrow = panel.querySelector('.' + (depth ? 'depth-' : 'album-') + direction);
      const resistance = arrow?.disabled || arrow?.matches('[aria-disabled=true]') ? .09 : .33;
      gesture.shift = Math.max(-48, Math.min(48, x * resistance));
      gesture.item.style.translate = gesture.shift + 'px 0';
    },{passive:true});
    stage.addEventListener('pointerup',event => {
      if (!gesture || event.pointerId !== gesture.id) return;
      const x = gesture.distance || 0;
      release();
      if (depth && Math.abs(x) >= 36) panel.querySelector(x < 0 ? '.depth-next' : '.depth-prev')?.click();
    });
    stage.addEventListener('pointercancel',release);
    stage.addEventListener('lostpointercapture',event => { if (event.target === stage) release(); });
    stage.addEventListener('click',event => {
      if (suppressTap && event.detail) { event.preventDefault(); event.stopImmediatePropagation(); }
      suppressTap = false;
    },true);
  }
  for (const gallery of root.querySelectorAll('.curated-gallery[data-format]:not([data-solo])')) {
    gallery.querySelectorAll('.depth-stage,.album-stage').forEach(touchStage);
    const depth = gallery.querySelector('.depth-stage');
    if (depth && matchMedia('(any-pointer:coarse)').matches) {
      depth.setAttribute('aria-label','作品景深展台，可左右滑动或点两侧切换');
      const hint = gallery.querySelector('.depth-hint');
      if (hint?.textContent.startsWith('点击两侧切换展品')) hint.textContent = '左右滑动切换 · 轻点主图细看';
    }
  }

  // Keep the title and subtitle of the 2022 show together around their authored divider.
  if (slug === 'graduation-exhibition-posters') {
    for (const el of root.querySelectorAll('.story-title-row h1,.story-title-row .project-subtitle')) {
      const pair = el.textContent.split(/\s*\|\s*/);
      if (pair.length !== 2) continue;
      const separator = document.createElement('span');
      separator.className = 'title-divider';
      separator.textContent = ' | ';
      const wrap = pair.map(text => Object.assign(document.createElement('span'),{className:'title-phrase',textContent:text}));
      el.replaceChildren(wrap[0],separator,wrap[1]);
    }
  }
})();
