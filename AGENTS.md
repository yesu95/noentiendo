# AGENTS — Agentes / roles del proyecto

Definición de los agentes (roles) que intervinieron en el desarrollo del proyecto con apoyo de IA. Cada agente representa un rol de trabajo.

· BIG PICKLE: Para planear el proyecto.

· DEEPSEEK: Fue el encargado de analizar la web de manera visual, ver el diseño y aplicarlo y optimizar imágenes.

Iba alternando entre uno y otro a media que el proyecto lo requeria.

## 1. Agente de maquetación y estructura
- **Objetivo:** construir la estructura HTML y la navegación del sitio.
- **Responsabilidades:** páginas (`index`, camisetas, tazas, product, about, faq), header/footer/marquee compartidos, marcado semántico y componentes en `modules/`.
- **Criterio de hecho:** navegación funcional entre páginas y estructura coherente en todas las vistas.

## 2. Agente de estilos y diseño visual
- **Objetivo:** trasladar la identidad visual al CSS.
- **Responsabilidades:** tokens (`assets/css/tokens.css`), layout y componentes (`assets/css/main.css`), coherencia visual, responsive básico.
- **Criterio de hecho:** apariencia consistente y adaptación a móvil/tablet/escritorio.

## 3. Agente de interacción (JavaScript)
- **Objetivo:** implementar interacciones del sitio sin dependencias.
- **Responsabilidades:** menú móvil y drawer del carrito, control de cantidad, ficha de producto dinámica (`?p=`), comportamiento de FAQ (`assets/js/main.js`, `modules/*.js`).
- **Criterio de hecho:** al menos una interacción JS funcional y sin errores de consola bloqueantes.

## 4. Agente de animación / motion
- **Objetivo:** añadir movimiento y pulido visual.
- **Responsabilidades:** reveals en scroll, entrada del hero, preloader/transiciones, microinteracciones y respeto a `prefers-reduced-motion` (`assets/js/animations.js`, `assets/css/animations.css`).
- **Criterio de hecho:** animaciones fluidas, no intrusivas y desactivables por preferencia de movimiento reducido.

## 5. Agente de revisión y documentación
- **Objetivo:** revisar, ordenar y documentar la entrega.
- **Responsabilidades:** correcciones de detalles, organización de archivos, redacción de `README.md`, verificación de requisitos y preparación de entregables (`.gitattributes`, PLAN, AGENTS, SKILLS).
- **Criterio de hecho:** proyecto entendible, ejecutable en local y con documentación de entrega.
