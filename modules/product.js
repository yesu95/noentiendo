/* ==================== FICHA DE PRODUCTO ==================== */
/* Una sola página sirve para todos los productos leyendo el slug, evitando duplicar HTML por artículo */
(function () {
  var productRoot = document.querySelector('[data-product]');
  if (!productRoot) return;

  var root = new URL('../', document.currentScript.src).href;

  var PRODUCTS = {
    "camiseta-webo": {
      name: "Webo Frito",
      category: "Camiseta",
      price: "25.99 €",
      description: "Para cuando las palabras sobran. Algodón suave, mensaje directo y cero explicaciones.",
      image: "assets/img/camisetas/camiseta_7.png",
      back: "pages/camisetas.html"
    },
    "camiseta-insecurity": {
      name: "Insecurity",
      category: "Camiseta",
      price: "25.99 €",
      description: "La incomodidad también se puede llevar puesta. Corte cómodo para días incómodos.",
      image: "assets/img/camisetas/camiseta_8.png",
      back: "pages/camisetas.html"
    },
    "camiseta-poof": {
      name: "¡Poof!",
      category: "Camiseta",
      price: "25.99 €",
      description: "Aparece. Desaparece. Como tus ganas de entenderlo todo.",
      image: "assets/img/camisetas/camiseta_1.png",
      back: "pages/camisetas.html"
    },
    "camiseta-nao": {
      name: "Nao entiendo",
      category: "Camiseta",
      price: "25.99 €",
      description: "Un no rotundo, pero con estilo. Para límites claros y outfits mejores.",
      image: "assets/img/camisetas/camiseta_6.png",
      back: "pages/camisetas.html"
    },
    "camiseta-ni-borracho": {
      name: "Ni borracho",
      category: "Camiseta",
      price: "25.99 €",
      description: "Hay decisiones que ni con contexto se explican. Esta camiseta tampoco.",
      image: "assets/img/camisetas/camiseta_3.png",
      back: "pages/camisetas.html"
    },
    "camiseta-penguin": {
      name: "Confused Penguin",
      category: "Camiseta",
      price: "25.99 €",
      description: "Frío por fuera, caos por dentro. El uniforme oficial del día raro.",
      image: "assets/img/camisetas/camiseta_9.png",
      back: "pages/camisetas.html"
    },
    "camiseta-please-be-quiet": {
      name: "Please be quiet",
      category: "Camiseta",
      price: "25.99 €",
      description: "El nombre da igual. El mood es el que cuenta.",
      image: "assets/img/camisetas/camiseta_4.png",
      back: "pages/camisetas.html"
    },
    "camiseta-pink": {
      name: "Pink Dream",
      category: "Camiseta",
      price: "25.99 €",
      description: "Rosa, pero no inocente. Una dosis de actitud en formato básico.",
      image: "assets/img/camisetas/camiseta_5.png",
      back: "pages/camisetas.html"
    },
    "camiseta-otra-vez": {
      name: "Otra vez?",
      category: "Camiseta",
      price: "25.99 €",
      description: "Sí, otra vez. Porque la historia se repite y la camiseta también.",
      image: "assets/img/camisetas/camiseta_2.png",
      back: "pages/camisetas.html"
    },
    "taza-penguin": {
      name: "Ready for action",
      category: "Taza",
      price: "9.90 €",
      description: "Café caliente, mirada fría. El combo perfecto para mañanas imposibles.",
      image: "assets/img/tazas/taza_4.png",
      back: "pages/tazas.html"
    },
    "taza-fuego": {
      name: "Ando caliente",
      category: "Taza",
      price: "9.90 €",
      description: "Para beber algo mientras todo arde. Literal o emocionalmente.",
      image: "assets/img/tazas/taza_1.png",
      back: "pages/tazas.html"
    },
    "taza-gnome": {
      name: "Se cancelaron los planes",
      category: "Taza",
      price: "9.90 €",
      description: "Pequeña, rara y con energía de personaje secundario. Como todos.",
      image: "assets/img/tazas/taza_5.png",
      back: "pages/tazas.html"
    },
    "taza-poof": {
      name: "¡POOF!",
      category: "Taza",
      price: "9.90 €",
      description: "Desaparece el café. Aparecen las dudas. Magia cotidiana. Cerámica resistente para sobrevivir a mañanas que tampoco entiendes.",
      image: "assets/img/tazas/taza_6.png",
      back: "pages/tazas.html"
    },
    "taza-non-capisco": {
      name: "Non capisco",
      category: "Taza",
      price: "9.90 €",
      description: "Para los días en los que no entiendes ni el menú. O sea, casi todos.",
      image: "assets/img/tazas/taza_3.png",
      back: "pages/tazas.html"
    },
    "taza-shhh": {
      name: "SHHH",
      category: "Taza",
      price: "9.90 €",
      description: "Silencio. Primero el sorbo, luego ya si eso hablamos.",
      image: "assets/img/tazas/taza_2.png",
      back: "pages/tazas.html"
    }
  };

  var params = new URLSearchParams(window.location.search);
  var slug = params.get('p');
  var product = PRODUCTS[slug] || PRODUCTS['taza-poof'];

  var title = document.querySelector('[data-product-title]');
  var price = document.querySelector('[data-product-price]');
  var desc = document.querySelector('[data-product-desc]');
  var category = document.querySelector('[data-product-category]');
  var figure = document.querySelector('[data-product-image]');
  var thumbs = document.querySelector('[data-product-thumbs]');
  var back = document.querySelector('[data-product-back]');

  if (title) title.textContent = product.name;
  if (price) price.textContent = product.price;
  if (desc) desc.textContent = product.description;
  if (category) category.textContent = product.category;
  if (back) back.setAttribute('href', root + product.back);
  if (figure) {
    figure.src = root + product.image;
    figure.alt = product.name;
  }

  if (thumbs) {
    var images = [product.image, product.image, product.image];
    thumbs.innerHTML = '';
    images.forEach(function (src, index) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'product__thumb' + (index === 0 ? ' is-active' : '');
      btn.setAttribute('data-thumb-src', root + src);
      btn.setAttribute('data-reveal', 'fade');
      btn.setAttribute('aria-label', 'Ver imagen ' + (index + 1));

      var img = document.createElement('img');
      img.src = root + src;
      img.alt = product.name;
      btn.appendChild(img);
      thumbs.appendChild(btn);
    });

    thumbs.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-thumb-src]');
      if (!btn || !figure) return;
      figure.src = btn.getAttribute('data-thumb-src');
      var items = thumbs.querySelectorAll('.product__thumb');
      items.forEach(function (item) { item.classList.remove('is-active'); });
      btn.classList.add('is-active');
    });
  }

  document.title = product.name + ' | noentiendo';
})();
