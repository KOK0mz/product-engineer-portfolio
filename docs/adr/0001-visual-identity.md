# Visual Identity — Design System

The portfolio positions Rodrigo Bohorquez as a Product Engineer for business owners and agency referrals. The visual identity needed to feel warm, premium, and approachable — not dark, not stark white, not corporate, not overloaded with color.

We chose a jade + salmon accent pair on a warm off-white canvas. Jade anchors the brand as primary (premium teal-green), salmon warms it as secondary (dusty pink-orange). Both accents have two values: a saturated decorative version and a darker accessible version for text/interactive use.

## Status

Accepted.

## Decisions

### Color palette

| Token | Decorative | Accessible (text/interactive) |
|---|---|---|
| Background | `#F7F5F0` | — |
| Surface | `#FFFFFF` | — |
| Primary text | `#1C1C1A` | — |
| Jade (primary accent) | `#00856A` | `#006B54` |
| Salmon (secondary accent) | `#F07A5A` | `#C95A3D` |
| Border / divider | `#E5E0D6` | — |

Jade drives buttons, links, and key highlights. Salmon appears in decorative backgrounds, hover states, and supporting elements.

### Typography

- **Headings**: Space Grotesk
- **Body**: DM Sans
- No serif or display faces — clean geometric + warm rounded sans pairing keeps the premium-but-approachable brief.

### Spacing scale

4px base unit: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96`. No CSS framework — spacing tokens defined as CSS custom properties.

## Considered Options

- **Dark theme** — rejected. Would feel too technical and narrow the audience for a business-owner-facing site.
- **Stark white minimal** — rejected. Felt sterile and cold, opposite of the intended warmth.
- **Earthy tones only** — rejected. Risked feeling rustic, not premium.
- **Loud / saturated palette** — rejected. The site targets conversion, not visual spectacle.
- **Inter as body font** — rejected in favor of DM Sans for a warmer, rounder reading experience.

## Consequences

- The palette must be applied as CSS custom properties so values can be updated in one place.
- Three.js scenes and accent colors must be coordinated — scenes should not introduce competing hues.
- Contrast ratios meet WCAG AA for all text-on-background pairs. Accessible variants of accent colors must be used for any text rendered on colored surfaces.
