(() => {
  const root = document.getElementById('project-root');
  const template = root?.querySelector('.coffee-design-gallery');

  const data=document.querySelector('#brand-manual-data');
  if(!template||!data)return;
  const {chapters,copy}=JSON.parse(data.textContent);
  const set=(selector,value)=>{const el=root.querySelector(selector);if(el)el.textContent=value};
  const brand=root.querySelector('h1').textContent;
  set('.packaging-project-name',copy[0]);
  document.title=brand+'｜'+copy[0]+'｜KALINA 作品集';
  set('.packaging-task dd',copy[1]);
  set('.packaging-style dd',copy[2]);
  const cards=root.querySelectorAll('article.coffee-information-row');
  for (const [i,idx] of [[0,3],[2,5]]){
    if(!cards[i])continue;
    cards[i].querySelector('h3').textContent=copy[idx];
    cards[i].querySelector('small').textContent=copy[idx+1];
  }
  const headings={'prismora':['系列字标','Wordmark'],'probiotic-lozenges':['双眼表情','Eyes'],'voyager-coffee':['黑白字标','Wordmark'],'tongxin-dream':['识别系统','Identity'],'miaoxing-tea':['伙伴表情','Illustration']};
  const pair=headings[document.body.dataset.project];
  if(cards[1]&&pair){cards[1].querySelector('h3').textContent=pair[0];cards[1].querySelector('small').textContent=pair[1]}
  if(cards[2])cards[2].querySelector('p').textContent=copy[7];
  document.body.setAttribute('data-book','');
  const nav = document.createElement('nav');
  nav.className = 'book-chapters';
  nav.setAttribute('aria-label', '品牌手册目录');
  // Only the layout is reused. The new chapters supply their own images.
  template.querySelector('.coffee-carousel-track').replaceChildren();
  const fragment = document.createDocumentFragment();

  const pad = n => String(n).padStart(2,'0');
  for (const [index, [key, title, english, entries]] of chapters.entries()) {
    const section = template.cloneNode(true);
    section.id = 'book-' + key;
    section.dataset.identity = key;
    if(entries.every(e=>e[2]/e[3]>=1.45)) section.dataset.wide='';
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
    heading.querySelector(':scope > span').textContent = 'CHAPTER ' + pad(index+1) + ' / ' + pad(chapters.length);
    heading.querySelector(':scope > p').textContent = '';
    const carousel = section.querySelector('.coffee-carousel');
    carousel.dataset.sourceOrder = '';
    carousel.dataset.countUnit = '页';
    carousel.setAttribute('aria-label', title);
    const track = carousel.querySelector('.coffee-carousel-track');
    track.replaceChildren();
    for (const [n, [id, label, w, h, preview, full, thumb]] of entries.entries()) {

      const figure = document.createElement('figure');
      figure.className = 'coffee-slide';
      figure.setAttribute('aria-hidden', String(n !== 0));
      const a = document.createElement('a');
      a.href = window.kalinaSiteURL(full);
      a.tabIndex = n === 0 ? 0 : -1;
      a.setAttribute('aria-label', '查看' + label);
      const image = new Image(w,h);
      image.alt = brand + ' · ' + label;
      image.dataset.label = label;
      image.loading = index === 0 && n === 0 ? 'eager' : 'lazy';
      image.decoding = 'async';
      image.dataset.thumbSrc = window.kalinaSiteURL(thumb);
      image.src = window.kalinaSiteURL(preview);
      a.append(image);
      figure.append(a);
      track.append(figure);
    }
    section.querySelector('.coffee-carousel-count').textContent = '01 / ' + pad(entries.length);
    fragment.append(section);
  }

  const overview = root.querySelector('.packaging-overview');
  overview.after(nav);
  nav.style.setProperty('--chapters',chapters.length);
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
