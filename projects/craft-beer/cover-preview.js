/* Preview category cover follows the first page of this project's new handbook. */
(() => {
  for (const image of document.querySelectorAll('a[href*="/projects/craft-beer/"] .hall-project-image img')) {
    image.src = window.kalinaSiteURL('/previews/craft-beer-manual-v2/preview/01.webp');
    image.removeAttribute('srcset');
    image.alt = '巨喜 JU XI｜绵酿奇遇，五种风味与羊咪角色系列新封面';
    image.width = 1920;
    image.height = 1080;
  }
})();
