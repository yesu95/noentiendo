# SKILLS — Checklist de calidad

Lista de comprobaciones que todo código del proyecto (generado por IA o a mano) debería cumplir antes de darlo por bueno. Si algo no la pasa, se corrige.

## Accesibilidad

- Todas las imágenes llevan `alt` descriptivo (o `alt=""` si son decorativas).
- Los enlaces tienen texto significativo; si solo llevan icono, añadir `aria-label` o `title`.
- Los botones son `<button>`, no `<div>` con `onclick`.
- La web se puede navegar con teclado y el foco es visible (`:focus-visible`).
- Los drawers se cierran con la tecla Escape y usan atributos `aria-*` básicos.
- Si hay formularios, usan `<label>` asociado a cada campo y mensajes de error claros.

## HTML semántico

- Usar `header`, `nav`, `main`, `section`, `article`, `footer` según corresponda.
- Un único `<h1>` por página.
- Idioma declarado en `<html lang="es">` y `<meta charset="UTF-8">`.
- `<meta name="viewport">` presente para el responsive.
- Reutilizar los componentes compartidos con `data-component` y mantener una sola plantilla de producto (`pages/product.html`).

## CSS

- Sin atributos `style` en el HTML; los estilos viven en `assets/css/`.
- Usar las variables de `tokens.css` para tipografías y estilos base.
- Media queries para escritorio, tablet y móvil.
- Desactivar con `prefers-reduced-motion: reduce` las animaciones principales (reveals, marquee, preloader, parallax y scroll inercial).

## JavaScript

- JavaScript nativo, sin librerías. Los scripts externos se cargan con `defer`.
- El contenido principal se mantiene visible si JS no arranca (fallback de animaciones y preloader).
- Código comentado, con delegación de eventos y cierre de drawers con Escape.

## Rendimiento

- Sin librerías ni dependencias de JavaScript.
- Cada página carga solo los módulos JS que necesita.
- Recursos estáticos organizados dentro de `assets/`.

## Validación y entrega

- Revisar que la consola del navegador no muestre errores de JavaScript antes de entregar.
- Comprobar las páginas en escritorio y móvil antes de cerrar un cambio.
- Repasar esta checklist antes de dar una tarea por terminada o fusionar una rama (ver `GIT.md`).
