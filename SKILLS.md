# SKILLS — Ajustes y criterios aplicados

Definición de los ajustes/skills (reglas de trabajo) aplicados durante el desarrollo del proyecto.

## 1. Stack y alcance
- Sitio estático: **HTML + CSS + JavaScript vanilla**.
- Sin frameworks, sin bundlers, sin dependencias de runtime.
- Sin backend, sin persistencia real de carrito, sin pasarela de pago.

## 2. Estructura del proyecto
- HTML de páginas en raíz (`index.html`) y `pages/`.
- Estilos en `assets/css/` separados por responsabilidad (`tokens.css`, `main.css`, `animations.css`).
- Lógica JS en `assets/js/` y componentes reutilizables en `modules/`.
- Recursos estáticos en `assets/img/`.

## 3. HTML y componentes
- Marcar secciones con HTML semántico (`header`, `main`, `section`, `footer`, `nav`).
- Reutilizar header/footer/marquee/cart-drawer mediante componentes con `data-component`.
- Mantener una sola plantilla de producto (`pages/product.html`) alimentada por datos en JS.

## 4. CSS y responsive
- Usar custom properties de `tokens.css` para colores/tipografía/espaciado.
- Mantener coherencia visual entre páginas (misma cabecera, footer y lenguaje gráfico).
- Incluir adaptación responsive básica con media queries.

## 5. JavaScript e interacción
- JS nativo, sin librerías externas.
- Interacciones mínimas requeridas cubiertas: menú/carrito (drawers), FAQ y controles de cantidad.
- No romper el contenido si JS falla.

## 6. Git y entrega
- Repositorio con historial de commits descriptivos.
- Incluir `.gitignore` y `.gitattributes`.
- Incluir `README.md` con documentación, proceso/entrega y comparación con el proyecto manual.
- Incluir archivos de la rúbrica: `PLAN.md`, `AGENTS.md`, `SKILLS.md`.
