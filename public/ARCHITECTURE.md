# Architecture & Conventions

> Pásame este archivo al inicio de cada sesión de IA. Es el contexto persistente
> del proyecto. Si algo cambia aquí, actualízalo.

## Stack
- Astro (minimal template)
- TypeScript (interfaces `Props` para cada componente)
- CSS scoped por componente + variables globales en `src/styles/tokens.css` y `src/styles/global.css`

## Estructura de carpetas
- `src/components/layout/` → Topbar, Sidebar, Footer, Lightbox
- `src/components/home/` → Hero, Work, Experience, Closing
- `src/components/case-studies/shared/` → Quote, ProjectCard, etc.
- `src/i18n/` → `en.ts`, `es.ts` (objetos de contenido tipados)
- `src/layouts/BaseLayout.astro` → shell HTML, cursor custom, slot
- `src/styles/tokens.css` → design tokens (`:root`, `[data-theme="dark"]`, `[data-accent="*"]`)
- `src/styles/global.css` → reset, tipografía base, `.eyebrow`, `::selection`

## Convenciones de contenido
1. Cada componente recibe `content` como prop tipada (`interface Props`).
2. Cero texto hardcodeado; todo viene de `src/i18n/`.
3. `Hero`, `Work`, `Experience` y `Closing` **solo se usan en `index.astro`**. No asumas que se reutilizan en otras páginas.

## Convenciones de espaciado
1. **Entre secciones:** cada sección aplica `padding-bottom: var(--section-spacing)`.
2. **Dentro de una sección:** `gap` o `margin` con `var(--gap-elements)` / `var(--gap-*)`.
3. **Override del index:** `index.astro` redefine `--section-spacing: 80px` en `.sections`.
   El resto del sitio mantiene el valor global (40px) — y como los componentes de home no
   se usan fuera del index, no hay conflicto.
4. **Última sección del index:** `padding-bottom: 0` vía
   `.sections > :global(section:last-of-type)` para no duplicar con el padding del `<main>`.

## Tokens canónicos (usar preferentemente)
- Tipografía: `--font-mono`, `--font-display`, `--font-body`
- Tamaños: `--font-size-*` (h1/h2/h3/body/small) + `--text-subheading`, `--text-table`
- Pesos: `--weight-medium`, `--weight-semibold`, `--weight-bold`
- Line-height: `--line-height-*`
- Colores: `--color-*` (con overrides en `[data-theme="dark"]`)
- Acento: `--color-accent`, `--color-accent-soft` (cambia con `data-accent`)
- Espaciado: `--space-xs/sm/md/lg/xl` (escala) + `--gap-*` (semántico)
- Radios: `--radius-*`
- Layout: `--container-width`, `--content-width` (reservado, ver abajo), `--sidebar-*`, `--topbar-height`, `--footer-height`

## Tokens deprecados (back-compat, migrar cuando se pueda)
- `--font-family-primary`, `--font-family-ui`, `--font-family-mono`, `--font-family-display`
  → usar `--font-body`, `--font-mono`, `--font-display`.
- `--font-weight-*` (todos) → usar `--weight-*`.
- `--font-size-*` que duplique `--text-*` → preferir `--text-*`.
- `--container-width` vs `--content-width` **son iguales (750px)**. `narrow` está desactivado en `index.astro` porque no tenía efecto. Si en el futuro quieres un layout más estrecho: reduce `--content-width` (ej. `40rem`) y vuelve a pasar `narrow` a `BaseLayout`.

## Cursor custom
- `global.css` solo oculta el cursor nativo cuando `html.has-cursor` está presente.
- `BaseLayout.astro` añade `has-cursor` **solo si** `cursor && finePointer && !reducedMotion`.
- Si el JS falla, no hay clase, y el cursor nativo sigue funcionando (fallback seguro).

## Estado actual (actualizar al cerrar cada fase)
- [x] Home: Hero, Work, Experience, Closing (responsive OK)
- [x] Spacing entre secciones del index: 80px vía override en `.sections`
- [x] Case studies: credential-platform, b2b-commerce (contenido listo)
- [x] Quote: responsive móvil al 90%
- [x] Cursor custom con fallback seguro
- [ ] Case studies: vehicle-auction, construction-ecommerce
- [ ] Refactor de componentes que mezclan tokens canónicos y deprecados
- [ ] Migrar `@import` de Google Fonts a `<link>` en `BaseLayout` (rendimiento)

## Cómo trabajar con IA en este repo
1. Al iniciar sesión, pega este archivo como contexto.
2. Divide tareas grandes en tareas de 1 archivo.
3. Commitea antes de cada sesión (`git commit -m "checkpoint"`).
4. Si la IA pierde contexto, no le pidas "recuerda". Pásale los archivos que necesita.