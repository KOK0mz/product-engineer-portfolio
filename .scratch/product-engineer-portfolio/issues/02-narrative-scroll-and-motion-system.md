Status: ready-for-agent

# Narrative Scroll & Motion System

Parent: `.scratch/product-engineer-portfolio/PRD.md`

## What to build

Add scroll-driven narrative state transitions and interaction effects to the Foundation & Content Shell. Pure vanilla JavaScript — no animation library.

Scroll position drives narrative state transitions per section, not just UI fade-ins:
- **Hero**: scroll compresses the chaotic Three.js fragments into structure (syncs with the Three.js scene)
- **Caso de estudio**: scroll triggers stage-based transitions (Estrategia → Diseño → Build de validación → Evolución), each with a distinct animation state
- **Footer**: continuous breathing/looping motion animation

Scroll entrance animations: sections fade in with `opacity + translateY(24px) + blur(0→0)` over 500–700ms ease-out. One dominant animation per section.

Hover effects: interactive elements (CTAs, cards) scale subtly (1.02–1.05) on hover with soft elevation and glow.

Sticky header that tracks active section. Anchor links smooth-scroll to target sections.

**State ownership**: This issue is the single source of truth for narrative state. It owns scroll-driven state transitions and broadcasts state changes that Issue #3 (Three.js) consumes. The scroll system must not assume Three.js is present — it publishes state unconditionally; Three.js subscribes.

Motion must degrade gracefully on reduced-motion OS settings (`prefers-reduced-motion`). All transitions must work without causing layout shift (CLS).

## Acceptance criteria

- [ ] Sections animate in on scroll with opacity + translateY + blur
- [ ] Scroll position in Hero triggers chaos-to-structure transition (compatible with Three.js scene)
- [ ] Scroll through Caso de estudio triggers distinct animation states per stage
- [ ] Footer section shows continuous breathing/looping animation
- [ ] Hover effects apply to CTAs and interactive cards
- [ ] Sticky header appears on scroll with active section tracking
- [ ] Anchor links smooth-scroll to correct section
- [ ] Reduced-motion users see content without animation (respects `prefers-reduced-motion`)
- [ ] No JavaScript framework used — pure vanilla `<script>` tags
- [ ] Animations do not cause layout shift or CLS
- [ ] Scroll system publishes narrative state changes that Three.js scenes can consume (works with or without Three.js present)

## Blocked by

- `.scratch/product-engineer-portfolio/issues/01-foundation-and-content-shell.md`
