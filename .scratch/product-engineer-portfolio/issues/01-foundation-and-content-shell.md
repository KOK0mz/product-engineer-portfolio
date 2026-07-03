Status: ready-for-agent

# Foundation & Content Shell

Parent: `.scratch/product-engineer-portfolio/PRD.md`

## What to build

Replace the Astro boilerplate with the full single-page site structure. Every section renders in scroll order with its final copy, styled with CSS, responsive at mobile and desktop widths.

Delete the existing boilerplate files (`Welcome.astro`, `astro.svg`, `background.svg`). Build the new section components:

- **Header** — semantic `<nav>` with anchor links pointing to each section's `id` and a logo linking to `#hero`. Sticky behavior comes in Slice 3 (now Issue #2).
- **Hero** — the top section displaying the Value Proposition as a punchy H1 ("Construyo productos digitales, **no solo sitios web.**") with a hero-index label ("Product Engineer"), supporting subtitle, two CTAs ("Ver caso de estudio" and "Agendar una llamada"), and a Three.js mount container identified by the fixed selector `#hero-scene`
- **Filosofía** — a section with a large decorative opening quote mark and the copy "El software es fácil de construir. Los productos útiles no. No solo escribo código. Entiendo problemas, diseño soluciones y construyo sistemas que evolucionan." (colon replaced by period for a more emphatic rhythmic break)
- **Cómo trabajo** — four stages presented as a timeline with colored top borders (jade alternates with salmon): Descubrir, Estrategia, Construir, Mejorar
- **Caso de estudio** — two-column layout: left column has the four stages as individual steps (Estrategia → Diseño → Build de validación → Evolución) in a scrollable list, each with an inline media frame (placeholder for real screenshots/clips); right column has a sticky `#case-study-scene` container for the Three.js abstract scene. Below both, the marketing landing page artifact with its own media frame. The scene container is an integration contract for Three.js slices.
- **Servicios** — four entry points presented as numbered rows (01–04): Sitios web empresariales, Landing pages, Desarrollo de MVP, Escalado de producto
- **Por qué trabajar conmigo** — contrast between typical freelancer and Product Engineer approach
- **Llamada a la acción final** — closing section with conversion copy and CTA link. Contains a Three.js mount container identified by the fixed selector `#footer-scene`.
- **Footer** — copyright, social/contact links. Contains the `#footer-scene` Three.js mount container.

The Hero, Caso de estudio, and Llamada a la acción final sections each contain a stable Three.js mount container identified by fixed selectors. These selectors are integration contracts for the Three.js issue and must not change between issues.

Update `Layout.astro` with the correct title ("Rodrigo Bohorquez — Product Engineer"), meta tags, and global styles. Add a global stylesheet under `src/styles/` for typography, color tokens, and reset. Style each section with scoped `<style>` blocks. The color and typography tokens are defined in `docs/adr/0001-visual-identity.md`.

Each section must use semantic `<section>` elements with stable `id` attributes for scroll navigation targeting. The Hero section must include a prepared mount point for the Three.js scene (stable container with a known selector). The page must be responsive at 375px and 1440px with no horizontal overflow. No JavaScript, no Three.js, no animations — pure HTML + CSS that communicates the full product narrative end-to-end.

Copy is in Spanish throughout. All section labels and content use the Spanish terms listed above. Media frame placeholders (`.media-frame` with "Captura o clip…" / "Video…" text) are intentional — they mark where real screenshots and clips will be inserted later; they are not boilerplate.

## Acceptance criteria

- [x] `astro build` produces a static `dist/` directory with no errors
- [x] All sections render in correct scroll order
- [x] Body copy is final — no boilerplate or placeholder text remains (media frame labels are intentional structural placeholders)
- [x] All copy is in Spanish (section labels, CTAs, body copy)
- [x] Sections use semantic `<section>` elements with stable `id` attributes
- [x] Three.js mount points exist with stable selectors (`#hero-scene`, `#case-study-scene`, `#footer-scene`)
- [x] Title tag reads "Rodrigo Bohorquez — Product Engineer"
- [x] No horizontal overflow at 375px and 1440px viewport widths
- [x] No Astro boilerplate content remains (`Welcome.astro` deleted, etc.)
- [x] Header renders with anchor links to all sections
- [x] Footer renders with copyright and contact/social links

## Blocked by

None — can start immediately.
