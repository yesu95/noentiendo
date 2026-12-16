/* ==================== DRAWERS ==================== */
/* Se usa delegación porque header/carrito se renderizan como componentes y así los clicks funcionan igual */
document.addEventListener('click', function (event) {
  var openTrigger = event.target.closest('[data-drawer-open]');
  var closeTrigger = event.target.closest('[data-drawer-close]');
  var overlay = event.target.closest('[data-overlay]');

  var getOverlay = function () { return document.querySelector('[data-overlay]'); };
  var getDrawers = function () { return Array.prototype.slice.call(document.querySelectorAll('[data-drawer]')); };

  var closeDrawers = function () {
    getDrawers().forEach(function (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    });
    var ov = getOverlay();
    if (ov) ov.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  var openDrawer = function (name) {
    closeDrawers();
    var drawer = document.querySelector('[data-drawer="' + name + '"]');
    var ov = getOverlay();
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (ov) ov.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  if (openTrigger) {
    var name = openTrigger.getAttribute('data-drawer-open');
    var drawer = document.querySelector('[data-drawer="' + name + '"]');
    if (drawer && drawer.classList.contains('is-open')) {
      closeDrawers();
    } else {
      openDrawer(name);
    }
    return;
  }

  if (closeTrigger || overlay) {
    closeDrawers();
    return;
  }

  /* ==================== CARRITO DEMO ==================== */
  /* El carrito es solo visual, así que el estado se alterna en cliente sin persistencia ni compra real */
  var cartToggle = event.target.closest('[data-cart-toggle]');
  if (cartToggle) {
    var cartEmpty = document.querySelector('[data-cart-empty]');
    var cartFull = document.querySelector('[data-cart-full]');
    var cartBadge = document.querySelector('[data-cart-badge]');
    var isFilled = cartFull && cartFull.classList.contains('is-active');

    if (cartEmpty && cartFull) {
      cartEmpty.classList.toggle('is-active', isFilled);
      cartFull.classList.toggle('is-active', !isFilled);
    }
    if (cartBadge) cartBadge.classList.toggle('is-visible', !isFilled);
    cartToggle.textContent = !isFilled ? 'Ver carrito vacío' : 'Ver carrito con producto';
    cartToggle.classList.toggle('is-active', !isFilled);
    return;
  }

  /* El botón de ficha abre el carrito en modo lleno para simular la acción sin checkout real */
  var addToCart = event.target.closest('[data-add-to-cart]');
  if (addToCart) {
    var emptyState = document.querySelector('[data-cart-empty]');
    var fullState = document.querySelector('[data-cart-full]');
    var badge = document.querySelector('[data-cart-badge]');
    var toggle = document.querySelector('[data-cart-toggle]');
    if (emptyState && fullState) {
      emptyState.classList.remove('is-active');
      fullState.classList.add('is-active');
    }
    if (badge) badge.classList.add('is-visible');
    if (toggle) {
      toggle.textContent = 'Ver carrito vacío';
      toggle.classList.add('is-active');
    }
    openDrawer('cart');
    return;
  }

  /* ==================== CANTIDAD DEMO ==================== */
  /* El contador solo da feedback visual porque no hay lógica de compra real */
  var qtyMinus = event.target.closest('[data-qty-minus]');
  var qtyPlus = event.target.closest('[data-qty-plus]');
  if (qtyMinus || qtyPlus) {
    var root = event.target.closest('[data-qty]');
    if (!root) return;
    var valueEl = root.querySelector('[data-qty-value]');
    var value = parseInt(valueEl.textContent, 10) || 1;
    if (qtyMinus && value > 1) value -= 1;
    if (qtyPlus) value += 1;
    valueEl.textContent = String(value);
  }
});

/* Se cierra con Escape para mantener un comportamiento básico y accesible en los drawers */
document.addEventListener('keydown', function (event) {
  if (event.key !== 'Escape') return;
  var drawers = document.querySelectorAll('[data-drawer]');
  drawers.forEach(function (drawer) {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
  });
  var overlay = document.querySelector('[data-overlay]');
  if (overlay) overlay.classList.remove('is-open');
  document.body.style.overflow = '';
});
