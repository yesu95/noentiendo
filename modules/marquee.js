/* ==================== MARQUEE ==================== */
/* Se renderiza por JS para reutilizar el mismo bloque en todas las páginas sin duplicar HTML */
(function () {
  var mount = document.querySelector('[data-component="marquee"]');
  if (!mount) return;

  /* Se repite el bloque varias veces para que el desplazamiento sea continuo en pantallas anchas */
  var group = '<span>noentiendo</span><span>|</span><span>Envío 1,95€ +25€ · Gratis +40€</span>';
  var copies = '';
  for (var i = 0; i < 8; i += 1) copies += group;

  mount.innerHTML =
    '<div class="marquee" aria-label="Información de envío">' +
      '<div class="marquee__track">' + copies + '</div>' +
    '</div>';
})();
