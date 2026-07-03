Status: ready-for-agent

# Three.js Scenes

Parent: `.scratch/product-engineer-portfolio/PRD.md`

## What to build

Add three isolated Three.js canvases that mount into the containers prepared by the Foundation & Content Shell. Each scene is a self-contained module that initializes, renders, and disposes cleanly. Scenes are part of the storytelling system — they integrate with the narrative structure, not decorative overlays.

- **Hero — Formación de ideas**: Abstract floating fragments in chaotic initial state that self-organize into structure as the user scrolls through the Hero section. Subtle cursor response. Mounts into the Hero's prepared container.
- **Caso de estudio — Construcción del producto**: State-based morph that progresses through the four case study stages (Estrategia → Diseño → Build de validación → Evolución). Each scroll-visible stage triggers a distinct visual state with progressive UI assembly and visual maturity over time. Mounts into a container within the Caso de estudio section.
- **Footer — Continuidad**: Minimal object with slow breathing motion, no interaction, representing continuous evolution after launch. Mounts into a container in the Llamada a la acción final / footer area.

Add Three.js as a dependency. Each scene must have a fallback for WebGL-unavailable environments (graceful degradation, not a broken visual). Target 60 FPS with low-poly/abstract geometry and minimal particle usage.

**State ownership**: Issue #2 (Narrative Scroll & Motion System) is the single source of truth for scroll-driven narrative state. Three.js scenes must react to state changes broadcast by the scroll system — they must not independently manage, derive, or compete with scroll state. Each scene exposes a simple consume-state interface rather than listening to scroll events directly.

## Acceptance criteria

- [ ] Hero scene renders with floating fragments that self-organize on scroll
- [ ] Hero scene responds subtly to cursor movement
- [ ] Caso de estudio scene morphs visual state as the user scrolls through each of the four stages
- [ ] Footer scene renders with slow breathing animation
- [ ] All three scenes mount into stable selectors prepared by the Foundation issue
- [ ] All three scenes clean up on page navigation / unmount (no GPU memory leaks)
- [ ] WebGL-unavailable browsers show graceful fallback (not a blank broken canvas)
- [ ] 60 FPS maintained during all scenes
- [ ] Scenes are split into separate modules with no shared mutable state
- [ ] Three.js scenes consume state from Issue #2's scroll system, not from independent scroll listeners

## Blocked by

- `.scratch/product-engineer-portfolio/issues/01-foundation-and-content-shell.md`
- `.scratch/product-engineer-portfolio/issues/02-narrative-scroll-and-motion-system.md`
