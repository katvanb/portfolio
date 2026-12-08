# Architecture & Conventions

> Pásame este archivo al inicio de cada sesión de IA. Es el contexto persistente
> del proyecto. Actualízalo al cerrar cada fase/lote.

---

## Stack
- Astro (minimal template) + TypeScript
- CSS scoped por componente
- Tokens globales en `src/styles/tokens.css` y `global.css`

## Estructura de carpetas

src/
├── components/
│   ├── layout/ → Topbar, Sidebar, Footer, Lightbox
│   ├── home/ → Hero, Work, Experience, Closing, ProjectCard
│   ├── case-studies/
│   │   └── shared/ → 13 componentes compartidos (ver abajo)
│   └── navigation/ → LanguageSelector, AccentPicker
├── i18n/ → en.ts, es.ts, fr.ts
├── layouts/BaseLayout.astro
├── pages/
│   ├── index.astro
│   └── work/ → case studies
└── styles/
    ├── tokens.css
    └── global.css

public/
├── demos/ → demos HTML interactivos servidos a los case studies
└── Katherine-Gaspare-CV-Product-Designer.pdf → CV versionada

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
- `--topbar-height`, `--footer-height` (**40px** desde Lote 5)

## Utilidades globales (en `global.css`)
- `.eyebrow` — overline / section label (naranja mono uppercase)
- `.sr-only` — screen-reader-only (clipping accesible)
- `.highlight-text` — texto enfatizado con color

## Tokens deprecados (back-compat, migrar progresivamente)
- `--font-family-*` → usar `--font-*`
- `--font-weight-*` → usar `--weight-*`
- `--font-size-*` que dupliquen `--text-*` → preferir `--text-*`
- `--container-width` vs `--content-width`: **iguales (750px)**. `narrow` está desactivado en `index.astro`. Si quieres layout más estrecho, reduce `--content-width` y vuelve a pasar `narrow`.

## Cursor custom

Sistema montado en `BaseLayout.astro`. Gating: `html.has-cursor` solo se agrega si `cursor && finePointer && !reducedMotion`. Si el JS falla, no hay clase, cursor nativo visible.

### Estados del cursor

| Estado | Clase | Cuándo | Visual |
|---|---|---|---|
| Dot base | (ninguna) | default | Dot 10×10 accent, `border-radius: 999px` |
| Active | `.cursor-active` | hover en `a, button, input, textarea, select, label, summary, [role='button']` | Ring 24×24 con `--color-accent-soft` bg + `--color-accent` border |
| Chip / tooltip | `.cursor-chip` | hover en `[data-cursor-text]` | Pill `auto` con padding 7×14, texto + icono |
| Grab / Grabbing | `.cursor-grab`, `.cursor-grabbing` | lightbox | 40×40 con backdrop-blur |

### Morph dot → pill

`width: auto` no interpola. El morph se logra clampeando con `max-width`/`max-height` (que sí animan):

- `.cursor` base: `max-width: 10px; max-height: 10px; overflow: hidden;`
- `.cursor-chip`: `max-width: 200px; max-height: 60px;` (techos de seguridad; el elemento toma su tamaño natural)
- Transición: `max-width .26s ease, max-height .26s ease, padding .26s ease, background .2s ease, border-color .2s ease`
- Los otros estados (`cursor-active`, `cursor-grab/grabbing`) suben el techo a 24px / 40px respectivamente para no quedar clampeados.
- Contenido del chip (`Eye`, iconos, texto) se revela por `overflow: hidden` del contenedor que crece — **no usa fade-in**.

### Iconos por `data-cursor-icon`

- Sin atributo → `Eye` (default, usado en `ProjectCard`)
- `data-cursor-icon="copy"` → `Copy` (footer email)
- `data-cursor-icon="hand"` → `Hand` (footer LinkedIn)
- `data-cursor-icon="download"` → `Download` (footer CV)

### Inversión de color sobre footer

El footer es accent-colored desde Lote 5. Para que el tooltip se distinga:

- JS detecta `chipEl.closest(".footer")` y aplica `data-on-accent="true"` al cursor.
- CSS: `#cursor.cursor-chip[data-on-accent="true"]` → `background: var(--color-highlight); color: var(--color-bg-primary);`
- Resultado: tooltip azul (mismo azul de "Katherine Gaspare" del index), texto inverso del bg base.

### a11y / motion

- `prefers-reduced-motion: reduce` → no se monta el cursor custom (cursor nativo visible).
- `pointer: fine` → gate para no romper en touch.

## Chips de `ProjectCard`

Estado: **ocultos por default**, revelados por 2 caminos:

1. **Pointer con hover** (`hover: hover`): `:hover` / `:focus-within` sobre `.card`.
2. **Touch / no hover:** `IntersectionObserver` (threshold 0.3) agrega `.is-revealed` al `[data-project-card]` cuando entra en viewport. Persistente (unobserve después del primer match).

CSS: `opacity: 0; transform: translateY(-4px); pointer-events: none;` → `opacity: 1; transform: translateY(0); pointer-events: auto;` con `--transition-medium`.

