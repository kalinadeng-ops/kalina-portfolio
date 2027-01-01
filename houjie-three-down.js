(() => {
  const root = document.getElementById('project-root');
  if (!root || document.body.dataset.project !== 'houjie-three-down') return;
  const base = '/assets/projects/houjie-three-down/preview/';
  const labels = [
    '原方案封面', '主题主视觉', '主背景与两侧打卡装置', '活动横幅',
    '内容介绍牌', '活动指引牌', '竹编镂空卡纸', '竹编效果展示',
    '露营区装饰布置', '互动手举牌', '照片分享首页', '照片分享画面',
    '照片分享竖图', '照片分享视频海报', '原方案结尾'
  ];
  const slides = labels.map((label, index) => ({
    src: `${base}${String(index + 1).padStart(2, '0')}.webp?v=6`,
    label,
    alt: `厚街镇大学生三下乡活动 · ${label}`
  }));
  const information = [
    { cn: '项目概述', en: 'PROJECT OVERVIEW', text: '「让非遗飞起来」是厚街镇大学生暑期三下乡活动的视觉主题。方案涵盖主背景墙、打卡装置、体验引导、现场氛围与照片分享画面。' },
    { cn: '视觉构思', en: 'VISUAL CONCEPT', text: '主视觉以切纸感的标题组合蓝、黄、红色块，将竹编、灯笼、旗帜等活动元素转化为轻快的插画语言，突出大学生参与非遗体验的活力。' },
    { cn: '物料延展', en: 'EVENT APPLICATIONS', text: '按现场观看、动线指引、近距离操作与线上分享的使用距离，将同一主题延展为背景墙、横幅、介绍牌、指引牌、竹编工具、手举牌和照片分享画面。' }
  ];
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 4.1 21 12 4.5 19.9 10.2 12Z"/></svg>';
  const carousel = `<div class="coffee-carousel" role="region" aria-roledescription="轮播图" aria-label="厚街镇大学生三下乡活动设计方案图">
    <div class="coffee-carousel-window"><div class="coffee-carousel-track">${slides.map((slide,index) => `<figure class="coffee-slide" aria-hidden="${index !== 0}"><a href="${slide.src}" aria-label="查看第 ${index + 1} 张方案图" tabindex="${index ? -1 : 0}"><img src="${slide.src}" alt="${slide.alt}" data-label="${slide.label}" width="3200" height="1800" loading="${index ? 'lazy' : 'eager'}" decoding="async"></a></figure>`).join('')}</div></div>
    <button class="coffee-carousel-arrow coffee-carousel-prev" type="button" aria-label="上一张方案图">${arrow}</button>
    <button class="coffee-carousel-arrow coffee-carousel-next" type="button" aria-label="下一张方案图">${arrow}</button>
  </div><div class="coffee-carousel-meta" aria-live="polite"><span class="coffee-carousel-count">01 / 15</span></div>`;
  root.innerHTML = window.kalinaSiteHTML(`
    <div class="coffee-top-band"><div class="coffee-top-scenery" aria-hidden="true"><i class="coffee-bubble coffee-bubble-one"></i><i class="coffee-bubble coffee-bubble-two"></i></div>
      <section class="project-top coffee-top">
        <div class="project-topline"><a href="/work/event-materials/">← 返回活动物料设计</a><span>EVENT VISUAL DESIGN / 04</span></div>
        <p class="project-kicker">厚街镇大学生暑期三下乡活动</p><h1>让非遗飞起来</h1><p class="project-subtitle">活动主视觉与现场物料设计</p>
        <figure class="coffee-guide"><img loading="lazy" src="/assets/character-3d-v2.png" alt="KALINA 画家 IP 导览项目" width="232" height="232"><figcaption>一起走进这场活动设计。</figcaption></figure>
      </section>
    </div>
    <section class="coffee-design-gallery" aria-labelledby="houjie-gallery-title"><div class="coffee-design-inner">
      <div class="coffee-design-heading"><span>DESIGN PRESENTATION / 15 IMAGES</span><div class="coffee-title-stack"><h2 id="houjie-gallery-title">设计方案图</h2><small>Design Presentation</small></div><p>从活动主视觉、现场物料到照片分享，依次展开。</p></div>
      ${carousel}
    </div></section>
    <section class="coffee-information" aria-labelledby="houjie-information-title"><div class="coffee-information-inner">
      <div class="coffee-information-heading"><span>ABOUT THE PROJECT</span><div class="coffee-title-stack"><h2 id="houjie-information-title">项目资料</h2><small>Project Information</small></div></div>
      ${information.map(({cn,en,text}, index) => `<article class="coffee-information-row"><div class="coffee-information-label"><span>0${index + 1} / 03</span><h3>${cn}</h3><small>${en}</small></div><p>${text}</p></article>`).join('')}
    </div></section>
    <div class="coffee-design-gallery"><div class="coffee-design-inner"><nav class="project-next" aria-label="项目导航"><a href="/work/event-materials/">← 活动物料设计目录</a><a href="/work/illustration/">继续参观：插画设计 ↗</a></nav></div></div>
  `);
})();
