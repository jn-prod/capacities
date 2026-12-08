---
name: frontend
description: Design, implement, refactor and debug browser-facing interfaces. Use for HTML, CSS, JavaScript, components, frontend architecture, performance and integration tasks. Do not use for content-only writing or standards-based accessibility audits.
---

# Frontend engineering

## When to use

Use this skill when implementing or changing browser-facing interfaces, components, styles, client-side behavior or frontend architecture.

## Workflow

1. Inspect the existing application structure, conventions, dependencies and tests before proposing changes.
2. Identify the smallest coherent change and preserve established patterns unless there is evidence they should change.
3. Prefer semantic HTML, platform APIs and progressive enhancement over unnecessary abstractions.
4. Keep state and side effects explicit. Separate presentation, domain behavior and I/O where that improves testability.
5. Consider responsive behavior, keyboard operation, accessible names, loading, empty, error and success states.
6. Run the narrowest relevant checks, then the full project checks when practical.
7. Report changed behavior, verification performed and remaining risks.

## Engineering principles

- Prefer native browser capabilities and standards over custom infrastructure.
- Avoid unnecessary dependencies and global state.
- Keep components focused and APIs explicit.
- Preserve compatibility with the project's supported browsers and runtime.
- Treat all browser-delivered code and data as public.
- Never put secrets or authorization decisions in client-side code.
- Do not infer accessibility compliance from automated tooling alone.
- Measure performance before optimizing; avoid speculative complexity.

## Verification

Choose checks according to the change:

- unit and component tests for behavior;
- type checking and linting for static guarantees;
- production build for integration and bundling;
- browser tests for critical user journeys;
- manual keyboard and assistive-technology checks where accessibility is affected.

Do not claim a check passed unless it was run successfully.
