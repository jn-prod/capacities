---
name: design
description: Apply, audit and evolve a documented design system, including foundations, semantic tokens, reusable components, patterns and Sass implementation. Use when frontend work requires a consistent visual or interaction contract.
---

# Design system

## Scope

This skill provides a reference design-system contract and implementation. It helps agents reason about foundations, tokens, component responsibilities and visual consistency. The included theme is an example, not a universal prescription; adapt brand-level values to the consuming product.

## Sources of truth

- [Design contract](contract.md): foundations, visual rules, tokens and component conventions.
- [Canonical Sass entry point](assets/styles/styles.scss): implementation of tokens and styles.
- [Gallery template](assets/index.template.html) and [gallery specimen](assets/specimens/default.html): visual verification fixtures.

Read only the sections and files relevant to the requested change.

## Workflow

1. Identify the affected foundation, token, component or pattern.
2. Read the corresponding contract section and inspect its Sass implementation.
3. Search existing consumers and specimens before adding or changing a rule.
4. Prefer semantic tokens and existing primitives over local values or duplicated components.
5. Update the contract and implementation together when the intended behavior changes.
6. Update or add a specimen when it improves verification.
7. Run `pnpm design:check`; use `pnpm design:capture` when visual inspection is needed.
8. Report the exact contract and implementation changes, plus checks performed.

The `design:check` and `design:capture` commands are factory-side verification tools. They are not part of the distributed skill's runtime contract; consumers do not need this repository or its package scripts to use the skill.

## Constraints

- Do not invent a second source of truth for tokens or component behavior.
- Do not copy values from screenshots; inspect canonical source files.
- Keep experiments separate from accepted rules until the contract is updated.
- Do not claim visual alignment without inspecting the relevant output.
- Treat the reference theme as an example; make product-specific decisions explicit.

## Resources

Detailed implementation and examples are kept in the skill's `assets/` and `scripts/` directories. They are distributed with this skill so it remains usable without the factory repository.
