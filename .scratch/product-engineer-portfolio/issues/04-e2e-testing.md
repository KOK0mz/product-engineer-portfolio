Status: ready-for-agent

# E2E Testing

Parent: `.scratch/product-engineer-portfolio/PRD.md`

## What to build

Add a Playwright test suite that validates the full site against the production build served via `astro preview`. This is the single testing seam covering all user-visible behavior.

Install Playwright and configure it for the project. The test file asserts external behavior only — no dependency on class names, component structure, or DOM hierarchy.

Tests cover:
- `astro build` exits with zero
- Each section renders with its expected heading (in Spanish)
- Caso de estudio stages appear in order (Estrategia → Diseño → Build de validación → Evolución)
- Servicios section lists all four entry points with correct labels (in Spanish)
- Llamada a la acción final is present and clickable
- Page has no horizontal overflow at 375px and 1440px viewport widths
- No broken images or links (all `<img>` tags have working `src`)
- Anchor links scroll to correct section targets
- Full scroll flow: Hero → Caso de estudio → Servicios → Llamada a la acción final reachable via anchor links with no broken navigation or scroll dead zones

Narrative quality (comprehension, pacing, clarity) is validated manually or through heuristic review — not enforced as hard acceptance criteria.

This suite serves as the template for all future E2E tests in the repo.

## Acceptance criteria

- [ ] Playwright is installed and configured
- [ ] `npm run test:e2e` (or equivalent script) runs the suite
- [ ] `astro build` exits with zero
- [ ] Each section renders with its expected heading (in Spanish)
- [ ] Caso de estudio stages appear in order
- [ ] All four Servicios labels are present (in Spanish)
- [ ] Llamada a la acción final is clickable
- [ ] No horizontal overflow at 375px and 1440px
- [ ] No broken images or links
- [ ] Anchor links scroll to correct section targets
- [ ] Tests assert external behavior only — no class names or DOM structure
- [ ] Full scroll sequence Hero → Caso de estudio → Servicios → Llamada a la acción final completes without errors (all anchor links land on correct sections, no dead zones between sections)

## Blocked by

- `.scratch/product-engineer-portfolio/issues/01-foundation-and-content-shell.md`
