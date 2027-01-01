(() => {
  const root = document.getElementById('project-root');
  const project = window.KALINA_ILLUSTRATION_STUDIES?.[document.body.dataset.project];
  if (!root || !project) return;
  const escape = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 4.1 21 12 4.5 19.9 10.2 12Z"/></svg>';
  const gallery = (items, id, title, english, process = false) => `
    <section class="coffee-design-gallery${process ? ' illustration-process-gallery' : ''}" aria-labelledby="${id}-title">
      <div class="coffee-design-inner">
        <div class="coffee-design-heading"><span>${english.toUpperCase()} / ${items.length} IMAGES</span><div class="coffee-title-stack"><h2 id="${id}-title">${title}</h2><small>${english}</small></div></div>
        <div class="coffee-carousel" data-source-order data-count-unit="张${process ? '过程图' : '作品图'}" aria-roledescription="轮播图" aria-label="${escape(project.title)} · ${title}">
          <div class="coffee-carousel-window"><div class="coffee-carousel-track">${items.map((item, index) => `
            <figure class="coffee-slide" aria-hidden="${index !== 0}"><a href="${item.src}" target="_blank" rel="noopener" aria-label="查看${escape(item.caption)}大图" tabindex="${index === 0 ? 0 : -1}"><img src="${item.preview}" data-thumb-src="${window.kalinaSiteURL(item.thumb)}" width="${item.width}" height="${item.height}" alt="${escape(item.alt)}"${process ? ' data-label="' + escape(item.caption) + '"' : ''} loading="${!process && index === 0 ? 'eager' : 'lazy'}" decoding="async"${!process && index === 0 ? ' fetchpriority="high"' : ''}></a></figure>`).join('')}
          </div></div>
          <button class="coffee-carousel-arrow coffee-carousel-prev" type="button" aria-label="上一张${title}">${arrow}</button>
          <button class="coffee-carousel-arrow coffee-carousel-next" type="button" aria-label="下一张${title}">${arrow}</button>
        </div>
        <div class="coffee-carousel-meta" aria-live="polite"><span class="coffee-carousel-count">01 / ${String(items.length).padStart(2,'0')}</span></div>
      </div>
    </section>`;
  root.innerHTML = window.kalinaSiteHTML(`
    <div class="coffee-top-band"><div class="coffee-top-scenery" aria-hidden="true"><i class="coffee-bubble coffee-bubble-one"></i><i class="coffee-bubble coffee-bubble-two"></i></div>
      <section class="project-top coffee-top">
        <div class="project-topline"><a href="/work/illustration/">← 返回插画设计</a><span>ILLUSTRATION / ${project.number}</span></div>
        <h1>${escape(project.title)}</h1><p class="project-subtitle">${escape(project.subtitle)}</p>
        <figure class="coffee-guide"><img loading="lazy" src="/assets/character-3d-v2.png" alt="KALINA 画家 IP，为插画项目作介绍" width="232" height="232"><figcaption>${escape(project.note)}</figcaption></figure>
      </section>
    </div>
    <section class="coffee-information" aria-labelledby="coffee-information-title"><div class="coffee-information-inner">
      <div class="coffee-information-heading"><span>ABOUT THE PROJECT</span><div class="coffee-title-stack"><h2 id="coffee-information-title">项目资料</h2><small>Project Information</small></div></div>
      ${project.cards.map((card,index) => `<article class="coffee-information-row"><div class="coffee-information-label"><span>${String(index+1).padStart(2,'0')} / 03</span><h3>${escape(card.title)}</h3><small>${escape(card.english)}</small></div><p>${escape(card.body)}</p></article>`).join('')}
    </div></section>
    ${gallery(project.gallery, 'illustration-gallery', '设计展示', 'Illustration & Applications')}
    ${project.process?.length ? gallery(project.process, 'illustration-process', '创作过程', 'Drawing Process', true) : ''}
    <nav class="project-next" aria-label="项目导航"><a href="/work/illustration/">← 插画设计目录</a><a href="/projects/${project.next}/">下一项目：${escape(project.nextName)} ↗</a></nav>
  `);
})();
