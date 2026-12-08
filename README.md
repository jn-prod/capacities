# AI Factory

Frontend engineering harness for AI agents.

**Design. Implement. Verify. Improve.**

AI Factory combines specialist skills, a documented design-system foundation and repeatable engineering workflows for frontend work. It helps agents move from interface decisions to implementation and verification without relying on hidden project context.

## Capabilities

- **Design systems** — foundations, tokens, Sass architecture, reusable components and visual specimens.
- **Frontend engineering** — implementation practices, architecture and maintainable UI code.
- **Accessibility** — WCAG-first international guidance, with a separate RGAA skill for French regulatory scope.
- **Motion** — interaction and animation principles, including reduced-motion considerations.
- **Research and writing** — supporting skills for evidence gathering and clear technical communication.

## Principles

- Keep each skill focused, portable and explicit about when it applies.
- Follow the [Agent Skills specification](https://agentskills.io/specification).
- Prefer established platform capabilities and standards over project-specific abstractions.
- Keep design-system rules in one documented contract and one canonical implementation.
- Verify behavior and accessibility instead of inferring quality from source code alone.
- Keep consumer-project context, personal data and secrets out of distributable skills.

## Repository layout

```text
AGENTS.md
skills/                 # Agent skills and self-contained resources
templates/skill/        # Skill authoring template
scripts/                # Factory validation, lint and packaging
tests/                  # Factory tests
docs/                   # Architecture, authoring and quality guidance
.github/workflows/      # Continuous integration
```

The design skill includes its reference Sass system, contract, specimen and gallery tooling. The reference theme demonstrates one coherent implementation; consumers should adapt theme-level values to their product rather than treating example branding or typography as universal defaults.

## Work tracking

Use this repository's GitHub Issues for all persistent work tracking. Do not add TODO, PLAN or backlog files. Keep execution plans ephemeral and follow the repository's existing labels and guidance when creating issues.

## Commands

```sh
pnpm install --frozen-lockfile
pnpm validate
pnpm lint
pnpm test
pnpm design:check
pnpm package
```

The package command writes validated, self-contained skills to `dist/skills/`, which is ignored by Git. Gallery generation and capture are factory-side verification tools.

## Skill lifecycle

1. Define one capability and its activation triggers.
2. Create the skill from `templates/skill/`.
3. Keep the main instructions concise; move detail into local references.
4. Validate metadata, structure and local links.
5. Test scripts and expected behavior.
6. Package and inspect the standalone artifact.
7. Distribute only an explicitly reviewed result.

See [Architecture](ARCHITECTURE.md), [Authoring](docs/authoring.md) and [Quality](docs/quality.md).
