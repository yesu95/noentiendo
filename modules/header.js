/* ==================== HEADER ==================== */
/* Se renderiza por JS para compartir header en todas las páginas y marcar el link activo según la página */
(function () {
  var mount = document.querySelector('[data-component="header"]');
  if (!mount) return;

  var root = new URL('../', document.currentScript.src).href;
  var page = document.body.getAttribute('data-page') || '';
  var pages = 'pages/';

  var isHome = page === 'home';
  var isShop = page === 'camisetas' || page === 'tazas';
  var isAbout = page === 'about';
  var isFaq = page === 'faq';

  mount.innerHTML =
    '<header class="site-header">' +
      '<div class="header__inner">' +
        '<a class="brand" href="' + root + 'index.html" aria-label="Inicio noentiendo">' +
          '<img class="brand__logo" src="' + root + 'assets/img/logo.png" alt="noentiendo">' +
        '</a>' +
        '<div class="header__right">' +
          '<nav class="main-nav" aria-label="Navegación principal">' +
            '<ul class="main-nav__list">' +
              '<li><a class="main-nav__link' + (isHome ? ' is-active' : '') + '" href="' + root + 'index.html">Home</a></li>' +
              '<li><a class="main-nav__link' + (isShop ? ' is-active' : '') + '" href="' + root + pages + 'camisetas.html"' + (isShop ? ' data-no-preloader' : '') + '>Tienda</a></li>' +
              '<li><a class="main-nav__link' + (isAbout ? ' is-active' : '') + '" href="' + root + pages + 'about.html">About</a></li>' +
              '<li><a class="main-nav__link' + (isFaq ? ' is-active' : '') + '" href="' + root + pages + 'faq.html">FAQ</a></li>' +
            '</ul>' +
          '</nav>' +
          '<div class="header__actions">' +
            '<button class="icon-btn menu-toggle" type="button" aria-label="Abrir menú" data-drawer-open="nav">' +
              '<span class="menu-toggle__bar" aria-hidden="true"></span>' +
            '</button>' +
            '<button class="cart-btn" type="button" aria-label="Abrir carrito" data-drawer-open="cart">' +
              '<svg viewBox="0 0 24 24" aria-hidden="true">' +
                '<path d="M6 8V6a6 6 0 1 1 12 0v2"></path>' +
                '<path d="M3 8h18l-1 13H4L3 8Z"></path>' +
              '</svg>' +
              '<span class="cart-badge" data-cart-badge>1</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</header>';
})();
