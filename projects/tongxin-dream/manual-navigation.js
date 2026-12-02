/* Page-only labels: preserve shared exhibition behaviour. */
(() => {
  if (document.body.dataset.project !== 'tongxin-dream') return;
  const titles = ["璀璨童心，筑梦未来。","让孩子愿意参与，让家长轻松陪伴","把想象变成可参与的体验","把“筑梦”画成一座会微笑的城堡","标志标准制图","用同一个标志，适应不同的版面","为标志留出呼吸的空间","四色共同组成童趣的语气","字标负责个性，信息负责清晰","主题海报：让快乐先被看见","把品牌带进每一次记录","让一次相遇，留下可以收藏的记忆","用一封信，延续共同创作的故事","把童趣穿在身上，带在路上","从活动现场，走进日常陪伴","将品牌识别延伸到建筑界面","远处看见主题，近处读懂品牌","让城堡成为可以一起完成的作品","让产品、空间与品牌讲同一个故事","统一的，是每一次相遇的感受"];
  const groups = [
    ['.depth-thumbs', '.depth-thumb', '.depth-hint'],
    ['.album-thumbs', '.album-thumb', '.album-hint'],
    ['.reader-thumbnails', '.reader-thumb', null]
  ];
  for (const [railSelector, buttonSelector, hintSelector] of groups) {
    const rail = document.querySelector(railSelector);
    if (!rail) continue;
    const buttons = [...rail.querySelectorAll(buttonSelector)];
    buttons.forEach((button, index) => {
      button.title = titles[index];
      button.setAttribute('aria-label', `第 ${index + 1} 页：${titles[index]}`);
    });
    const update = () => {
      const index = buttons.findIndex(button => button.getAttribute('aria-pressed') === 'true');
      if (index < 0) return;
      if (hintSelector) document.querySelector(hintSelector).textContent = titles[index];
      else document.querySelector('dialog.art-reader .reader-project').textContent = titles[index];
    };
    new MutationObserver(update).observe(rail, {subtree:true, attributes:true, attributeFilter:['aria-pressed']});
    update();
  }
})();
