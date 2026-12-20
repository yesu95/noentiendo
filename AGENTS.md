# AGENTS — Cómo trabajamos el proyecto con IA

Contexto y reglas para los asistentes de IA que trabajen en esta web. La idea es que cualquier herramienta genere código coherente con el proyecto y que todo se pueda revisar antes de darlo por bueno.

· BIG PICKLE: Para expresar el plan y ejecutar pequeñas cambios de código.

· DeepSeek: Encargado visual de revisar imágenes y el diseño de la web, crea código y es el visor de la web. 

## Proyecto

Tienda estática de camisetas y tazas (`noentiendo`), basada en el diseño de la PEC 3.

Páginas: `index.html` y, dentro de `pages/`, `camisetas.html`, `tazas.html`, `product.html`, `about.html` y `faq.html`. No hay backend: el carrito es una demo visual.

## Stack y restricciones

- Solo frontend: HTML5, CSS3 y JavaScript nativo (vanilla).
- Prohibido: backend, CMS, frameworks (React, Vue...) y librerías externas (jQuery, Bootstrap...).
- HTML de páginas en la raíz y en `pages/`; componentes compartidos (header, footer, marquee, cart-drawer...) en `modules/`, montados con `data-component`.
- Estilos en `assets/css/` (`tokens.css`, `main.css`, `animations.css`) usando las variables de `tokens.css`. Nada de estilos en línea.
- JavaScript en archivos externos cargados con `defer`; nada de JS en atributos `onclick`.
- Recursos en `assets/img/`. Nombres de archivos y carpetas en minúsculas, sin acentos ni espacios.

## Roles con los que se ha trabajado

| Rol | Responsabilidad | Dónde |
| --- | --- | --- |
| Maquetación y estructura | Páginas, navegación, header/footer/marquee y marcado semántico. | `index.html`, `pages/`, `modules/` |
| Estilos y diseño | Identidad visual, tokens, layout responsive y coherencia entre páginas. | `assets/css/` |
| Interacción | Menú móvil, carrito, cantidades, FAQ y ficha dinámica (`?p=`). | `assets/js/main.js`, `modules/*.js` |
| Animación / motion | Entrada del hero, reveals al hacer scroll, preloader, transiciones y hovers. | `assets/js/animations.js`, `assets/css/animations.css` |
| Revisión y documentación | Correcciones, organización y redacción de `README.md`, `PLAN.md`, `SKILLS.md` y `GIT.md`. | raíz |

El trabajo se fue alternando entre dos asistentes: uno para planificar el proyecto y otro para revisar el diseño visualmente, aplicarlo y optimizar recursos.

## Reglas para la IA


- HTML, CSS y JS NATIVO, sin librerías.
- CSS en BEM.
- Propón cambios pequeños y explica el "por qué" de cada parte del código no el "qué".
- Cada cambio viene acompañado de commit en fragmentos pequeños, crear varios commits si es necesario.
