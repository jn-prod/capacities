# Architecture

## Purpose

AI Factory is a frontend engineering harness for AI agents. It combines specialist skills, a reference design system and factory-side tooling for validating and packaging portable skills.

The repository is the source of truth for authoring and maintaining skills. A packaged skill must remain usable without access to this repository.

## Layers

### Skills

Each directory in `skills/` owns one capability and its execution-time resources:

- `SKILL.md`: activation conditions, workflow and constraints.
- `references/`: detailed guidance loaded when relevant.
- `scripts/`: executable helpers required by that skill.
- `assets/<kind>/`: static resources grouped by purpose, such as `assets/styles/`, `assets/specimens/`, `assets/images/` or `assets/templates/`.

Use descriptive, lowercase resource-kind directories. Keep assets local to the skill that consumes them; do not create shared runtime asset locations pre-emptively. Skills must not depend on sibling skills or repository-level files at runtime.

### Accessibility standards

Accessibility guidance is split by applicable standard rather than language:

- `accessibility` is the international, WCAG-first skill. Use it by default when no French RGAA-specific regulatory context applies.
- `rgaa` is the France-specific skill. Use it when the project is in scope of the French RGAA framework or the user explicitly requests an RGAA assessment.

The language of the conversation alone does not determine the applicable standard. For a French-language project outside RGAA scope, use WCAG. For an international project, do not apply RGAA as if it were a global requirement.

The RGAA criteria and glossary snapshots are kept in French because they reproduce French normative source material. Their explanatory guidance and all repository-authored documentation are written in English. Always verify the current official version before making a compliance conclusion.

### Design system

The `design` skill contains a reference design system intended to make frontend guidance concrete:

- `contract.md` documents foundations, tokens, component responsibilities and conventions.
- `assets/styles/` contains the canonical Sass implementation.
- `assets/specimens/` contains HTML fixtures using real component classes.
- `assets/index.template.html` and `scripts/build.mjs` generate a visual gallery from those sources.

The included brand color and typography are example theme values, not universal defaults. A consuming product should adapt theme-level tokens while preserving semantic roles and component contracts where appropriate.

### Factory tooling

Repository-level `scripts/` validate skill structure, lint Markdown and package distributable artifacts. Design gallery checks and captures are development-time verification tools; they are not dependencies of a packaged design skill.

## Data flow

```text
Skill source + local references/assets
                 |
                 v
        validate / lint / test
                 |
                 v
          package artifact
                 |
                 v
       inspect and distribute
```

The gallery follows a separate path:

```text
Design contract + canonical Sass + HTML specimen
                         |
                         v
                  design:check
                         |
                         v
                 design:build
                         |
                         v
                  visual review
```

## Work tracking

GitHub Issues is the only persistent tracker for repository work. Do not keep TODO lists, implementation plans, task queues or backlogs in files, skills or generated artifacts. Execution plans are transient runtime data and must not be persisted. Before creating an issue, inspect this repository's labels and guidance and search for duplicates. Do not mirror another repository's backlog.

## Boundaries

- Do not add shared runtime directories pre-emptively.
- Do not make consumer projects dependencies of the factory.
- Do not duplicate design tokens in documentation or specimens.
- Do not treat the example theme as a universal brand system.
- Keep packaging explicit; CI verifies quality but does not publish artifacts.
