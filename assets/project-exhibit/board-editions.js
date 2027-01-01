// Apply the revised artwork after the gallery has validated its original reading order.
(() => {
  const element = document.getElementById('project-boards');
  if (!element) return;
  const { project, counts, pages } = JSON.parse(element.textContent);
  if (project !== document.body.dataset.project) return;

  window.kalinaApplyBoards = galleries => {
    if (counts.length !== galleries.length ||
        counts.some((count, i) => galleries[i].length !== count)) {
      console.warn('The exhibition order has changed. Keeping the original artwork.', project);
      return;
    }
    const items = galleries.flat();
    const manual = (window.KalinaCraftManual || window.KalinaCoffeeManual ||
      window.KalinaFujiaManual || window.KalinaPoetryManual)?.manifest;

    for (const { number, label, width, height } of pages) {
      const index = number - 1;
      const item = items[index];
      // The three custom covers already have their own preview, thumbnail and zoom image.
      if (number !== 1 || !document.body.dataset.coverBase) {
        const base = '/assets/project-boards/' + project + '/';
        const name = String(number).padStart(2, '0') + '.webp';
        item.src = item.fullSrc = window.kalinaSiteURL(base + name);
        item.thumbSrc = window.kalinaSiteURL(base + 'thumb/' + name);
      }
      Object.assign(item, { width, height, label, alt: label });
      if (manual?.pages[index]) {
        Object.assign(manual.pages[index], {
          title: label, caption: label, alt: label,
          src: item.fullSrc, preview: item.src, thumb: item.thumbSrc, width, height
        });
      }
    }
  };
})();

