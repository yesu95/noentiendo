/* ==================== FOOTER ==================== */
/* Se renderiza por JS para mantener un único footer y calcular rutas válidas desde index y desde /pages */
(function () {
  var mount = document.querySelector('[data-component="footer"]');
  if (!mount) return;

  var root = new URL('../', document.currentScript.src).href;
  var pages = 'pages/';

  mount.innerHTML =
    '<footer class="site-footer">' +
      '<div class="footer__inner">' +
        '<div class="footer__left">' +
          '<p class="footer__brand-name" data-reveal>no<br>entiendo</p>' +
          '<nav class="footer__social-links" aria-label="Redes sociales" data-stagger>' +
            '<a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" data-reveal="fade">instagram</a>' +
            '<a href="https://www.pinterest.com" target="_blank" rel="noopener noreferrer" data-reveal="fade">pinterest</a>' +
            '<a href="' + root + pages + 'faq.html" data-reveal="fade">faq</a>' +
          '</nav>' +
        '</div>' +
        '<div class="footer__right">' +
          '<div class="footer__contact" data-reveal="fade">' +
            '<p class="footer__contact-label">contact</p>' +
            '<a class="footer__email" href="mailto:info@noentiendo.es">info@noentiendo.es</a>' +
          '</div>' +
          '<div class="footer__right-bottom" data-reveal="fade">' +
            '<a class="footer__sticker" href="#top" aria-label="Volver arriba" data-parallax="0.06">' +
              '<span class="footer__sticker-text">Llévame<br>arriba</span>' +
              '<img src="' + root + 'assets/img/egg.png" alt="" aria-hidden="true">' +
            '</a>' +
            '<p class="footer__copy">© 2026. All rights reserved.</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</footer>';
})();
