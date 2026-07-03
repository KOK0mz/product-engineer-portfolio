Status: ready-for-agent

# Foundation & Content Shell

Parent: `.scratch/product-engineer-portfolio/PRD.md`

## What to build

Replace the Astro boilerplate with the full single-page site structure. Every section renders in scroll order with its final copy, styled with CSS, responsive at mobile and desktop widths.

Delete the existing boilerplate files (`Welcome.astro`, `astro.svg`, `background.svg`). Build the new section components:

- **Header** — semantic `<nav>` with anchor links pointing to each section's `id`. Structure only; sticky behavior comes in Slice 3.
- **Hero** — the top section displaying the Value Proposition, with two CTAs ("Ver caso de estudio" and "Agendar una llamada") and a Three.js mount container identified by the fixed selector `#hero-scene`
- **Filosofía** — a section with the copy "El software es fácil de construir. Los productos útiles no. No solo escribo código: entiendo problemas, diseño soluciones y construyo sistemas que evolucionan."
- **Cómo trabajo** — four stages presented as a timeline or grid: Descubrir, Estrategia, Construir, Mejorar
- **Caso de estudio** — four stages presented chronologically: Estrategia (Excalidraw), Diseño (Figma), Build de validación (first functional version), Evolución (MVP → refined product). Includes the marketing landing page as an additional artifact. Contains a Three.js mount container identified by the fixed selector `#case-study-scene`.
- **Servicios** — four entry points: Sitios web empresariales, Landing pages, Desarrollo de MVP, Escalado de producto
- **Por qué trabajar conmigo** — contrast between typical freelancer and Product Engineer approach
- **Llamada a la acción final** — closing section with conversion copy and CTA link. Contains a Three.js mount container identified by the fixed selector `#footer-scene`.
- **Footer** — copyright, social/contact links. Contains the `#footer-scene` Three.js mount container.

The Hero, Caso de estudio, and Llamada a la acción final sections each contain a stable Three.js mount container identified by fixed selectors. These selectors are integration contracts for Slice 2 and must not change between slices.

Update `Layout.astro` with the correct title ("Rodrigo Bohorquez — Product Engineer"), meta tags, and global styles. Add a global stylesheet under `src/styles/` for typography, color tokens, and reset. Style each section with scoped `<style>` blocks. The color and typography tokens are defined in `docs/adr/0001-visual-identity.md`.

Each section must use semantic `<section>` elements with stable `id` attributes for scroll navigation targeting. The Hero section must include a prepared mount point for the Three.js scene (stable container with a known selector). The page must be responsive at 375px and 1440px with no horizontal overflow. No JavaScript, no Three.js, no animations — pure HTML + CSS that communicates the full product narrative end-to-end.

Copy is in Spanish throughout. All section labels and content use the Spanish terms listed above.

## Acceptance criteria

- [ ] `astro build` produces a static `dist/` directory with no errors
- [ ] All sections render in correct scroll order
- [ ] All copy is final — no boilerplate or placeholder text remains
- [ ] All copy is in Spanish (section labels, CTAs, body copy)
- [ ] Sections use semantic `<section>` elements with stable `id` attributes
- [ ] Three.js mount points exist in the Hero with stable selectors
- [ ] Title tag reads "Rodrigo Bohorquez — Product Engineer"
- [ ] No horizontal overflow at 375px and 1440px viewport widths
- [ ] No Astro boilerplate content remains (`Welcome.astro` deleted, etc.)
- [ ] `#hero-scene`, `#case-study-scene`, and `#footer-scene` exist in the DOM with stable selectors
- [ ] Header renders with anchor links to all sections
- [ ] Footer renders with copyright and contact/social links

## Blocked by

None — can start immediately.
