# AGENTS.md — AI Factory

## Mission

This repository is a frontend engineering harness for AI agents. It contains focused skills, a reference design system and factory-side tooling for validating and packaging those skills.

It is not a consumer project. Do not introduce application-specific business logic, personal context, user memory, secrets or private project references into distributable skills.

## Principles

- Write repository documentation and skill instructions in English.
- Respond in the language requested by the user; preserve the intended language of generated artifacts.
- Respect DRY, KISS and established platform and ecosystem standards.
- Prefer atomic, portable, explicit and testable skills.
- Keep execution-time dependencies inside the skill that consumes them.
- Keep design-system decisions in the design contract and canonical Sass sources.
- Distinguish instructions, references, scripts, assets and factory tooling.
- Do not claim a check succeeded unless it was executed.

## Architecture

- `skills/<name>/SKILL.md`: source of a skill.
- `skills/<name>/references/`: detailed, skill-local guidance.
- `skills/<name>/scripts/`: executable helpers required by that skill.
- `skills/<name>/assets/<kind>/`: static resources grouped by purpose, for example `styles/`, `specimens/`, `images/` or `templates/`.
- `skills/design/assets/styles/`: canonical reference Sass implementation.
- `templates/`: authoring templates.
- `scripts/`: factory validation, lint and packaging.
- `tests/`: tests for factory tooling and contracts.
- `ARCHITECTURE.md`: repository architecture and boundaries.

Use lowercase, descriptive names for asset-kind directories. Keep assets inside the skill that consumes them. Do not add empty or speculative directories.

## Workflow

Before changing a skill:

1. Read its `SKILL.md` and every resource it references.
2. Check that activation triggers are precise and distinct from other skills.
3. Keep references and assets self-contained and local to the skill.
4. Identify affected scripts, tests and documentation.
5. Update the contract and implementation together when behavior changes.

Before distributing:

1. Run `pnpm validate`.
2. Run `pnpm lint`.
3. Run `pnpm test`.
4. Run `pnpm package`.
5. Inspect the contents of `dist/skills/`.
