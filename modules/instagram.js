/* ==================== INSTAGRAM ==================== */
/* Se renderiza por JS porque esta sección se repite y así se mantiene en un solo sitio */
(function () {
  var mount = document.querySelector('[data-component="instagram"]');
  if (!mount) return;

  var root = new URL('../', document.currentScript.src).href;

  mount.innerHTML =
    '<section class="instagram" aria-labelledby="instagram-title">' +
      '<div class="instagram__inner">' +
        '<h2 class="instagram__title" id="instagram-title" data-split>instagram</h2>' +
        '<div class="instagram__grid" data-stagger>' +
          '<a class="instagram__item" href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Abrir Instagram" data-reveal="media">' +
            '<img src="' + root + 'assets/img/otros/image_21.png" alt="Publicación de Instagram noentiendo">' +
          '</a>' +
          '<a class="instagram__item" href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Abrir Instagram" data-reveal="media">' +
            '<img src="' + root + 'assets/img/otros/image_19.png" alt="Publicación de Instagram noentiendo">' +
          '</a>' +
          '<a class="instagram__item" href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Abrir Instagram" data-reveal="media">' +
            '<img src="' + root + 'assets/img/otros/image_24.png" alt="Publicación de Instagram noentiendo">' +
          '</a>' +
        '</div>' +
      '</div>' +
    '</section>';
})();
