(() => {
  const root = document.getElementById('project-root');
  if (!root || document.body.dataset.project !== 'dongguan-women-tech') return;
  const base = '/assets/projects/dongguan-women-tech/preview/';
  const labels = [
    '设计方案封面', '主 KV', '现场布局图', '舞台背景墙', '打卡点组合',
    '舞台讲台', '签到处立牌', '签到背景板', '泡沫字', '茶歇区展示架',
    '停车场指引牌', '互动手举牌', '分组桌面立牌', '主席台三角台签'
  ];
  const slides = labels.map((label, index) => ({
    src: `${base}${String(index + 1).padStart(2, '0')}.webp`,
    label,
    alt: `东莞市妇联女科技工作者活动 · ${label}`
  }));
  const cover = document.body.dataset.coverBase;
  if (cover) {
    slides[0].src = cover + 'full.webp';
    slides[0].preview = cover + 'preview.webp';
    slides[0].thumb = cover + 'thumb.webp';
  }
  const information = [
    { cn: '项目概述', en: 'PROJECT OVERVIEW', text: '围绕东莞市贯彻中国妇女十三大精神宣讲会暨女科技工作者学习交流活动，建立覆盖主视觉、舞台、签到、导视与互动展示的物料体系。' },
    { cn: '视觉构思', en: 'VISUAL CONCEPT', text: '从「科创智造她力量 卓越领航她风采」出发，提取城市建筑剪影、科技流线与渐变球体，以紫蓝为基调、青色为动态点缀，形成兼具识别度与现场氛围的视觉语言。' },
    { cn: '场景延展', en: 'EVENT APPLICATIONS', text: '按远距离识别与近距离阅读的不同需求，将主视觉延展至 LED 背景墙、签到区、茶歇区、停车引导、桌牌和手举牌，使各触点保持统一的标题层级、配色和图形节奏。' }
  ];
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 4.1 21 12 4.5 19.9 10.2 12Z"/></svg>';
  const carousel = `<div class="coffee-carousel" ${cover ? "data-source-order" : ""} role="region" aria-roledescription="轮播图" aria-label="东莞市妇联女科技工作者活动设计方案图">
    <div class="coffee-carousel-window"><div class="coffee-carousel-track">${slides.map((slide,index) => `<figure class="coffee-slide" aria-hidden="${index !== 0}"><a href="${slide.src}" aria-label="查看第 ${index + 1} 张方案图" tabindex="${index ? -1 : 0}"><img src="${slide.preview || slide.src}" ${slide.thumb ? `data-thumb-src="${window.kalinaSiteURL(slide.thumb)}"` : ""} alt="${slide.alt}" data-label="${slide.label}" width="2400" height="1350" loading="${index ? 'lazy' : 'eager'}" decoding="async"></a></figure>`).join('')}</div></div>
    <button class="coffee-carousel-arrow coffee-carousel-prev" type="button" aria-label="上一张方案图">${arrow}</button>
    <button class="coffee-carousel-arrow coffee-carousel-next" type="button" aria-label="下一张方案图">${arrow}</button>
  </div><div class="coffee-carousel-meta" aria-live="polite"><span class="coffee-carousel-count">01 / 14</span></div>`;
  root.innerHTML = window.kalinaSiteHTML(`
    <div class="coffee-top-band"><div class="coffee-top-scenery" aria-hidden="true"><i class="coffee-bubble coffee-bubble-one"></i><i class="coffee-bubble coffee-bubble-two"></i></div>
      <section class="project-top coffee-top">
        <div class="project-topline"><a href="/work/event-materials/">← 返回活动物料设计</a><span>EVENT VISUAL DESIGN / 03</span></div>
        <p class="project-kicker">活动视觉与物料设计</p><h1>东莞市妇联女科技工作者活动</h1><p class="project-subtitle">科创智造她力量 · 卓越领航她风采</p>
        <figure class="coffee-guide"><img loading="lazy" src="/assets/character-3d-v2.png" alt="KALINA 画家 IP 导览项目" width="232" height="232"><figcaption>一起走进这场活动设计。</figcaption></figure>
      </section>
    </div>
    <section class="coffee-design-gallery" aria-labelledby="women-tech-gallery-title"><div class="coffee-design-inner">
      <div class="coffee-design-heading"><span>DESIGN PRESENTATION / 14 IMAGES</span><div class="coffee-title-stack"><h2 id="women-tech-gallery-title">设计方案图</h2><small>Design Presentation</small></div><p>从主题主视觉到现场物料，依次展开。</p></div>
      ${carousel}
    </div></section>
    <section class="coffee-information" aria-labelledby="women-tech-information-title"><div class="coffee-information-inner">
      <div class="coffee-information-heading"><span>ABOUT THE PROJECT</span><div class="coffee-title-stack"><h2 id="women-tech-information-title">项目资料</h2><small>Project Information</small></div></div>
      ${information.map(({cn,en,text}, index) => `<article class="coffee-information-row"><div class="coffee-information-label"><span>0${index + 1} / 03</span><h3>${cn}</h3><small>${en}</small></div><p>${text}</p></article>`).join('')}
    </div></section>
    <div class="coffee-design-gallery"><div class="coffee-design-inner"><nav class="project-next" aria-label="项目导航"><a href="/work/event-materials/">← 活动物料设计目录</a><a href="/work/illustration/">继续参观：插画设计 ↗</a></nav></div></div>
  `);
})();