`prefers-reduced-motion`: chips visibles siempre, sin animación.

## Assets estáticos: demos interactivos

- Ubicación: `public/demos/<nombre>.html` (ASCII, sin acentos, sin espacios).
- Servidos como `/demos/<nombre>.html` desde los case studies.
- **Todos los demos son responsive** (adaptan a web y mobile). El `kind` del `DemoViewer` es decisión **visual**, no técnica: `web` = browser chrome (dots + URL), `mobile` = bezél de teléfono + ancho máximo 300px.
- Se referencian desde `const demos: DemoViewerItem[]` dentro del componente Astro que los contiene (no en i18n).

## Estado actual

### Fases cerradas
- [x] **Fase A** — Tokens canónicos, cursor seguro, index robusto (`last-of-type`), `ARCHITECTURE.md` creado.
- [x] **Fase B — Layout** — `Topbar` y `Sidebar` migrados; fixes a11y (`aria-expanded`), `isMobile` reactivo, `dvh`, `smoothScrollTo` extraído.
- [x] **Fase B — Home** — `ProjectCard` migrado (`alt=""`, tokens, `--color-text-on-image`, `--padding-tag`).
- [x] **Lote 1 — Shared** — `SectionHeading`, `Screenshot`, `Reflections`, `Impact`, `Contribution`.
- [x] **Lote 2 — Shared** — `CaseStudyHero`, `Comparison`.
- [x] **Lote 3 — Shared** — `DataTable`, `FlowTable`, `Index`, `DocumentationTable`, `Quote`. **Los 11 shared cerrados.**
- [x] **Fase C — Rendimiento** — Google Fonts migrado de `@import` en CSS a `<link preconnect>` en `BaseLayout`.
- [x] **Lote 4 — Shared** — `DemoViewer` (mode-resolver single/tabs/split, IntersectionObserver lazy load, carga por activación de tab, iframes persistentes, a11y tablist, `prefers-reduced-motion`). Integrado en:
  - `b2b-commerce/SystemsThinking` (KD4, 1 demo web, aspect 4:3)
  - `credential-platform/KeyDecision` (KD3 credit-distribution, 2 demos web en tabs, aspect 16:9). `KeyDecision` acepta `demoViewer?` + `demoViewerContent?` opcionales; instancia `shared-catalog` no los pasa.
  - `i18n/components.demoViewer` en los 3 idiomas.
- [x] **Lote 5 — UX polish** — Footer + cursor + chips:
  - Footer height 64px → 40px; bg accent (red) + texto `--color-text-on-image`.
  - CV versionada: `public/Katherine-Gaspare-CV-Product-Designer.pdf` (Footer href actualizado).
  - Cursor tooltip: `data-cursor-icon` (copy/hand/download) + morph dot→pill con `max-width/max-height` (0.26s) + inversión de color sobre footer (`--color-highlight`).
  - `ProjectCard` chips: ocultos por default; `:hover` / `:focus-within` en pointer; `IntersectionObserver` (threshold 0.3) en touch → `.is-revealed`.
  - i18n `footer.cursorEmail / cursorLinkedIn / cursorResume` en en/es/fr.
    - `DemoViewer` mobile (≤768px): header apila título sobre tabs; tabs 100% width con cada tab `flex: 1` y texto centrado; footer apila descripción sobre link (alineado izquierda, gap `--space-xs`).
  - `DemoViewer` external link: siempre underline + `--color-accent` (antes era underline-on-hover). Hover reduce a `opacity: 0.75`.
  - i18n credential-platform tabs acortados: "Consumption" / "Sub-orgs" (en), "Consumo" / "Sub-orgs" (es), "Consommation" / "Sous-orgs" (fr) para caber side-by-side en mobile.

### Pendientes
- [ ] **Consolidar componentes duplicados** (ver abajo).
- [ ] **Unificar `SystemThinking` / `SystemsThinking`** (ver Deudas técnicas).

## Consolidadas pendientes (detectadas en Lotes 1, 2 y 3)

### `TwoColumnList.astro` (candidato fuerte)
Patrón idéntico en 4 sitios:
- `Reflections.roadmap` (grid 2 cols, responsive 1 col)
- `Impact.evolution` (grid 2 cols, responsive 1 col)
- `Impact.pending` (grid 2 cols, responsive 1 col)
- `FlowTable` (border-top + rows con padding-table-cell + border-bottom)

Todos comparten: `border-top` + `padding: var(--padding-table-cell)` + `border-bottom` + `--text-table` + `--line-height-small` + responsive.

**Props candidatas:** `items: string[]`, `columns?: 1 | 2` (default 2), `ordered?: boolean`.

### `SectionSubheading.astro` (candidato)
Duplicado entre `Reflections.sub-title` e `Impact.sub-title`:
- `margin: var(--gap-elements) 0`
- `font-size: var(--text-subheading)`
- `line-height: var(--line-height-h3)`
- `font-weight: var(--weight-medium)`

**Props:** `title: string`.

