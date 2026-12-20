# PLAN — Estado del proyecto

Seguimiento de las acciones que se van trabajando. Estado: ✅ hecho · 🔄 en curso · ⬜ pendiente

## Objetivo

Web frontend estática (HTML + CSS + JavaScript nativo) construida con apoyo de IA a partir del diseño de la PEC 3.

## Estructura y diseño

- ✅ Definir el mapa de páginas: inicio, camisetas, tazas, producto, about y FAQ.
- ✅ HTML semántico de todas las páginas (`header`, `nav`, `main`, `section`, `footer`).
- ✅ Componentes compartidos (header, footer, marquee, carrito) en `modules/`.
- ✅ Identidad visual trasladada desde la PEC 3: colores, tipografías y collages.

## Estilos y maquetación

- ✅ Variables de color, tipografía y espaciado en `tokens.css`.
- ✅ Layout responsive con flexbox y grid (escritorio, tablet y móvil).
- ✅ Animaciones: entrada del hero, reveals al hacer scroll, preloader, transiciones y hovers.
- ✅ Respeto a `prefers-reduced-motion` y fallback si JS no carga.
- ⬜ Optimización de imágenes (revisar tamaños y valorar formatos modernos; ahora todo está en PNG).

## Interacción

- ✅ Menú móvil y drawer del carrito.
- ✅ Control de cantidad y carrito demo (sin persistencia ni pago real).
- ✅ Ficha de producto dinámica con `?p=` y datos en `modules/product.js`.
- ✅ Acordeón de FAQ.

## Calidad y publicación

- ✅ Escribir en el README la comparación con el proyecto manual.
- ⬜ Pasar el validador del W3C (HTML y CSS) sin errores.
- ⬜ Revisar contraste de color (AA) y repasar la checklist de `SKILLS.md` (alt, title, semántica).