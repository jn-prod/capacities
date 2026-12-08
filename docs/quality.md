# Skill quality

A skill is ready to distribute only when it passes the following review.

## Activation

- The description identifies concrete user intents and tasks.
- The skill is not activated for unrelated or adjacent tasks.
- Overlap with other skills is explicit and resolved.

## Instructions

- The procedure is actionable, ordered and proportionate.
- Facts, assumptions and uncertain interpretations are distinguished.
- Constraints are explicit and do not conflict with higher-priority instructions.
- The skill does not claim capabilities the agent may not have.

## Portability

- The skill contains all execution-time references and assets.
- Links stay within the skill or target stable external sources.
- No private user, project or employer context is embedded.
- No secrets, tokens, local absolute paths or personal usage metadata are present.

## Verification

- Frontmatter matches the Agent Skills specification.
- Local links resolve.
- Scripts have documented inputs, outputs and failure modes.
- Tests cover important behavior and failure paths.
- Packaging produces a self-contained directory.
