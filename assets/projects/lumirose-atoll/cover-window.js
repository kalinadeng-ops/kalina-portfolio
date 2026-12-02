/* Show only the upper 1400 x 900 region of the original cover artwork. */
(() => {
  const frame = document.querySelector('a[href*="/projects/lumirose-atoll/"] .hall-project-image');
  const image = frame?.querySelector('img');
  if (!image || frame.querySelector('.lumirose-cover-window')) return;
  const crop = document.createElement('span');
  crop.className = 'lumirose-cover-window';
  crop.style.cssText = 'display:block;position:relative;overflow:hidden;flex:none;';
  frame.append(crop);
  crop.append(image);
  image.alt = 'LUMIROSE ATOLL 肤屿玫瑰品牌包装设计，粉色渐变、玫瑰与品牌标语';
  image.style.cssText = 'display:block;width:100%;height:auto;max-width:none;max-height:none;object-fit:fill;';
  const fit = () => {
    const width = Math.min(frame.clientWidth, frame.clientHeight * 1400 / 900);
    crop.style.width = width + 'px';
    crop.style.height = width * 900 / 1400 + 'px';
  };
  fit();
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(frame);
  else window.addEventListener('resize', fit, {passive:true});
})();
