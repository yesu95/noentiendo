/* ==================== MARQUEE ==================== */
/* Se renderiza por JS para reutilizar el mismo bloque en todas las páginas sin duplicar HTML */
(function () {
  var mount = document.querySelector('[data-component="marquee"]');
  if (!mount) return;

  mount.innerHTML =
    '<div class="marquee" aria-label="Información de envío">' +
      '<div class="marquee__track">' +
        '<span>noentiendo</span><span>|</span><span>Envío 1,95€ +25€ · Gratis +40€</span>' +
        '<span>noentiendo</span><span>|</span><span>Envío 1,95€ +25€ · Gratis +40€</span>' +
        '<span>noentiendo</span><span>|</span><span>Envío 1,95€ +25€ · Gratis +40€</span>' +
      '</div>' +
    '</div>';
})();
