(() => {
  'use strict';
  const film = document.querySelector('#film-01 video');
  const videos = [...document.querySelectorAll('.yunxi-film video[loop]')];
  if (!film || !videos.length) return;

  // The feature has a soundtrack. Only a user action can start or resume it.
  const start = document.createElement('button');
  start.type = 'button';
  start.className = 'yunxi-start';
  start.setAttribute('aria-label', '播放短片《山水入席》');
  start.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4.9Q6 2.9 7.8 4L20 11Q21.8 12 20 13L7.8 20Q6 21.1 6 19.1Z"/></svg>';
  film.after(start);
  film.controls = false;
  start.addEventListener('click', () => {
    start.hidden = true;
    film.controls = true;
    film.play().catch(() => {
      film.controls = false;
      start.hidden = false;
    });
    film.focus({preventScroll:true});
  });
  film.addEventListener('ended', () => {
    start.setAttribute('aria-label', '重新播放《山水入席》');
    start.hidden = false;
    film.controls = false;
  });
  function pauseFeature() {
    if (!film.webkitDisplayingFullscreen && document.fullscreenElement !== film &&
        document.pictureInPictureElement !== film && !film.paused) film.pause();
  }
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) pauseFeature();
  }, {rootMargin:'-64px 0px 0px 0px'}).observe(film);

  // Keep native controls until the browser confirms the first frame is playing.
  const state = new Map(videos.map(video => [video, {
    visible: false, userPaused: false, autoPaused: false, starting: false
  }]));
  const canShow = video => state.get(video).visible && !document.hidden &&
    !document.querySelector('.art-reader[open]');

  function update(video) {
    const s = state.get(video);
    if (!canShow(video)) {
      if (!video.paused && !video.webkitDisplayingFullscreen &&
          document.fullscreenElement !== video && document.pictureInPictureElement !== video) {
        s.autoPaused = true;
        video.pause();
        video.muted = true;
      }
      return;
    }
    if (s.userPaused || s.starting || !video.paused) return;
    s.starting = true;
    video.muted = true;
    video.play().catch(() => {
      if (canShow(video)) video.controls = true;
    }).finally(() => { s.starting = false; });
  }
  const refresh = () => {
    if (document.hidden || document.querySelector('.art-reader[open]')) pauseFeature();
    videos.forEach(update);
  };
  const viewport = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const s = state.get(entry.target);
      const visible = entry.isIntersecting && entry.intersectionRatio >= (s.visible ? .1 : .32);
      if (s.visible === visible) continue;
      s.visible = visible;
      update(entry.target);
    }
  }, {rootMargin: '-64px 0px 0px 0px', threshold: [0, .1, .32]});

  // The three silent studies behave like GIFs. Their pause control stays off the artwork.
  function studyControl(video) {
    const caption = video.closest('figure').querySelector('figcaption');
    const name = caption.querySelector('h3').textContent;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'yunxi-toggle';
    toggle.hidden = true;
    caption.append(toggle);
    function sync() {
      toggle.setAttribute('aria-label', (video.paused ? '播放' : '暂停') + name);
      toggle.classList.toggle('is-paused', video.paused);
    }
    video.addEventListener('playing', () => {
      video.controls = false;
      toggle.hidden = false;
      sync();
    });
    video.addEventListener('pause', sync);
    toggle.addEventListener('click', () => {
      if (video.paused) video.play().catch(() => { video.controls = true; });
      else video.pause();
    });
  }

  for (const video of videos) {
    const s = state.get(video);
    video.muted = true;
    studyControl(video);
    video.addEventListener('pause', () => {
      if (!s.autoPaused && canShow(video) && !video.seeking) s.userPaused = true;
      s.autoPaused = false;
    });
    video.addEventListener('play', () => { s.userPaused = false; });
    video.addEventListener('playing', () => { if (!canShow(video)) update(video); });
    viewport.observe(video);
  }
  document.addEventListener('visibilitychange', refresh);
  window.addEventListener('pageshow', refresh);
  const readerWatch = new MutationObserver(refresh);
  document.querySelectorAll('.art-reader').forEach(reader =>
    readerWatch.observe(reader, {attributes:true, attributeFilter:['open']})
  );
})();
