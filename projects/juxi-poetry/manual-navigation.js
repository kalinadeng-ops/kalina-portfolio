/* Per-section controls only; the shared exhibition engine owns slides and zoom. */
(() => {
  if (document.body.dataset.project !== 'juxi-poetry') return;
  const state = window.KalinaPoetryManual;
  if (!state?.prepared) throw new Error('Poetry exhibition sections were not prepared');
  const manual = state.manifest;
  const root = document.getElementById('project-root');
  const information = root.querySelector('#project-information');
  const compact = matchMedia(window.KalinaArtworkMotion.albumQuery);
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const storageKey = 'kalina:poetry:sections-v1:' + manual.sections.map(group => group.id + group.pageCount).join('|');
  let remembered = {};
  try { remembered = JSON.parse(sessionStorage.getItem(storageKey) || '{}'); } catch (_) {}
  const save = () => { try { sessionStorage.setItem(storageKey, JSON.stringify(remembered)); } catch (_) {} };
  const groups = manual.sections.map((group, index) => {
    const section = root.querySelector(`[data-manual-section="${group.id}"]`);
    const reader = document.querySelector(`dialog.art-reader[aria-labelledby="reader-title-${index + 1}"]`);
    if (!section?.querySelector('.curated-gallery') || !reader) throw new Error('Missing initialized exhibition: ' + group.id);
    reader.dataset.manualSection = group.id;
    reader.dataset.manualClosing = String(group.isClosing);
    section.querySelector('.curated-count').firstChild.data = `${group.pageCount} 页 `;
    reader.querySelector('.reader-heading').firstChild.data = group.title;
    const titles = group.pageNumbers.map(number => manual.pages[number - 1].title);
    const rails = ['depth', 'album'].map(kind => {
      const rail = section.querySelector(`.${kind}-thumbs`);
      const buttons = [...rail.querySelectorAll(`.${kind}-thumb`)];
      if (buttons.length !== group.pageCount) throw new Error('Local page count differs: ' + group.id);
      return {kind, rail, buttons};
    });
    const readerRail = reader.querySelector('.reader-thumbnails');
    const readerButtons = [...readerRail.querySelectorAll('.reader-thumb')];
    const local = {...group, section, reader, rails, activeIndex: 0};
    const topicButtons = [];
    if (group.topics?.length) {
      const topics = document.createElement('div');
      topics.className = 'manual-detail-topics';
      topics.setAttribute('role', 'group');
      topics.setAttribute('aria-label', group.title + '，选择内容');
      for (const topic of group.topics) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = topic.title;
        button.dataset.detailTopic = topic.id;
        button.addEventListener('click', () => local.synchronize(topic.startIndex));
        topics.append(button);
        topicButtons.push({button, ...topic});
      }
      section.querySelector('.coffee-design-heading').after(topics);
    }
    for (const buttons of [...rails.map(rail => rail.buttons), readerButtons]) {
      buttons.forEach((button, index) => {
        button.title = titles[index];
        button.dataset.manualPage = String(group.pageNumbers[index]);
        button.setAttribute('aria-label', `${group.title} · 第 ${index + 1} 页：${titles[index]}`);
      });
    }
    section.querySelectorAll('.depth-card, .album-art').forEach(button => {
      const index = Number(button.dataset.depthIndex ?? [...button.parentElement.children].filter(item => item.classList.contains('album-art')).indexOf(button));
      button.dataset.manualPage = String(group.pageNumbers[index]);
    });
    const synchronize = index => {
      if (!Number.isInteger(index) || index < 0 || index >= group.pageCount) return;
      local.activeIndex = index;
      section.dataset.manualIndex = String(index);
      section.dataset.manualPage = String(group.pageNumbers[index]);
      remembered[group.id] = index;
      save();
      for (const rail of rails) {
        if (rail.buttons[index].getAttribute('aria-pressed') !== 'true') rail.buttons[index].click();
      }
      for (const selector of ['.depth-hint', '.album-hint']) section.querySelector(selector).textContent = titles[index];
      const currentTopic = topicButtons.findLast(topic => topic.startIndex <= index);
      for (const topic of topicButtons) topic.button.setAttribute('aria-pressed', String(topic === currentTopic));
      if (reader.open) reader.querySelector('.reader-project').textContent = titles[index];
    };
    for (const rail of rails) {
      new MutationObserver(() => {
        const index = rail.buttons.findIndex(button => button.getAttribute('aria-pressed') === 'true');
        synchronize(index);
      }).observe(rail.rail, {subtree: true, attributes: true, attributeFilter: ['aria-pressed']});
    }
    new MutationObserver(() => {
      if (reader.open) {
        const index = Number(reader.dataset.activeIndex);
        if (Number.isInteger(index)) reader.querySelector('.reader-project').textContent = titles[index];
      }
    }).observe(reader, {attributes: true, attributeFilter: ['open', 'data-active-index']});
    reader.addEventListener('close', () => synchronize(Number(reader.dataset.activeIndex)));
    const rememberedIndex = remembered[group.id];
    synchronize(Number.isInteger(rememberedIndex) && rememberedIndex < group.pageCount ? rememberedIndex : 0);
    local.synchronize = synchronize;
    return local;
  });
  compact.addEventListener('change', () => groups.forEach(group => group.synchronize(group.activeIndex)));

  const archiveGroups = groups.filter(group => group.isArchive);
  let archive;
  if (archiveGroups.length) {
    archive = document.createElement('section');
    archive.id = 'manual-archives';
    archive.className = 'manual-archives';
    archive.setAttribute('aria-labelledby', 'manual-archives-title');
    const heading = document.createElement('div');
    heading.className = 'manual-archives-heading';
    const title = document.createElement('h2');
    title.id = 'manual-archives-title';
    title.textContent = '源图存档';
    const english = document.createElement('small');
    english.lang = 'en';
    english.textContent = 'Original artwork archive';
    heading.append(title, english);
    archive.append(heading);
    const note = document.createElement('p');
    note.className = 'manual-archive-note';
    note.textContent = '以下保留 33 张原始纸箱图，其中 29 张为 24 罐旧版本，4 张为 12 罐版本；本次主展示统一为 12 罐。';
    archive.append(note);
    information.before(archive);
    for (const group of archiveGroups) {
      const details = document.createElement('details');
      details.className = 'manual-archive-group';
      details.dataset.manualArchiveGroup = group.id;
      const summary = document.createElement('summary');
      summary.id = `manual-archive-summary-${group.id}`;
      const title = document.createElement('span');
      title.className = 'manual-archive-title';
      title.textContent = group.title;
      const count = document.createElement('span');
      count.className = 'manual-archive-count';
      count.textContent = `${group.pageCount} 页`;
      const affordance = document.createElement('span');
      affordance.className = 'manual-archive-action';
      affordance.textContent = '展开';
      summary.append(title, count, affordance);
      details.append(summary, group.section);
      archive.append(details);
      details.addEventListener('toggle', () => {
        affordance.textContent = details.open ? '收起' : '展开';
        if (details.open) requestAnimationFrame(() => {
          const rail = group.rails.find(item => item.kind === (compact.matches ? 'album' : 'depth'));
          rail.buttons[group.activeIndex].click();
        });
      });
    }
  }
  const closing = groups.find(group => group.isClosing);
  if (closing) {
    information.after(closing.section);
    closing.section.classList.add('manual-closing');
  }

  const navigation = document.createElement('nav');
  navigation.className = 'manual-section-nav';
  navigation.setAttribute('aria-label', '酿景成诗项目栏目');
  const destinations = groups.filter(group => !group.isArchive && !group.isClosing).map(group => ({title: group.label || group.title, target: group.section}));
  navigation.classList.add('chapter-options');
  navigation.setAttribute('data-reading-index','');
  for (const destination of destinations) {
    const link = document.createElement('a');
    link.href = '#' + destination.target.id;
    link.textContent = destination.title;
    navigation.append(link);
    destination.link = link;
  }
  groups[0].section.before(navigation);
  const revealTarget = (target, behavior = 'instant') => {
    const details = target.closest('details');
    if (details) details.open = true;
    requestAnimationFrame(() => target.scrollIntoView({block: 'start', behavior}));
  };
  navigation.addEventListener('click', event => {
    const link = event.target.closest('a');
    const destination = destinations.find(item => item.link === link);
    if (!destination) return;
    event.preventDefault();
    history.replaceState(history.state, '', link.hash);
    revealTarget(destination.target, reduced.matches ? 'instant' : 'smooth');
  });
  const updateCurrentLink = target => destinations.forEach(item => {
    if (item.target === target) item.link.setAttribute('aria-current', 'location');
    else item.link.removeAttribute('aria-current');
  });
  const observer = new IntersectionObserver(entries => {
    const candidate = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (candidate) updateCurrentLink(candidate.target);
  }, {rootMargin: '-96px 0px -65% 0px'});
  destinations.forEach(item => observer.observe(item.target));
  updateCurrentLink(destinations[0].target);
  const previousSections = new Map([["manual-flat",["overview",2]],["manual-native",["scenes",0]],["manual-carton",["scenes",8]]]);
  const hashTarget = () => {
    const old = previousSections.get(location.hash.slice(1));
    if (old) {
      const group = groups.find(group => group.id === old[0]);
      group.synchronize(old[1]);
      history.replaceState(history.state, "", "#" + group.section.id);
      revealTarget(group.section);
      return;
    }
    const target = document.getElementById(location.hash.slice(1));
    if (target && (target.matches('[data-manual-section], #manual-archives') || target.closest('[data-manual-section]'))) revealTarget(target);
  };
  addEventListener('hashchange', hashTarget);
  if (document.readyState === 'complete') hashTarget();
  else addEventListener('load', hashTarget, {once: true});
  state.ready = true;
  state.sectionCount = groups.length;
})();
