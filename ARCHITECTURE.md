# Architecture & Conventions

> Pásame este archivo al inicio de cada sesión de IA. Es el contexto persistente
> del proyecto. Si algo cambia aquí, actualízalo.

## Stack
- Astro (minimal template)
- TypeScript (interfaces `Props` para cada componente)
- CSS scoped por componente + variables globales en `src/styles/tokens.css` y `src/styles/global.css`

## Estructura de carpetas
- `src/components/layout/` → Topbar, Sidebar, Footer, Lightbox
- `src/components/home/` → Hero, Work, Experience, Closing, ProjectCard
- `src/components/case-studies/shared/` → 11 componentes compartidos (ver abajo)
- `src/components/navigation/` → LanguageSelector, AccentPicker
- `src/i18n/` → `en.ts`, `es.ts` (objetos de contenido tipados)
- `src/layouts/BaseLayout.astro` → shell HTML, cursor custom, slot
- `src/pages/index.astro`
- `src/pages/work/` → case studies
- `src/styles/tokens.css` → design tokens (`:root`, `[data-theme="dark"]`, `[data-accent="*"]`)
- `src/styles/global.css` → reset, tipografía base, `.eyebrow`, `::selection`


## Convenciones de contenido
1. Cada componente recibe `content` como prop tipada (`interface Props`).
2. Cero texto hardcodeado; todo viene de `src/i18n/`.
3. `Hero`, `Work`, `Experience`, `Closing` **solo se usan en `index.astro`**.

## Convenciones de espaciado
1. **Entre secciones:** `padding-bottom: var(--section-spacing)`.
2. **Dentro de una sección:** `gap` o `margin` con `var(--gap-elements)` / `var(--gap-*)`.
3. **Override del index:** `index.astro` redefine `--section-spacing: 80px` en `.sections`.
   Resto del sitio usa el valor global (40px).
4. **Última sección del index:** `.sections > :global(section:last-of-type) { padding-bottom: 0 }`.

## Tokens canónicos (usar SIEMPRE)

### Tipografía
- Familias: `--font-mono`, `--font-display`, `--font-body`
- Tamaños: `--text-h1`, `--text-block-title`, `--text-subheading`, `--text-label`, `--text-body`, `--text-table`
- Pesos: `--weight-medium`, `--weight-semibold`, `--weight-bold`
- Line-heights: `--line-height-h1/h2/h3/body/label/small/micro`
- Letter-spacing: `--letter-spacing-h1/h2/h3/body/label`

### Colores
- Base: `--color-bg-primary`, `--color-bg-secondary`, `--color-bg-callout`, `--color-chrome`
- Texto: `--color-text-primary`, `--color-text-secondary`, `--color-text-muted`, `--color-highlight`
- **Sobre imágenes/gradientes:** `--color-text-on-image` (constante en ambos temas)
- Acento: `--color-accent`, `--color-accent-soft` (cambia con `data-accent`)
- Semánticos: `--color-check`, `--color-cross`, `--color-folder`, `--color-border`, `--color-bg-selected`

### Espaciado
- Escala: `--space-xs`, `--space-sm`, `--space-md`, `--space-lg`, `--space-xl`
- Semántico: `--section-spacing`, `--gap-elements`, `--gap-cards`, `--gap-label`, `--gap-caption`, `--gap-grid`, `--gap-card-label`
- Componentes: `--padding-callout`, `--padding-table-cell`, `--padding-tag`
- Anchos: `--container-width`, `--content-width` (reservado), `--prose-max-width` (800px), `--quote-width`

### Radios
- `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-full`
- Específicos: `--radius-avatar`, `--radius-image-lg`, `--radius-callout`

### Motion
- `--transition-fast` (.2s ease)
- `--transition-medium` (.3s ease)
- `--transition-slow` (.5s ease)

### Layout
- `--sidebar-width`, `--sidebar-expanded`, `--sidebar-collapsed`
- `--topbar-height`, `--footer-height`

## Tokens deprecados (back-compat, migrar progresivamente)
- `--font-family-*` → usar `--font-*`
- `--font-weight-*` → usar `--weight-*`
- `--font-size-*` que dupliquen `--text-*` → preferir `--text-*`
- `--container-width` vs `--content-width`: **iguales (750px)**. `narrow` está desactivado en `index.astro`. Si quieres layout más estrecho, reduce `--content-width` y vuelve a pasar `narrow`.

## Cursor custom
- `global.css` solo oculta el nativo si `html.has-cursor` está presente.
- `BaseLayout.astro` añade `has-cursor` **solo si** `cursor && finePointer && !reducedMotion`.
- Fallback seguro: si el JS falla, no hay clase, cursor nativo visible.

## Estado actual

