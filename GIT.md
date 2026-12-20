# GIT.md — Cómo se usa Git en el proyecto

## Ramas

- `main`: versión estable del proyecto. Es la única rama que existe y donde está subido el repositorio.


## Cómo se ha trabajado realmente

La idea inicial era separar cada intervención de la IA en su propia rama con prefijo `ia/` (`ia/maquetacion-home`, `ia/menu-movil`...), revisarla con la checklist de `SKILLS.md` y fusionarla en `main`. Pero en la práctica no se hizo así: todo el desarrollo se ha hecho directamente sobre `main` y se ha subido ahí, sin crear ramas `ia/` ni `manual`.

Los commits son descriptivos y siguen Conventional Commits (`feat:`, `fix:`, `style:`, `docs:`, `refactor:`), pero no indican por sí solos qué parte vino de la IA y qué se corrigió a mano.

No se ha reescrito el historial porque el repositorio ya estaba publicado.


## Mensajes de commit

Claros y en presente: `Añade menú móvil accesible`, `Corrige apertura del carrito en móvil`. 

Consulta el **[historial completo de commits](https://github.com/yesu95/noentiendo/commits/main/)** para revisar la evolución y los cambios del proyecto.
