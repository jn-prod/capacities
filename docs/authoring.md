# Authoring a skill

## Scope

A skill should represent one coherent capability. Its description must state what it does and when an agent should use it. Avoid broad descriptions such as "helps with development".

## Standard layout

```text
skills/<skill-name>/
├── SKILL.md
├── references/       # Optional detailed material
├── scripts/          # Optional executable helpers
└── assets/
    ├── <kind>/       # Optional purpose-specific resources
    └── ...
```

Use descriptive, lowercase names for asset kinds. Examples include `images/`, `styles/`, `specimens/`, `templates/` and `fixtures/`. Add only the kinds a skill actually needs; do not create empty directories.

The standard does not define a shared runtime directory between skills. Keep execution-time dependencies inside the skill that uses them. Do not create shared source locations pre-emptively: duplicate a small resource when that is simpler than coupling skills.

## Frontmatter

The required fields are:

- `name`: lowercase slug matching the directory name.
- `description`: concise capability statement and activation context.

Optional fields should be added only when they help a consuming agent. Do not store usage counters, user identity, project state or runtime memory in frontmatter.

## Progressive disclosure

Keep `SKILL.md` focused on the workflow and important constraints. Move detailed reference material into `references/` and link to it from the skill. Avoid deeply nested chains of references.

## Portability

- Use relative links within the skill.
- Do not link to sibling skills, repository-level files or local machine paths.
- Do not assume the consuming agent has access to this factory repository.
- Do not require a tool, environment variable or dependency unless it is documented and necessary.
