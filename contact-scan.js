(() => {
  const dialog = document.querySelector('#scan-dialog');
  const frame = dialog.querySelector('.scan-frame');
  for (const button of document.querySelectorAll('#contact .scan-open')) {
    button.addEventListener('click', () => {
      const name = button.dataset.name;
      dialog.querySelector('h2').textContent = name;
      dialog.querySelector('p').textContent = name === '微信'
        ? '用微信扫一扫，添加我为好友' : '用小红书扫一扫，查看我的主页';
      const code = button.querySelector('.scan-code').cloneNode(true);
      code.querySelector('img').loading = 'eager';
      frame.replaceChildren(code);
      dialog.showModal();
    });
  }
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
})();