### `Callout.astro` (candidato)
Duplicado entre `Impact.limitation` y `CaseStudyHero.nda-disclaimer`:
- `padding: var(--padding-callout)`
- `border-left: var(--border-callout) solid var(--color-accent)`
- `border-radius: var(--radius-callout)`
- `background: var(--color-bg-callout)`

**Props:** `label?: string` + slot.

### `.eyebrow` contextual (patrón resuelto)
En `SectionHeading.astro` y `CaseStudyHero.astro` se delega la tipografía a `global.css` y cada componente solo añade `display: block` + `margin-bottom`. **Si aparece otro componente que redefine `.eyebrow` completo, migrarlo a este patrón.**

### Deudas técnicas

1. **`SystemThinking` vs `SystemsThinking`:** b2b-commerce usa `SystemsThinking` (con s), credential-platform usa `SystemThinking` (sin s). Unificar en refactor futuro.

2. **`--leading-tight` no está en `tokens.css`:** usado en `SystemsThinking.astro` (b2b-commerce), `.diagram-arrow` y `.stat-value`. Verificar si es token huérfano o alias de `--line-height-h1`.

## Componentes del shared — inventario final

| Archivo | Estado |
|---|---|
| `SectionHeading.astro` | ✅ Revisado (Lote 1) |
| `Screenshot.astro` | ✅ Revisado (Lote 1) |
| `Reflections.astro` | ✅ Revisado (Lote 1) |
| `Impact.astro` | ✅ Revisado (Lote 1) |
| `Contribution.astro` | ✅ Revisado (Lote 1, sin cambios) |
| `CaseStudyHero.astro` | ✅ Revisado (Lote 2) |
| `Comparison.astro` | ✅ Revisado (Lote 2) |
| `DataTable.astro` | ✅ Revisado (Lote 3) |
| `FlowTable.astro` | ✅ Revisado (Lote 3) |
| `DocumentationTable.astro` | ✅ Revisado (Lote 3) |
| `Index.astro` | ✅ Revisado (Lote 3) |
| `Quote.astro` | ✅ Revisado (Lote 3) |
| `DemoViewer.astro` | ✅ Revisado (Lote 4) |

## Decisiones pendientes (requieren confirmación tuya)

1. **`h1` en mobile de CaseStudyHero:** `font-size: 2rem` hardcoded. ¿Añadir token `--text-h1-mobile: 2rem` o dejar hardcoded hasta que haya más de un uso?
2. **`FlowTable` label `min-width: 180px`:** dejar hardcoded (decisión tomada en Lote 3) o convertir a token cuando aparezca segundo uso.
3. **`Index` `font-size: 12px`:** dejar hardcoded (UI chrome único). Si aparece segundo uso, `--text-micro: 0.75rem`.
4. **`DemoViewer` — color del bezel mobile:** uso `--color-chrome`. En `[data-theme="dark"]` el marco queda claro (poco creíble para un teléfono). Si aparece segundo uso de phone-frame, añadir `--color-phone-frame` constante.
5. **`DemoViewer` — background del tab activo:** `--color-bg-primary` (pill blanco sobre track `--color-bg-secondary`). Si `--color-bg-selected` tiene semántica neutral (no accent-tinted), usar ese en su lugar.
6. **`DemoViewer` — ancho máximo del bezel mobile:** `300px` hardcoded. Mover a `--phone-frame-width` cuando aparezca segundo uso.
7. **`DemoViewer` — radio del bezel mobile:** `--radius-image-lg` funciona como approximation. Si aparece segundo uso de phone-frame, añadir `--radius-phone`.
8. **`DemoViewer` — `kind: "mobile"` no usado todavía:** ambos case studies actuales usan `kind: "web"`. La rama mobile (bezél, 300px, aspect 9:19.5) no está testeada en browser real. Validar cuando aparezca el primer uso.
9. **`--color-highlight` como inversion color del footer tooltip:** hoy asume que `--color-highlight` (blue) tiene buen contraste sobre `--color-accent` (red). Si en el futuro el accent default cambia a otro color, revisar. Alternativa: `--color-text-on-image` o token dedicado `--color-cursor-on-accent`.
10. **`Footer` accent + hover state:** con footer accent-colored, el `:hover` sobre links del footer cambia a `--color-text-on-image` con opacity 0.75. Revisar si se siente suficiente, o si conviene un `underline` o `--color-highlight`.
11. **Link "action-style" con accent + underline:** hoy solo `DemoViewer.external` usa este patrón (accent + underline siempre, hover a opacity 0.75). Si aparece otro link de acción en el futuro, decidir si: (a) se extrae a clase utilitaria `.link-action` en `global.css`, o (b) cada componente redefine los 4-5 estilos. Actualmente #1 instancia — no extraer todavía.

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
- `git grep` abre `less` como pager. Salir con `q`. Alternativa: `git --no-pager grep` o `Ctrl+Shift+F` en VS Code.
- Al pasar diffs por IA, **no pegar los `-` de notación diff** — son marcadores visuales, no parte del código. Borrar la línea entera si se indicó "eliminar".
- Los `<script>` de Astro se bundlean una vez por página. Si un cambio de JS no se refleja con HMR, `npm run astro dev stop` + `npm run dev` + Ctrl+Shift+R.