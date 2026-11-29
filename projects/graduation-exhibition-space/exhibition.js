(() => {
  const albums = [
    { key: 'plan', title: '设计图', english: 'Design Drawings' },
    { key: 'print', title: '效果图', english: 'Design Visualizations' },
    { key: 'scene', title: '现场图', english: 'On-site Photography' }
  ];
  const information = document.querySelector('#project-information');
  const media = window.graduationSpaceMedia;
  if (!information || !media) return;

  function slide(item, index, album) {
    const figure = document.createElement('figure');
    figure.className = 'coffee-slide';
    figure.setAttribute('aria-hidden', String(index !== 0));

    const link = document.createElement('a');
    link.href = window.kalinaSiteURL(item.src);
    link.tabIndex = index === 0 ? 0 : -1;
    link.setAttribute('aria-label', '放大查看' + item.label);

    const image = document.createElement('img');
    image.src = window.kalinaSiteURL(item.preview);
    image.dataset.thumbSrc = window.kalinaSiteURL(item.thumb);
    image.dataset.label = item.label;
    image.alt = item.alt || item.label;
    image.width = item.width;
    image.height = item.height;
    image.loading = album.key === 'plan' && index === 0 ? 'eager' : 'lazy';
    image.decoding = 'async';
    link.append(image);
    figure.append(link);
    return figure;
  }

  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 4.1 21 12 4.5 19.9 10.2 12Z"/></svg>';
  for (const album of albums) {
    const items = media[album.key];
    if (!items?.length) continue;
    const titleId = 'space-' + album.key + '-title';
    const section = document.createElement('section');
    section.className = 'coffee-design-gallery';
    section.setAttribute('aria-labelledby', titleId);
    section.innerHTML = `
      <div class="coffee-design-inner">
        <div class="coffee-design-heading">
          <span lang="en">${album.english.toUpperCase()} / ${items.length} BOARDS</span>
          <div class="coffee-title-stack"><h2 id="${titleId}">${album.title}</h2><small lang="en">${album.english}</small></div>
        </div>
        <div class="coffee-carousel" data-source-order data-count-unit="张展板" role="region" aria-roledescription="轮播图" aria-label="${album.title}">
          <div class="coffee-carousel-window"><div class="coffee-carousel-track"></div></div>
          <button class="coffee-carousel-arrow coffee-carousel-prev" type="button" aria-label="上一张${album.title}">${arrow}</button>
          <button class="coffee-carousel-arrow coffee-carousel-next" type="button" aria-label="下一张${album.title}">${arrow}</button>
        </div>
        <div class="coffee-carousel-meta" aria-live="polite"><span class="coffee-carousel-count">01 / ${String(items.length).padStart(2, '0')}</span></div>
      </div>`;
    section.querySelector('.coffee-carousel-track').append(...items.map((item, index) => slide(item, index, album)));
    information.before(section);
  }
})();
