/* ==================== CART & MOBILE NAV DRAWERS ==================== */
/* Se renderiza por JS para reutilizar los paneles en todas las páginas y mantener rutas correctas */
(function () {
  var mount = document.querySelector('[data-component="cart-drawer"]');
  if (!mount) return;

  var root = new URL('../', document.currentScript.src).href;
  var pages = 'pages/';

  mount.innerHTML =
    '<div class="overlay" data-overlay></div>' +
    '<aside class="drawer" data-drawer="nav" aria-label="Menú" aria-hidden="true">' +
      '<div class="drawer__head">' +
        '<p class="drawer__title">Menú</p>' +
        '<button class="drawer__close" type="button" aria-label="Cerrar menú" data-drawer-close>&times;</button>' +
      '</div>' +
      '<div class="drawer__body">' +
        '<nav class="mobile-nav" aria-label="Navegación móvil">' +
          '<ul class="mobile-nav__list">' +
            '<li><a href="' + root + 'index.html">Home</a></li>' +
            '<li class="mobile-nav__group">Tienda</li>' +
            '<li><a href="' + root + pages + 'camisetas.html">Camisetas</a></li>' +
            '<li><a href="' + root + pages + 'tazas.html">Tazas</a></li>' +
            '<li><a href="' + root + pages + 'about.html">About</a></li>' +
            '<li><a href="' + root + pages + 'faq.html">FAQ</a></li>' +
          '</ul>' +
        '</nav>' +
      '</div>' +
    '</aside>' +
    '<aside class="drawer" data-drawer="cart" aria-label="Carrito" aria-hidden="true">' +
      '<div class="drawer__head">' +
        '<p class="drawer__title">Carrito</p>' +
        '<button class="drawer__close" type="button" aria-label="Cerrar carrito" data-drawer-close>&times;</button>' +
      '</div>' +
      '<div class="drawer__body">' +
        '<div class="cart-state is-active" data-cart-empty>' +
          '<div class="cart-empty">' +
            '<p class="cart-empty__title">Tu carrito está vacío</p>' +
            '<p class="cart-empty__text">Como tu cabeza un lunes. Pero con solución.</p>' +
          '</div>' +
        '</div>' +
        '<div class="cart-state" data-cart-full>' +
          '<div class="cart-item">' +
            '<div class="cart-item__media">' +
              '<img src="' + root + 'assets/img/tazas/taza_6.png" alt="Taza ¡Poof!">' +
            '</div>' +
            '<div class="cart-item__info">' +
              '<p class="cart-item__name">Taza ¡Poof!</p>' +
              '<p class="cart-item__meta">Cerámica 350ml</p>' +
              '<p class="cart-item__price">9.90 €</p>' +
              '<div class="cart-item__qty" aria-label="Cantidad">' +
                '<button type="button" aria-label="Menos">−</button>' +
                '<span>1</span>' +
                '<button type="button" aria-label="Más">+</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="drawer__footer">' +
        '<div class="cart-total">' +
          '<span>Total</span>' +
          '<strong>9.90 €</strong>' +
        '</div>' +
        '<button class="btn btn--primary btn--full" type="button">Tramitar pedido</button>' +
        '<div class="cart-demo">' +
          '<span class="cart-demo__label">Demo</span>' +
          '<button class="cart-demo__btn" type="button" data-cart-toggle>Ver carrito con producto</button>' +
        '</div>' +
      '</div>' +
    '</aside>';
})();
