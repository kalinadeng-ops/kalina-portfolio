/* Snapshot of the standard project renderer; shared files remain untouched. */
(() => {
const projects = {"juxi-poetry":window.KalinaPoetryProject};
const key = document.body.dataset.project;
const project = projects[key];
const root = document.getElementById('project-root');
if (root && project) {
  const directoryHref = `/work/${project.categoryKey}/` + (project.categoryKey === 'posters' ? `#poster-${key}` : '');
  const groups = window.KALINA_PROJECT_GALLERY?.[key] ?? [];
  const imageCount = groups.reduce((count, group) => count + group.items.length, 1);
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const projectIntro = project.exhibit?.intro;
  const pageTitle = projectIntro ? `${projectIntro.brand}｜${project.exhibit.heading}` : project.title;
  document.title = `${pageTitle}｜KALINA 作品集`;
  if (project.exhibit || key === 'prismora' || key === 'hanging-coffee' || key === 'craft-beer' || key === 'luminaere' || key === 'lumirose-atoll' || key === 'tianjingsha' || key === 'miaoxing-tea' || key === 'probiotic-lozenges' || key === 'guanyi-blossoms' || key === 'voyager-coffee') {
    const exhibit = project.exhibit || {"tianjingsha":{"heading":"天净沙文创","kicker":"白朴《天净沙》四季诗词 · 插画设计","subtitle":"寓情于景，绘景抒情","note":"跟我一起，走进诗中的四季。","number":"01","discipline":"ILLUSTRATION","coverCaption":"白朴《天净沙》系列 · 诗词文创礼盒","noFilm":true,"film":null,"labels":[["项目介绍","PROJECT INTRODUCTION"],["设计理念","DESIGN CONCEPT"],["文创延展","CULTURAL APPLICATIONS"]],"info":["本套文创礼盒设计以白朴《天净沙》四首小令为灵感，围绕诗中描绘的春、夏、秋、冬四季之景展开插画创作，并延伸至系列文创产品，将诗词意境融入日常使用场景。","提取诗中具有代表性的景物元素，以国潮风格再现四季之景。通过花鸟、植物、建筑、人物与山水的组合，连接传统诗词之美与现代插画表达，寓情于景，绘景抒情。","四季主视觉延伸至杯垫、徽章、帆布袋、便利贴、鼠标垫、信封、信纸、U盘、书签及邮票等文创设计，以统一的系列插画连接不同载体，让诗中的四季进入生活。"]},"guanyi-blossoms":{"heading":"莞邑花开","kicker":"城市文化的插画表达 · 插画设计","subtitle":"东莞城市符号插画展 · 展览设计方案","note":"跟我一起，发现城市里的灵感。","number":"02","discipline":"ILLUSTRATION","coverCaption":"莞邑花开 · 展览设计方案封面","noFilm":true,"film":null,"labels":[["项目介绍","PROJECT INTRODUCTION"],["设计理念","DESIGN CONCEPT"],["展览视觉体系","EXHIBITION VISUAL SYSTEM"]],"info":["「莞邑花开」东莞城市符号插画展以东莞的城市文化为创作主题，将城市记忆转化为插画语言。本项目为展览设计方案，围绕城市符号展开主视觉、宣传物料、导视、空间效果图与文创应用的整体设计。","以插画艺术对东莞城市符号进行「有形转有形」的视觉语言转化，将艺术、文化与空间相结合。画面采用扁平风格与分镜插画组合，选取纽带雕塑、玉兰花、虎门大桥、龙舟、金鳌洲塔等城市元素，以明艳活泼的色彩呈现轻松有趣的视觉效果。","以统一的主视觉、标准色彩和城市插画贯穿展览各类触点，延展至海报、门票、证件、导视、展区地图及互动打卡装置，并通过空间效果图呈现应用方式。明信片、台历与徽章等文创设计进一步连接展览主题与日常生活。"]}}[key];
    const slides = [
      { src: project.cover, alt: project.coverAlt, caption: exhibit.coverCaption, ...project.coverDetails },
      ...groups.flatMap(group => group.items)
    ];
    const hasDimensions = slides.every(slide => slide.width > 0 && slide.height > 0);
    const figures = slides.map((slide, index) => {
      const first = index === 0;
      const alt = first || slide.preview ? slide.alt : `${project.title}设计图：${slide.caption}`;
      const dimensions = hasDimensions ? `width="${slide.width}" height="${slide.height}"` : '';
      const thumb = slide.thumb ? `data-thumb-src="${window.kalinaSiteURL(slide.thumb)}"` : '';
      return `<figure class="coffee-slide" aria-hidden="${!first}"><a href="${slide.src}" target="_blank" rel="noopener" aria-label="查看第 ${index + 1} 张设计图大图" tabindex="${first ? 0 : -1}"><img src="${slide.preview || slide.src}" alt="${escapeHTML(alt)}" ${dimensions} ${thumb} loading="${first ? 'eager' : 'lazy'}" decoding="async"></a></figure>`;
    }).join('');
    const seriesTitle = projectIntro && /^(「[^」]+」)(.+)$/.exec(exhibit.heading);
    const projectName = seriesTitle
      ? seriesTitle.slice(1).map(part => `<span class="packaging-title-part">${escapeHTML(part)}</span>`).join('')
      : escapeHTML(exhibit.heading);
    const subtitle = Array.isArray(exhibit.subtitle)
      ? exhibit.subtitle.map(part => `<span>${escapeHTML(part)}</span>`).join(' | ')
      : exhibit.subtitle;
    const heroTitles = projectIntro ? `
      <h1 class="packaging-brand-title">${escapeHTML(projectIntro.brand)}</h1>
      <p class="project-subtitle packaging-project-name">${projectName}</p>
      ${subtitle ? `<p class="packaging-tagline">${subtitle}</p>` : ''}` : `
      <p class="project-kicker">${exhibit.kicker}</p>
      <h1>${exhibit.heading}</h1>
      ${subtitle ? `<p class="project-subtitle">${subtitle}</p>` : ''}`;
    const introCard = projectIntro ? `
      <section class="packaging-overview" aria-labelledby="packaging-overview-title">
        <h2 id="packaging-overview-title">项目介绍</h2>
        <dl>
          <div class="packaging-task"><dt>设计任务</dt><dd>${escapeHTML(projectIntro.task)}</dd></div>
          <div class="packaging-style"><dt>视觉风格</dt><dd>${escapeHTML(projectIntro.style)}</dd></div>
        </dl>
      </section>` : '';
    const information = `
      <section class="coffee-information" ${projectIntro ? 'id="project-information" tabindex="-1" data-rationale' : ''} aria-labelledby="coffee-information-title">
        <div class="coffee-information-inner">
          <div class="coffee-information-heading">${projectIntro ? '' : '<span>ABOUT THE PROJECT / 01</span>'}<div class="coffee-title-stack"><h2 id="coffee-information-title">${projectIntro ? '设计阐述' : '项目资料'}</h2><small${projectIntro ? ' lang="en"' : ''}>${projectIntro ? 'Design Rationale' : 'Project Information'}</small></div></div>
          ${exhibit.info.map((text, index) => `<article class="coffee-information-row"><div class="coffee-information-label"><span>${String(index + 1).padStart(2, '0')} / ${String(exhibit.info.length).padStart(2, '0')}</span><h3>${exhibit.labels[index][0]}</h3><small>${exhibit.labels[index][1]}</small></div><p>${text}</p></article>`).join('')}
        </div>
      </section>`;
    const projectNav = `<nav class="project-next" aria-label="项目导航"><a href="${directoryHref}">← ${project.category}目录</a><a href="/projects/${project.next}/">下一项目：${project.nextName} ↗</a></nav>`;
    root.innerHTML = window.kalinaSiteHTML(`
      <div class="coffee-top-band">
        <div class="coffee-top-scenery" aria-hidden="true"><i class="coffee-orbit"></i><i class="coffee-bubble coffee-bubble-one"></i><i class="coffee-bubble coffee-bubble-two"></i><i class="coffee-spark coffee-spark-one"></i><i class="coffee-spark coffee-spark-two"></i></div>
        <section class="project-top coffee-top">
        <div class="project-topline"><a href="${directoryHref}">← 返回${project.category}</a><span>${exhibit.discipline || 'PACKAGING DESIGN'} / ${exhibit.number}</span></div>
        ${heroTitles}
        <figure class="coffee-guide" data-ip-motion>
          <img class="ip-motion-poster" src="/assets/kalina-opening-poster-v4.png" alt="KALINA 画家 IP 举起画笔，为设计项目作介绍" width="480" height="480">
          <canvas class="ip-motion-canvas" width="480" height="480" role="img" aria-label="KALINA 画家 IP 挥动画笔、小跳并洒落星星的动画"></canvas>
          <video class="ip-motion-source" autoplay loop muted playsinline preload="metadata" aria-hidden="true" tabindex="-1"><source src="/assets/kalina-opening-rgb-alpha-v4.mp4" type="video/mp4"></video>
          <figcaption>${exhibit.note}<span aria-hidden="true">✦</span></figcaption>
          <span class="motion-sr-only" role="status" aria-live="polite">画家 IP 动画自动播放。</span>
        </figure>
        </section>
      </div>
      ${projectIntro ? introCard : information}
      <section class="coffee-design-gallery" aria-labelledby="coffee-gallery-title">
        <div class="coffee-design-inner">
          <div class="coffee-design-heading"><span>DESIGN GALLERY / ${slides.length} ${slides.length === 1 ? 'IMAGE' : 'IMAGES'}</span><div class="coffee-title-stack"><h2 id="coffee-gallery-title">设计图</h2><small>Design Gallery</small></div><p>${slides.length === 1 ? '点击海报，放大查看。' : '使用左右箭头切换图片，点击图片查看大图。'}</p></div>
          <div class="coffee-carousel" ${hasDimensions ? 'data-source-order' : ''} aria-roledescription="轮播图" aria-label="${project.title} 设计图">
            <div class="coffee-carousel-window"><div class="coffee-carousel-track">${figures}</div></div>
            <button class="coffee-carousel-arrow coffee-carousel-prev" type="button" aria-label="上一张设计图"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 4.1 21 12 4.5 19.9 10.2 12Z"/></svg></button>
            <button class="coffee-carousel-arrow coffee-carousel-next" type="button" aria-label="下一张设计图"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 4.1 21 12 4.5 19.9 10.2 12Z"/></svg></button>
          </div>
          <div class="coffee-carousel-meta" aria-live="polite"><span class="coffee-carousel-count">01 / ${String(slides.length).padStart(2,'0')}</span></div>
          ${exhibit.noFilm ? '' : `<section class="coffee-motion" aria-labelledby="coffee-motion-title">
            <div class="coffee-motion-heading"><span>MOTION FILM / ${exhibit.film ? exhibit.film.duration+' SEC' : 'COMING SOON'}</span><div class="coffee-title-stack"><h2 id="coffee-motion-title">品牌包装展示短片</h2><small>Brand Packaging Showcase Film</small></div><p>${exhibit.film ? '点击播放 · 含配乐' : '展示短片待补充'}</p></div>
            ${exhibit.film ? `<video class="coffee-motion-player" controls playsinline preload="metadata" poster="${exhibit.film.poster}" aria-label="${project.title} 品牌包装展示短片"><source src="${exhibit.film.src}" type="video/mp4">浏览器无法播放时，<a href="${exhibit.film.src}">打开短片文件</a>。</video>` : '<div class="project-film-pending"><span aria-hidden="true">▷</span><p>绵酿奇遇，下一幕待续。</p><small>Packaging film coming soon</small></div>'}
          </section>`}
          ${projectIntro ? '' : projectNav}
        </div>
      </section>
      ${projectIntro ? information + projectNav : ''}
    `);

  } else {
    root.innerHTML = window.kalinaSiteHTML(`
    <section class="project-top">
      <div class="project-topline"><a href="${directoryHref}">← 返回${project.category}</a><span>${project.english.toUpperCase()}</span></div>
      <p class="project-kicker">${project.type}</p>
      <h1>${project.title}</h1>
      <p class="project-subtitle">${project.english}</p>
    </section>
    <figure class="project-cover"><a href="${project.cover}" target="_blank" rel="noopener" aria-label="查看${project.title}封面原图"><img src="${project.cover}" alt="${project.coverAlt}" fetchpriority="high"></a><figcaption>01 / ${project.type} · 点击图片查看原始尺寸</figcaption></figure>
    <section class="project-gallery-section" aria-labelledby="gallery-title">
      <div class="project-gallery-inner"><div class="project-gallery-heading"><span>VISUAL GALLERY / ${imageCount} IMAGES</span><h2 id="gallery-title">视觉呈现</h2><p>收录 ${imageCount} 张作品图。点击图片查看大图；保留原有画面与包装文字。</p></div>
      ${groups.map((group, groupIndex) => `<section class="project-gallery-group" aria-labelledby="gallery-group-${groupIndex}"><div class="project-gallery-group-heading"><h3 id="gallery-group-${groupIndex}">${escapeHTML(group.title)}</h3><span>${group.items.length} 张</span></div><div class="project-gallery-grid">${group.items.map((item, index) => `<figure class="project-visual"><a href="${item.src}" target="_blank" rel="noopener" aria-label="查看${escapeHTML(item.caption)}大图"><img src="${item.src}" alt="${escapeHTML(item.alt)}" loading="lazy" decoding="async"></a><figcaption>${String(index + 1).padStart(2, '0')} / ${escapeHTML(item.caption)}</figcaption></figure>`).join('')}</div></section>`).join('')}
      <div class="project-information"><h2>项目资料</h2><p>项目背景、本人职责、设计过程及成果信息待补充与核对。</p></div>
      <nav class="project-next" aria-label="项目导航"><a href="${directoryHref}">← ${project.category}目录</a><a href="/projects/${project.next}/">下一项目：${project.nextName} ↗</a></nav>
      </div>
    </section>
  `);
  }
}

})();
