# Design system contract

This document describes the reference design system implemented by the `design` skill. It is a concrete baseline for frontend work, not a universal visual language. A consuming product may override brand identity, typography and layout choices while preserving semantic roles and component responsibilities.

The canonical implementation lives in `assets/styles/`. The gallery is generated from those sources and the HTML specimen; it is a verification aid, not another source of truth.

## Canonical sources

- Tokens and theme defaults: [`assets/styles/_variables.scss`](assets/styles/_variables.scss).
- Sass entry point: [`assets/styles/styles.scss`](assets/styles/styles.scss).
- Component imports: [`assets/styles/components/_index.scss`](assets/styles/components/_index.scss).
- Gallery template: [`assets/index.template.html`](assets/index.template.html).
- HTML specimen: [`assets/specimens/default.html`](assets/specimens/default.html).

Run `pnpm design:check` to compile the canonical Sass, verify required tokens and ensure specimen classes exist in the compiled stylesheet. Run `pnpm design:build` to generate the gallery.

## Design principles

### Hierarchy before decoration

Information order, typography and spacing establish comprehension. Color communicates identity, action or state; it does not compensate for weak hierarchy.

### Semantic intent

Use semantic tokens for component states and roles. Components should not depend directly on arbitrary palette indices when a semantic alias exists.

### Responsive by default

Design and verify narrow viewports first, then wider layouts. Content must remain readable and operable without relying on a single viewport size.

### Accessible interaction

Use native HTML semantics where possible. Preserve visible focus, sufficient target sizes, clear labels and meaningful states. Motion must respect reduced-motion preferences.

### Composition over duplication

A component owns its own responsibility. Domain-specific compositions should build on shared primitives instead of redefining their surfaces, controls, icons or states.

## Foundations

### Spacing

The reference theme defines a spacing scale:

- `1px`, `4px`, `8px`, `16px`, `32px`, `64px`, `128px`.

Spacing tokens are separate from typography, border thickness, control height and icon dimensions. Do not add arbitrary values to the scale to solve a one-off layout problem.

### Typography

The reference theme exposes separate tokens for body, heading and reading text, plus a base size, heading scale and line-height. A product may replace the font families and scale, but should preserve the semantic roles and verify readability at actual rendered sizes.

### Color

Global color tokens use the `--b-color-` prefix.

- `--b-color-brand`: theme-specific brand color.
- `--b-color-neutral-0` to `--b-color-neutral-100`: neutral palette.
- `--b-color-semantic-alert-0` to `--b-color-semantic-alert-100`: alert palette.
- `--b-color-semantic-info-0` to `--b-color-semantic-info-100`: information palette.
- `--b-color-semantic-{alert|info}-{background-muted|background-emphasis|border|foreground}`: semantic aliases.
- `--b-color-border`: default border alias.

The included brand value is only the default of the reference theme. Override it for a consuming product; do not infer brand identity from the reference value. Components should consume semantic aliases whenever available.

The levels `50` are the chromatic pivots. Lighter and darker levels are composed with `color-mix(in srgb, …)` against neutral endpoints.

### Controls and interaction

The reference contract exposes tokens for strong line width, control height, target size, radius, font size and disabled opacity.

- Controls share a consistent geometry and typography.
- A visible label and optional help text should be composed through the `field` pattern.
- Keyboard focus must remain visible and consistent.
- Interactive targets should meet the target-size contract where applicable.
- Disabled states must be distinguishable without relying on opacity alone.

### Motion and stacking

The system exposes semantic z-index layers for sticky content, overlays and skip links, plus fast and base motion durations. Prefer these named layers and durations over local magic numbers. Reduced-motion preferences take precedence over decorative transitions.

## Component responsibilities

Shared primitives and patterns currently include:

- `button`, `button-stack`, `control`, `field`, `tabs`, `disclosure`;
- `card`, `callout`, `quote`, `tag`;
- `avatar`, `author`, `icon`, `meta`, `meta-list`;
- `progress`, `stat`, `breadcrumb`, `navigation`, `section`, `publication-card`, `embed`.

A primitive should have one clear responsibility. Patterns may compose primitives, but should not fork their visual contract.

## Layout

Use Flexbox for one-dimensional composition and CSS Grid when the layout is genuinely two-dimensional. Choose the simplest layout model that expresses the content structure. Do not impose a blanket ban on Grid or rely on `order` to repair incorrect source order.

## Token evolution

1. Search for an existing semantic token or component before adding one.
2. Add a token only when it represents a reusable role, not a one-off value.
3. Update the canonical Sass source and this contract together.
4. Update the specimen when it improves visual verification.
5. Run `pnpm design:check` and inspect the generated gallery for visual changes.

The reference theme is intentionally small. Add components when a real use case establishes their anatomy and behavior; avoid speculative component catalogs.
