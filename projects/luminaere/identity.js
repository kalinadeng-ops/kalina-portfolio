/* LUMINAERE. Keep the original assets intact, including the user's order for the logo and story. */
(() => {
  const root = document.getElementById('project-root');
  const template = root?.querySelector('.coffee-design-gallery');
  if (document.body.dataset.project !== 'luminaere' || !template) return;
  const original = new Map([...template.querySelectorAll('.coffee-slide img')].map(image =>
    [Number(image.src.split('/').pop().split('.')[0]), image.src]));
  if (original.size !== 13) return;

  const chapters = [
    ['brand', '品牌与标志', 'Brand Identity', [
      ['cover', '雾光星眸 · 品牌主视觉'],
      [1, '星辰系列 · 礼盒主视觉', 6667, 3750],
      [2, '标志标准制图', 1672, 941],
      [12, '品牌故事', 4000, 2250],
      [13, '设计理念', 4000, 2250]
    ]],
    ['system', '视觉识别系统', 'Visual System', [
      ['position', '品牌定位 · 用光的名字，记住一种眼神'],
      ['letters', '字标细节 · 两处弧形收笔'],
      ['palette', '品牌色彩 · 深蓝与粉紫'],
      ['type', '文字层级 · 品牌、系列与规格'],
      ['graphic', '辅助图形 · 光晕、轨迹与星芒'],
      ['family', '系列识别 · 四种光的形态']
    ]],
    ['packaging', '系列包装', 'Packaging Collection', [
      [5, '星辰系列 · 四款单盒与镜片包装'],
      [7, '单盒组合'],
      [3, '星云系列 · 单盒正面'],
      [4, '礼盒内装'],
      [6, '手提袋与礼盒'],
      [11, '系列组合'],
      [9, '全系列 · 礼赠组合', 2000, 2642],
      [8, '礼盒外观', 2000, 2642],
      [10, '开盒俯视 · 四款内盒与镜片包装', 2000, 2642]
    ]],
    ['applications', '品牌应用延展', 'Brand Applications', [
      ['campaign', '品牌广告 · 眼中之光，恰如银河'],
      ['social', '社交媒体 · 系列传播'],
      ['swatches', '零售物料 · 系列选色卡'],
      ['retail', '零售空间 · 专柜陈列概念'],
      ['ending', '雾光星眸 · 眼中之光，恰如银河']
    ]]
  ];

  const nav = document.createElement('nav');
  nav.className = 'lum-chapters';
  nav.setAttribute('aria-label', '品牌手册目录');
  // Only the layout is reused. The new chapters supply their own images.
  template.querySelector('.coffee-carousel-track').replaceChildren();
  const fragment = document.createDocumentFragment();
  const asset = file => window.kalinaSiteURL('/projects/luminaere/identity/' + file + '.webp');
  const pad = n => String(n).padStart(2,'0');
  for (const [index, [key, title, english, entries]] of chapters.entries()) {
    const section = template.cloneNode(true);
    section.id = 'lum-' + key;
    section.dataset.identity = key;
    const sectionLabel = section.id + '-title';
    section.setAttribute('aria-labelledby', sectionLabel);
    const link = document.createElement('a');
    link.href = '#' + section.id;
    const number = document.createElement('span');
    number.textContent = pad(index + 1);
    link.append(number, title);
    nav.append(link);

    const heading = section.querySelector('.coffee-design-heading');
    Object.assign(heading.querySelector('h2'), {id: sectionLabel, textContent: title});
    heading.querySelector('small').textContent = english;
    heading.querySelector(':scope > span').textContent = 'CHAPTER ' + pad(index+1) + ' / 04';
    heading.querySelector(':scope > p').textContent = '';
    const carousel = section.querySelector('.coffee-carousel');
    carousel.dataset.sourceOrder = '';
    carousel.dataset.countUnit = '页';
    carousel.setAttribute('aria-label', title);
    const track = carousel.querySelector('.coffee-carousel-track');
    track.replaceChildren();
    for (const [n, [id, label, w, h]] of entries.entries()) {
      const supplied = typeof id === 'number';
      const figure = document.createElement('figure');
      figure.className = 'coffee-slide';
      figure.setAttribute('aria-hidden', String(n !== 0));
      const a = document.createElement('a');
      a.href = supplied ? original.get(id) : asset(id+'-hd');
      a.tabIndex = n === 0 ? 0 : -1;
      a.setAttribute('aria-label', '查看' + label);
      const image = new Image(w || (supplied ? 2000 : 3840), h || (supplied ? 1321 : 2160));
      image.alt = 'LUMINAERE 雾光星眸 · ' + label;
      image.dataset.label = label;
      image.loading = index === 0 && n === 0 ? 'eager' : 'lazy';
      image.decoding = 'async';
      image.dataset.thumbSrc = asset((supplied ? 'original-' + id : id) + '-sm');
      image.src = supplied ? original.get(id) : asset(id);
      a.append(image);
      figure.append(a);
      track.append(figure);
    }
    section.querySelector('.coffee-carousel-count').textContent = '01 / ' + pad(entries.length);
    fragment.append(section);
  }

  const overview = root.querySelector('.packaging-overview');
  overview.after(nav);
  template.replaceWith(fragment);
  document.addEventListener('DOMContentLoaded', () => {
    const sections = [...root.querySelectorAll('[data-identity]')];
    if (!sections.every(section => section.querySelector('.curated-gallery'))) return;
    const links = [...nav.querySelectorAll('a')];
    const compact = matchMedia(window.KalinaArtworkMotion.albumQuery);
    const refresh = () => {
      for (const [i, section] of sections.entries()) {
        const [,,english, entries] = chapters[i];
        const mode = compact.matches ? 'album' : 'depth';
        const active = section.querySelector('.'+mode+'-thumb[aria-pressed="true"]');
        const rail = section.querySelector('.'+mode+'-thumbs');
        if (active && rail) {
          const n = [...rail.querySelectorAll('.'+mode+'-thumb')].indexOf(active);
          const hint = section.querySelector('.'+mode+'-hint');
          if (hint && n >= 0) hint.textContent = entries[n][1] + (compact.matches ? ' · 轻点细看' : ' · 点击细看');
        }
        const reader = document.querySelector('#reader-title-' + (i+1));
        if (reader && !reader.dataset.chapter) {
          reader.dataset.chapter = section.id;
          reader.firstChild.textContent = chapters[i][1];
          reader.querySelector('small').textContent = english.toUpperCase();
        }
      }
    };
    const observer = new MutationObserver(refresh);
    sections.forEach(section => {
      for (const rail of section.querySelectorAll('.depth-thumbs,.album-thumbs')) {
        observer.observe(rail, {subtree:true,attributes:true,attributeFilter:['aria-pressed']});
      }
    });
    compact.addEventListener('change',refresh);
    refresh();
    const syncNav = () => {
      links.forEach(link => {
        if (link.hash === location.hash) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    };
    addEventListener('hashchange',syncNav);
    syncNav();
    const destination = sections.find(s => '#'+s.id === location.hash);
    if (destination) requestAnimationFrame(() => destination.scrollIntoView({behavior:'instant',block:'start'}));
  }, {once:true});
})();
