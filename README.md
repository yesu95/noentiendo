# noentiendo

Tienda visual de camisetas y tazas con actitud. El proyecto es un sitio estático hecho con **HTML, CSS y JavaScript vanilla**, sin dependencias, sin gestor de paquetes y sin proceso de compilación.

> «No entiendes el diseño. Y no pasa nada.»

Repositorio: <https://github.com/yesu95/noentiendo>

---

## Contenido

- [Descripción](#descripción)
- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Secciones del sitio](#secciones-del-sitio)
- [Animaciones y movimiento](#animaciones-y-movimiento)
- [Componentes JavaScript](#componentes-javascript)
- [Notas sobre el carrito](#notas-sobre-el-carrito)
- [Flujo de Git](#flujo-de-git)
- [Licencia](#licencia)

---

## Descripción

`noentiendo` es una tienda demo de merchandising: camisetas, tazas y una identidad visual basada en collages, colores fuertes, tipografía expresiva y una estética deliberadamente caótica.

El objetivo del proyecto es presentar el catálogo y la marca mediante una experiencia visual completa, con navegación compartida, fichas de producto dinámicas y un carrito de demostración.

No hay backend, base de datos ni pasarela de pago. Todo el comportamiento se ejecuta en el navegador.

---

## Tecnologías

- **HTML5** semántico.
- **CSS** con custom properties definidas en `assets/css/tokens.css`.
- **JavaScript vanilla**, sin frameworks.
- **Google Fonts**: Bricolage Grotesque, DM Sans y Space Mono.
- Componentes reutilizables renderizados desde `modules/`.
- Servidor estático simple para desarrollo local.

---

## Estructura del proyecto

```text
noentiendo/
├── assets/
│   ├── css/
│   │   ├── animations.css   # Reveals, scroll inercial y movimiento
│   │   ├── main.css         # Layout, componentes y estilos generales
│   │   └── tokens.css       # Colores, tipografías, espaciado y variables
│   ├── img/
│   │   ├── camisetas/       # Imágenes de producto de camisetas
│   │   ├── otros/           # Collages, carteles y gráficos de marca
│   │   ├── tazas/           # Imágenes de producto de tazas
│   │   ├── egg.png          # Sticker usado en el footer
│   │   ├── favicon.png      # Favicon
│   │   └── logo.png         # Logotipo principal
│   ├── js/
│   │   ├── animations.js    # Scroll inercial y reveals al hacer scroll
│   │   └── main.js          # Drawers, carrito demo y control de cantidad
│   └── videos/              # Recursos de vídeo reservados
├── modules/
│   ├── cart-drawer.js       # Menú móvil y panel del carrito
│   ├── footer.js            # Footer compartido
│   ├── header.js            # Header compartido y enlace activo
│   ├── instagram.js         # Bloque de publicaciones de Instagram
│   ├── marquee.js           # Cinta informativa superior
│   └── product.js           # Datos y renderizado de la ficha de producto
├── pages/
│   ├── about.html           # Página About
│   ├── camisetas.html       # Listado de camisetas
│   ├── faq.html             # Preguntas frecuentes
│   ├── product.html         # Ficha dinámica de producto
│   └── tazas.html           # Listado de tazas
├── .gitignore
├── LICENSE                  # Apache License 2.0
├── README.md
└── index.html               # Home
```

### Archivos locales no versionados

La carpeta `_refs/` contiene capturas y materiales de referencia usados durante el diseño. Está excluida en `.gitignore` para mantener el repositorio centrado en el código y los recursos usados por la web.

---

## Instalación y ejecución

No hay que instalar dependencias ni ejecutar un build. El proyecto se sirve directamente como sitio estático.

### Opción 1: VS Code Live Server

1. Clona el repositorio:

   ```powershell
   git clone https://github.com/yesu95/noentiendo.git
   cd noentiendo
   ```

2. Abre la carpeta en Visual Studio Code.
3. Instala la extensión **Live Server** si no la tienes.
4. Clic derecho sobre `index.html` → **Open with Live Server**.

### Opción 2: Python

Desde la raíz del proyecto:

```powershell
python -m http.server 8000
```

Después abre:

```text
http://localhost:8000
```

### Opción 3: abrir el archivo directamente

Puedes abrir `index.html` en el navegador, pero se recomienda usar un servidor local para asegurar que las rutas relativas y los scripts se comporten igual que en un entorno real.

Para detener el servidor de Python, pulsa `Ctrl + C`.

---

## Secciones del sitio

| Página | Archivo | Contenido |
| --- | --- | --- |
| Home | `index.html` | Hero, catálogo destacado de camisetas, bloque `noentendismo`, catálogo destacado de tazas e Instagram |
| Camisetas | `pages/camisetas.html` | Catálogo completo de camisetas |
| Tazas | `pages/tazas.html` | Catálogo completo de tazas |
| Producto | `pages/product.html` | Ficha dinámica de producto según el parámetro `?p=` |
| About | `pages/about.html` | Presentación de la marca |
| FAQ | `pages/faq.html` | Preguntas frecuentes |

### Home

La portada se organiza en varias secciones:

1. **Marquee superior**: información de envíos.
2. **Header**: navegación principal, logo, menú móvil y carrito.
3. **Hero**: presentación de la marca y acceso a la tienda.
4. **Catálogo de camisetas**: seis productos destacados.
5. **Noentendismo**: collage visual y manifiesto de marca.
6. **Catálogo de tazas**: seis productos destacados.
7. **Instagram**: muestras visuales de publicaciones.
8. **Footer**: redes, contacto, volver arriba y copyright.
9. **Drawers**: menú móvil y carrito.

### Ficha de producto

`pages/product.html` reutiliza una única plantilla para todos los artículos. La información se obtiene del objeto `PRODUCTS` dentro de `modules/product.js` usando el slug de la URL.

Ejemplo:

```text
pages/product.html?p=camiseta-webo
pages/product.html?p=taza-poof
```

Si el slug no existe, se muestra `taza-poof` como producto por defecto.

---

## Animaciones y movimiento

Todo el movimiento se implementa con JavaScript y CSS nativos, sin librerías externas, en `assets/js/animations.js` y `assets/css/animations.css`.

- **Scroll inercial**: interpolación con `requestAnimationFrame` en escritorio. En dispositivos táctiles se mantiene el scroll nativo.
- **Reveals al hacer scroll**: `IntersectionObserver` sobre `[data-reveal]`, con variantes `fade`, `left`, `right`, `scale`, `clip` y `media`, y delays escalonados mediante `[data-stagger]`.
- **Texto partido**: los elementos `[data-split]` se dividen en palabras dentro de máscaras y se animan al entrar en pantalla.
- **Entrada del hero**: timeline de título, párrafos, CTA, imagen y sticker.
- **Imágenes y collage**: máscaras `clip-path` con fondo amarillo durante el reveal y escala suave en collage, Instagram, About y ficha de producto.
- **Hovers y marquee**: zoom de imágenes de producto, subrayado animado en header y footer, sticker del footer y cinta superior en movimiento continuo.
- **FAQ**: apertura y cierre del acordeón con transición de altura y rotación del icono.
- **Parallax**: el sticker del footer se desplaza ligeramente con el scroll.
- **Preloader**: intro completa en la primera visita y barrido rápido sin repetir el contador en navegaciones internas. El estado se guarda en `sessionStorage`. El cambio entre camisetas y tazas no muestra el preloader.
- **Accesibilidad**: con `prefers-reduced-motion: reduce` se desactivan scroll inercial, reveals, splits, parallax, marquee y preloader. Si JavaScript no está disponible, el contenido permanece visible.

La clase `js` se añade en el `<head>` antes de pintar para evitar parpadeos. Si `animations.js` no llegara a arrancar, un temporizador de seguridad añade `motion-fallback` y muestra todo el contenido.

---

## Componentes JavaScript

Los componentes se montan en elementos con `data-component="..."` y se cargan con `<script defer>` en el `<head>` del HTML.

| Archivo | Selector | Función |
| --- | --- | --- |
| `modules/marquee.js` | `[data-component="marquee"]` | Cinta de envíos en movimiento continuo |
| `modules/header.js` | `[data-component="header"]` | Header y estado activo de navegación |
| `modules/instagram.js` | `[data-component="instagram"]` | Bloque de Instagram |
| `modules/footer.js` | `[data-component="footer"]` | Footer compartido |
| `modules/cart-drawer.js` | `[data-component="cart-drawer"]` | Overlay, menú móvil y carrito |
| `modules/product.js` | `[data-product]` | Producto, imágenes, migas de vuelta y título |
| `assets/js/main.js` | Global | Apertura/cierre de drawers, tecla Escape, carrito demo y cantidad |
| `assets/js/animations.js` | Global | Scroll inercial, reveals, split de texto, parallax y preloader |

---

## Notas sobre el carrito

El carrito es una **demo visual**:

- No guarda productos en `localStorage`.
- No se conecta a ningún servidor.
- No procesa pagos.
- El botón **Tramitar pedido** no ejecuta checkout.
- El control **Ver carrito con producto / vacío** alterna entre los dos estados para mostrar la interfaz.

Los botones de cantidad también son demostrativos: actualizan el número visible, pero no calculan un total real.

---

## Flujo de Git

El proyecto usa mensajes de commit descriptivos. A partir de la subida inicial, se recomienda seguir Convencional Commits:

```text
feat: añadir filtro por categoría en el catálogo
fix: corregir apertura del menú móvil en Safari
docs: actualizar README con instrucciones de instalación
style: ajustar espaciado de las tarjetas de producto
refactor: simplificar renderizado del header
```

El primer commit del proyecto se denomina:

```text
Subida de proyecto inicial: tienda noentiendo
```

---

## Licencia

Este proyecto se distribuye bajo la licencia **Apache License 2.0**. Consulta el archivo [`LICENSE`](LICENSE) para más información.
