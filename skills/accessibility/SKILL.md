---
name: accessibility
description: Audit and improve web accessibility against international standards, using WCAG as the default normative framework. Use for accessibility work when French RGAA-specific regulatory scope does not apply.
---

# Web accessibility — WCAG

## When to use

Use this skill for international accessibility work and as the default when no jurisdiction-specific framework has been identified. Use the separate `rgaa` skill when the project falls within the scope of the French RGAA or the user explicitly requests an RGAA assessment.

Do not select a standard based only on the language of the conversation. Determine the applicable jurisdiction, product obligations and requested conformance target first.

## Principles

- Aim for interfaces that are perceivable, operable, understandable and robust.
- Prefer native semantic HTML before adding ARIA roles or custom behavior.
- Preserve functionality, information and relationships across access modes.
- Do not infer conformance from an automated score or the absence of tool errors.
- Distinguish normative requirements, recommended techniques, observations and assumptions.
- Verify the WCAG version and conformance target applicable to the project before making a claim.

## Normative references

Use primary W3C sources and verify the current version:

- WCAG standards and guidelines: https://www.w3.org/WAI/standards-guidelines/wcag/
- WCAG 2.2 Recommendation: https://www.w3.org/TR/WCAG22/
- Understanding WCAG 2.2: https://www.w3.org/WAI/WCAG22/Understanding/
- WCAG techniques: https://www.w3.org/WAI/WCAG22/Techniques/
- WAI-ARIA: https://www.w3.org/TR/wai-aria/
- WAI-ARIA Authoring Practices Guide: https://www.w3.org/WAI/ARIA/apg/

Do not present an advisory technique as a normative success criterion. Cite the exact criterion, version and source when answering a standards question. If sources do not settle an interpretation, state the uncertainty.

## Assessment workflow

1. **Establish scope**: identify pages, journeys, components, interactive states, content and relevant technologies. Confirm the jurisdiction, standard version and conformance target.
2. **Understand use**: identify expected interactions and information. Consider keyboard, screen readers, zoom, motion preferences and different input methods.
3. **Inspect structure**: review headings, landmarks, language, reading order, lists, tables, accessible names and programmatic relationships.
4. **Inspect interaction**: review keyboard access, focus order and visibility, activation, state management, dynamic announcements and keyboard traps.
5. **Inspect presentation**: review contrast, resizing, reflow, spacing, information visibility and reliance on color or motion.
6. **Test real journeys**: complete key tasks using keyboard alone and, where appropriate, screen readers and high zoom.
7. **Record findings**: document context, reproduction steps, observed result, expected result, user impact and applicable reference.
8. **Fix and retest**: verify initial, intermediate, error and success states, as well as regressions.

## Semantic HTML and accessible names

- Choose HTML elements according to their function: links navigate, buttons perform actions and native fields accept input.
- Structure pages with a logical heading hierarchy and identifiable landmarks.
- Give every control an accessible name that communicates its function and context.
- Associate labels explicitly with fields. Instructions and errors must be identifiable and programmatically associated with the relevant field.
- Provide text alternatives according to the function of an image: informative, decorative or functional.
- Never use a placeholder as the only label.
- Use ARIA only when native HTML is insufficient. An ARIA role does not provide keyboard behavior, focus management or state handling by itself.

## Keyboard and focus

- Make every function operable without a pointer.
- Preserve native keyboard conventions wherever possible.
- Keep tab order consistent with reading order and visual order.
- Make focus visible and prevent fixed or overlaid content from obscuring it.
- Do not create keyboard traps. Provide an obvious exit from components that temporarily manage focus.
- For composite widgets, limit tab stops and implement the expected commands for the chosen interaction pattern.
- After navigation or interface updates, move or preserve focus predictably.

## Interactive components and ARIA

- Prefer native HTML controls: they already provide much of the keyboard behavior and assistive-technology exposure.
- For custom components, define role, name, state, properties, keyboard behavior and focus management explicitly.
- Follow the matching WAI-ARIA APG interaction pattern instead of inventing one.
- Keep state attributes (such as `aria-expanded`, `aria-selected` and `aria-checked`) synchronized with the actual interface state.
- Do not use positive `tabindex` values. Prefer native mechanisms or `tabindex="0"` / `"-1"` where appropriate.
- Never apply an ARIA role that contradicts native semantics.

## Forms and messages

- Provide a visible label and accessible name for every field.
- Explain required fields and expected formats before input.
- Identify errors in text, explain how to fix them and associate messages with the relevant field.
- Never communicate an error through color alone.
- Preserve entered values after errors where possible.
- Announce important feedback and dynamic updates without excessive announcements.
- Do not move focus unexpectedly.

## Content and presentation

- Provide text alternatives that convey useful information or function without unnecessarily describing decorative content.
- Provide captions and other media alternatives according to applicable requirements.
- Ensure sufficient text and interface-component contrast for the target standard.
- Do not convey information through color, shape, position, sound or motion alone.
- Support zoom and reflow without loss of information or functionality.
- Respect reduced-motion preferences and avoid motion that may cause discomfort.
- Use understandable language and identify relevant changes of language.

## Testing

Combine complementary methods:

- DOM inspection and review of accessible names, roles and states.
- Complete keyboard navigation and visible-focus checks.
- Screen-reader testing relevant to the target platforms.
- Zoom and reflow testing.
- Automated tools (for example axe-core) to detect some recurring issues.
- Manual tests guided by the applicable WCAG success criteria.

Automated tools cannot detect every barrier. They do not replace human analysis, keyboard testing or assistive-technology testing. A successful test in one browser or screen reader does not establish overall conformance.

## Audit report

For each finding, provide:

- **Reference**: standard, version, success criterion and source, when determined.
- **Affected element**: page, component and state.
- **Reproduction**: prerequisites and precise steps.
- **Observation**: actual behavior without extrapolation.
- **Expected behavior**: the accessibility outcome required.
- **Impact**: affected task or information and relevant usage patterns, without unsupported generalization.
- **Proposed fix**: semantic and behavioral solution, preferring native HTML.
- **Verification**: tests to repeat after correction.

Do not assign an overall conformance level based on a partial sample. Separate established failures, risks requiring investigation and improvement recommendations.
