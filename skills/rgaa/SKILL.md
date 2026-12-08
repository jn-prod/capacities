---
name: rgaa
description: Audit and improve web accessibility against the French RGAA framework. Use when a project is subject to French accessibility obligations or the user explicitly requests an RGAA assessment.
---

# French web accessibility — RGAA

## When to use

Use this skill when the project falls within the scope of the French accessibility framework or the user explicitly requests an RGAA audit. This skill is jurisdiction-specific.

For international accessibility work without an applicable French RGAA obligation, use the `accessibility` skill and its WCAG-first guidance. Do not select RGAA merely because the conversation is in French.

## Normative framework

- Official RGAA portal: https://accessibilite.numerique.gouv.fr/
- Official French legal framework and applicable decrees: verify the current texts on https://www.legifrance.gouv.fr/
- WCAG standards and guidelines: https://www.w3.org/WAI/standards-guidelines/wcag/

The RGAA is the applicable assessment framework for an RGAA audit. WCAG provides the international foundation and supporting context; it is not a substitute for checking the RGAA criteria and tests.

Before an assessment, identify the applicable RGAA version, scope, exemptions and conformance requirements. Do not assume that a WCAG technique or success criterion maps directly to an RGAA test. Verify the mapping in the relevant RGAA version.

## Local reference material

- [RGAA criteria and tests](references/criteria.md)
- [RGAA glossary](references/glossary.md)
- [RGAA interpretation notes](references/interpretations.md)

The criteria and glossary files are French-language source snapshots. Preserve their normative wording when consulting them. Verify the current official version before relying on a snapshot for a compliance conclusion.

## Assessment workflow

1. **Establish the legal and technical scope**: identify the service, responsible organization, applicable obligations, RGAA version, sample and exemptions.
2. **Understand the service**: identify user journeys, page types, content, technologies and interactive states.
3. **Apply the RGAA test methodology**: follow the official criterion and test as written for the selected version.
4. **Inspect real behavior**: combine source inspection, keyboard use, assistive-technology testing, zoom and responsive reflow.
5. **Record evidence**: document the tested page, element, state, procedure, observed result and the exact criterion/test.
6. **Handle exemptions carefully**: record the legal basis, scope, justification and any required alternative.
7. **Fix and retest**: verify the same test and relevant neighboring states after remediation.
8. **Report the outcome**: distinguish non-conformities, derogations, non-applicable tests and improvement recommendations.

## Interpretation notes

The local interpretation file contains practitioner notes, not official RGAA requirements. Treat each note according to its source and date. When a note conflicts with the official RGAA text, the applicable official framework takes precedence. If the official sources do not settle a case, state the ambiguity and document the reasoning rather than presenting an interpretation as a rule.

## Audit report

For each finding, provide:

- **Reference**: RGAA version, criterion and test number.
- **Affected element**: page, component and state.
- **Reproduction**: prerequisites and precise steps.
- **Observation**: actual behavior and evidence.
- **Expected behavior**: the RGAA test requirement.
- **Impact**: affected task or information, without unsupported generalization.
- **Proposed fix**: semantic and behavioral solution, preferring native HTML.
- **Verification**: the test and states to repeat after correction.

Do not infer an overall compliance rate from an incomplete sample. Separate established non-conformities, derogations, non-applicable tests and risks requiring further investigation.