### Fases cerradas
- [x] **Fase A** — Tokens canónicos, cursor seguro, index robusto (`last-of-type`), `ARCHITECTURE.md` creado.
- [x] **Fase B — Layout** — `Topbar` y `Sidebar` migrados; fixes a11y (`aria-expanded`), `isMobile` reactivo, `dvh`, `smoothScrollTo` extraído.
- [x] **Fase B — Home** — `ProjectCard` migrado (`alt=""`, tokens, `--color-text-on-image`, `--padding-tag`).
- [x] **Lote 1 — Shared** — `SectionHeading` (sin duplicación de `.eyebrow`), `Screenshot`, `Reflections`, `Impact`, `Contribution` (sin cambios).
- [x] **Lote 2 — Shared** — `CaseStudyHero` (sin duplicación de `.eyebrow`, `alt=""` en heroImage, `--transition-fast`, prop `ndaText` huérfano eliminado, max-widths consolidados, **toggle "summary/long version" eliminado — era código muerto, ningún case study definía `summary`**). `Comparison` verificado + responsive 1 columna añadido en ≤768px.

### Pendientes
- [ ] **Lote 3 — Shared complejos:** `Index.astro`, `DataTable.astro`, `FlowTable.astro`, `DocumentationTable.astro`
- [ ] **Quote.astro re-pasada:** aplicar `--color-text-on-image`, `--padding-tag`, `--transition-*` (revisado antes de añadir esos tokens)
- [ ] **Migrar `@import` de Google Fonts a `<link>` en `BaseLayout`** (rendimiento)
- [ ] **Consolidar componentes duplicados** (ver abajo)
- [ ] **Decidir `Comparison` en mobile:** ¿colapsar a 1 columna ≤768px o mantener 2? Confirmar antes de tocar.

## Consolidadas pendientes (detectadas en Lotes 1 y 2)

### `TwoColumnList.astro` (candidato)
Patrón idéntico en `Reflections.roadmap`, `Impact.evolution`, `Impact.pending`:
- grid 2 columnas (`repeat(2, minmax(0, 1fr))`)
- border-top en contenedor, border-bottom en cada `li`
- padding `var(--padding-table-cell)`
- font `--text-table` + `--line-height-small`
- responsive a 1 columna en ≤768px

**Props:** `items: string[]`, `columns?: 1 | 2` (default 2).

### `SectionSubheading.astro` (candidato)
Duplicado entre `Reflections.sub-title` e `Impact.sub-title`:
- `margin: var(--gap-elements) 0`
- `font-size: var(--text-subheading)`
- `line-height: var(--line-height-h3)`
- `font-weight: var(--weight-medium)`

**Props:** `title: string`.

### `.eyebrow` contextual (patrón común)
En `SectionHeading.astro` y `CaseStudyHero.astro` ya está resuelto: se delega la tipografía a `global.css` y cada componente solo añade `display: block` + `margin-bottom`. **Si aparece otro componente que redefine `.eyebrow` completo, migrarlo a este patrón.**

### Patrón "callout con borde de acento" (candidato)
Duplicado entre `Impact.limitation` y `CaseStudyHero.nda-disclaimer`:
- `padding: var(--padding-callout)`
- `border-left: var(--border-callout) solid var(--color-accent)`
- `border-radius: var(--radius-callout)`
- `background: var(--color-bg-callout)`

**Candidato a componente `Callout.astro`** con slot. No urgente.

**No consolidar hasta cerrar Lote 3.** Documentar aquí si aparece más duplicación.

## Componentes del shared — inventario

| Archivo | Estado |
|---|---|
| `SectionHeading.astro` | ✅ Revisado (Lote 1) |
| `Screenshot.astro` | ✅ Revisado (Lote 1) |
| `Reflections.astro` | ✅ Revisado (Lote 1) |
| `Impact.astro` | ✅ Revisado (Lote 1) |
| `Contribution.astro` | ✅ Revisado (Lote 1, sin cambios) |
| `CaseStudyHero.astro` | ✅ Revisado (Lote 2) |
| `Comparison.astro` | ✅ Revisado (Lote 2, sin cambios) |
| `Quote.astro` | ⚠️ Revisado antes de nuevos tokens — re-pasar |
| `Index.astro` | ⏳ Lote 3 |
| `DataTable.astro` | ⏳ Lote 3 |
| `FlowTable.astro` | ⏳ Lote 3 |
| `DocumentationTable.astro` | ⏳ Lote 3 |

## Decisiones pendientes (requieren confirmación tuya)

1. **`Comparison` en mobile:** ¿2 columnas o 1? (ver sección "Consolidadas pendientes").
2. **`h1` en mobile de CaseStudyHero:** `font-size: 2rem` hardcoded. ¿Añadir token `--text-h1-mobile: 2rem` o dejar hardcoded hasta que haya más de un uso?

## Cómo trabajar con IA en este repo
1. Al iniciar sesión, pega este `ARCHITECTURE.md` como contexto.
2. Divide tareas grandes en tareas de 1 archivo.
3. Commitea antes de cada sesión (`git commit -m "checkpoint"`).
4. Si la IA pierde contexto, no le pidas "recuerda". Pásale este archivo + los que necesite.
5. **Trabaja en lotes cerrados:** cada lote → aplicar → commit → actualizar este archivo.

## Notas de workflow
- PowerShell 5.1 no soporta `&&`. Usar `;` o comandos separados.
- PSReadLine antiguo crashea con Ctrl+V en sesiones largas. Usar clic derecho o actualizar a PSReadLine 2.3.5+.
- Astro dev server: si `Another astro dev server is already running`, usar `npm run astro dev stop` antes de `npm run dev`.