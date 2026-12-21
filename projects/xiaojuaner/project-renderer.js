(() => {
  const project = window.KalinaXiaojuaner;
  const root = document.getElementById('project-root');
  if (!root || !project) return;
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const cards = [
    {title:'从纸角生长的角色', english:'Character Concept', body:'小卷耳以「爱听故事的城市记录者」为定位，从采访本与折纸中提取造型。卷起的纸角构成头部轮廓，红色折角化作耳朵，蓝色身体与奶油白面部建立主识别；随身采访本连接角色身份与记录故事的行为。'},
    {title:'让性格进入动作与故事', english:'Actions & Storytelling', body:'围绕好奇、温柔、有一点小迷糊的性格，将采访、倾听、速记、请教与学编等行为发展为动作和表情。草编场景与《漏记的一笔》把这些动作串成日常叙事，使角色通过观察、提问与尝试参与地方文化。'},
    {title:'把东莞装进口袋', english:'City Culture Series', body:'以「灯里藏座城」「镜里有座桥」「投进一座城」「水边的问号」组成四款城市主题。插画、角色动作、公仔和包装相互呼应，把灯光、桥梁、球场与水边见闻转化为可辨识、可收藏的系列形象。'},
    {title:'从开盒到随身记录', english:'Packaging & Paper Goods', body:'以采集卡、可陈列景台和分步开盒组织体验，让包装延续角色的采访故事。采访本、日记、贴纸、书签与包装纸共用纸飞机、纸角和虚线轨迹；结构尺寸、内托适配与纸样装配则补充展示从视觉到实物的设计思考。'}
  ];
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 4.1 21 12 4.5 19.9 10.2 12Z"/></svg>';
  const gallery = section => {
    const pages = project.pages.slice(section.start-1,section.end);
    return `<section class="coffee-design-gallery${section.closing?' book-closing':''}" id="book-${section.id}" data-book-section="${section.id}" aria-labelledby="book-title-${section.id}"><div class="coffee-design-inner">
      <div class="coffee-design-heading"><span lang="en">${section.english.toUpperCase()} / ${pages.length} ${pages.length===1?'PAGE':'PAGES'}</span><div class="coffee-title-stack"><h2 id="book-title-${section.id}">${section.title}</h2><small lang="en">${section.english}</small></div></div>
      <div class="coffee-carousel" data-source-order data-count-unit="页" aria-roledescription="轮播图" aria-label="小卷耳 · ${section.title}">
        <div class="coffee-carousel-window"><div class="coffee-carousel-track">${pages.map((item,index)=>`<figure class="coffee-slide" aria-hidden="${index!==0}"><a href="${item.src}" aria-label="放大查看第${item.number}页：${escape(item.label)}" tabindex="${index===0?'0':'-1'}"><img src="${item.preview}" data-thumb-src="${item.thumb}" data-label="${escape(item.label)}" width="${item.width}" height="${item.height}" alt="小卷耳 · ${escape(item.label)}" loading="${section.start===1&&index===0?'eager':'lazy'}" decoding="async"${section.start===1&&index===0?' fetchpriority="high"':''}></a></figure>`).join('')}</div></div>
        <button type="button" class="coffee-carousel-arrow coffee-carousel-prev" aria-label="上一页${section.title}">${arrow}</button><button type="button" class="coffee-carousel-arrow coffee-carousel-next" aria-label="下一页${section.title}">${arrow}</button>
      </div><div class="coffee-carousel-meta" aria-live="polite"><span class="coffee-carousel-count">01 / ${String(pages.length).padStart(2,'0')}</span></div>
    </div></section>`;
  };
  root.innerHTML = window.kalinaSiteHTML(`
    <div class="coffee-top-band"><div class="coffee-top-scenery" aria-hidden="true"><i class="coffee-bubble coffee-bubble-one"></i><i class="coffee-bubble coffee-bubble-two"></i></div>
      <section class="project-top coffee-top">
        <div class="project-topline"><a href="/work/ip-design/">← 返回IP设计</a><span>IP DESIGN / 01</span></div>
        <h1>小卷耳</h1><p class="project-subtitle">${escape(project.subtitle)}</p>
      </section>
    </div>
    <section class="coffee-information" id="project-information" aria-labelledby="coffee-information-title"><div class="coffee-information-inner">
      <div class="coffee-information-heading"><span lang="en">ABOUT THE PROJECT</span><div class="coffee-title-stack"><h2 id="coffee-information-title">项目资料</h2><small lang="en">Project Information</small></div></div>
      ${cards.map((card,index)=>`<article class="coffee-information-row"><div class="coffee-information-label"><span>${String(index+1).padStart(2,'0')} / 04</span><h3>${card.title}</h3><small lang="en">${card.english}</small></div><p>${card.body}</p></article>`).join('')}
    </div></section>
    ${project.sections.map(gallery).join('')}
    <nav class="project-next" aria-label="项目导航"><a href="/work/ip-design/">← IP设计目录</a><a href="/#work-exhibition">继续逛灵感展场 ↗</a></nav>
  `);
})();
