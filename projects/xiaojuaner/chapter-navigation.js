(() => {
  const project = window.KalinaXiaojuaner;
  if (!project?.sections) return;
  const navigation = document.createElement('nav');
  navigation.className = 'book-chapters';
  navigation.setAttribute('aria-label','小卷耳项目栏目');
  const destinations = [];
  project.sections.forEach((section,sectionIndex)=>{
    const gallery = document.getElementById(`book-${section.id}`);
    const reader = document.querySelector(`dialog[aria-labelledby="reader-title-${sectionIndex+1}"]`);
    if (!gallery || !reader) return;
    const pages = project.pages.slice(section.start-1,section.end);
    const link = document.createElement('a');
    link.href = '#'+gallery.id;
    const text = document.createElement('span');
    text.textContent = section.title;
    const range = document.createElement('small');
    const first = String(section.start).padStart(2,'0');
    range.textContent = section.start === section.end ? first : first + '—' + String(section.end).padStart(2,'0');
    link.append(text,range);
    if (!section.closing) {
      navigation.append(link);
      destinations.push({link,gallery});
    }
    reader.querySelector('.reader-heading').firstChild.textContent = section.title;
    const rails = ['depth','album'].map(kind=>({element:gallery.querySelector(`.${kind}-thumbs`),buttons:[...gallery.querySelectorAll(`.${kind}-thumb`)]}));
    const readerButtons = [...reader.querySelectorAll('.reader-thumb')];
    for (const buttons of [...rails.map(rail=>rail.buttons),readerButtons]) buttons.forEach((button,index)=>{
      button.title = pages[index].label;
      button.setAttribute('aria-label',`${section.title} · 原册第${pages[index].number}页：${pages[index].label}`);
    });
    let active = -1;
    function synchronize(index) {
      if (!Number.isInteger(index) || index<0 || index>=pages.length || active===index) return;
      active = index;
      for (const rail of rails) if (rail.buttons[index].getAttribute('aria-pressed')!=='true') rail.buttons[index].click();
      gallery.dataset.bookPage = String(pages[index].number);
    }
    for (const rail of rails) new MutationObserver(()=>{
      synchronize(rail.buttons.findIndex(button=>button.getAttribute('aria-pressed')==='true'));
    }).observe(rail.element,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
    new MutationObserver(()=>{
      if (reader.open) reader.querySelector('.reader-project').textContent = pages[Number(reader.dataset.activeIndex)]?.label || project.title;
    }).observe(reader,{attributes:true,attributeFilter:['data-active-index','open']});
    reader.addEventListener('close',()=>synchronize(Number(reader.dataset.activeIndex)));
    synchronize(0);
  });
  const first = document.getElementById(`book-${project.sections[0].id}`);
  first?.before(navigation);
  const closing = document.querySelector('.book-closing');
  const information = document.getElementById('project-information');
  if (closing && information) information.after(closing);
  const observer = new IntersectionObserver(entries=>{
    const visible = entries.filter(entry=>entry.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)[0];
    if (!visible) return;
    for (const item of destinations) {
      if (item.gallery===visible.target) item.link.setAttribute('aria-current','location');
      else item.link.removeAttribute('aria-current');
    }
  },{rootMargin:'-96px 0px -60% 0px'});
  destinations.forEach(item=>observer.observe(item.gallery));
})();
