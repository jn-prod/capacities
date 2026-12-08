# RGAA interpretation notes

Use these notes for cases that the RGAA criteria and glossary do not settle clearly, or that are easy to misread on first inspection. These are concise practitioner notes, not normative text. The official RGAA version applicable to the audit takes precedence.

## Sources and authority

Authority order: applicable RGAA text, then relevant WCAG material, then practitioner or training interpretations, then a documented case-specific decision.

| Marker | Meaning |
|---|---|
| `[RGAA]` | Explicitly stated in the RGAA source and checked against the text |
| `[A42]` | Access42 auditor training interpretation (2022, RGAA 4.1) |
| `[A42-D]` | Access42 design training interpretation (2024) |
| `[ED]` | Empreinte Digitale auditor training interpretation (2024) |
| `[Decision]` | Documented decision based on a concrete case |

A practitioner interpretation is not an official rule. Attribute it and retain its date. Agreement between sources strengthens an interpretation but does not make it normative. Recheck all dated interpretations before relying on them.

## Images (criterion 1)

- An image inside a link is assessed under the Links topic, not here. [A42]
- When several naming mechanisms are present on one image, the accessible-name computation determines the winner; confirm the result with a screen-reader test. [A42]
- `longdesc` appears in the reference but is obsolete in HTML; do not use it. [A42]
- A `figure` without the role and name expected by criterion 1.9 fails even if its caption appears correct. [A42]

## Frames (criterion 2)

- Third-party frame content may qualify for an exemption when it is outside the publisher's responsibility, but the page must provide an alternative (for example, a map address in text). [A42]

## Colors (criterion 3)

- Screen-reader-only text and `aria-current` do not satisfy criterion 3.1 by themselves: they do not help users with low vision who do not use a screen reader. Pair color with a shape or other visual cue such as bold text or an icon. [A42]
- Contrast thresholds depend on computed text size, not the size declared in the stylesheet. [A42]
- For text over an image, compare each letter with the background color closest to it rather than an average image color. [ED]
- Custom buttons, checkboxes, radio buttons and close controls fall under criterion 3.3 (3:1). Native browser control styling is not assessed in the same way. [ED] [A42-D]

## Links (criterion 6)

- The order of words matters for the visible label within the accessible name: adding words before or after can pass, while inserting words in the middle of the label fails. [ED]
- Two links with the same label pointing to different pages fail when their context does not distinguish them; permitted context is defined in the glossary. [RGAA] [A42]
- A link made only of an image still requires an alternative; surrounding context does not excuse an empty link. [ED]
- **Divergent interpretations** exist for an empty `title`: Access42 does not invalidate it, while Empreinte Digitale considers it irrelevant. Avoid producing one. Both accept a `title` identical to the label, although Empreinte Digitale considers it poor practice.
- An empty link may also be reported under criterion 10.2. [ED]
- Avoid wrapping an entire block in a link because it can create repetition and obscure heading structure, even when it does not systematically fail. [A42] [ED]

## Scripts (criterion 7)

- A link that opens a modal is the wrong element: use a button. A filter component that works with a keyboard but has no appropriate role also fails. [A42]
- An `<a>` without `href` that is handled by JavaScript should be assessed under criterion 7.1 (role and focus), not the Links topic. [A42]
- An inaccessible calendar may be acceptable if the date field accepts keyboard input and the calendar provides no additional information, such as unavailable dates. [A42]
- For ARIA or JavaScript components, testing with the baseline screen reader is required; source inspection alone is insufficient. [A42]
- A `role` on `<label>` is not allowed; it does not turn a label into a button. [A42]
- A native `input type="range"` works better on mobile than the ARIA slider pattern. [A42]

## Mandatory elements (criterion 8)

- Criterion 8.2 is assessed on generated code. Not every validator error is a failure: inspect tags, nesting, unique `id` values and duplicate attributes. [A42]
- `role="presentation"` fails on an element whose meaning matters, such as a heading. A presentation table whose text is not structured fails criterion 8.9. [A42]
- Foreign words exempt from criterion 8.7 include proper nouns, dictionary words and user-entered text. [A42]

## Structure (criterion 9)

- Missing `h1`, multiple `h1` elements or skipped levels do not fail as long as the hierarchy remains coherent. A heading visually hidden with CSS still counts. [RGAA] (glossary, "Heading")
- A `<nav>` outside a navigation region fails: `<nav>` is reserved for navigation. [RGAA]
- Only the main header and footer are assessed; `<main>` is unique and must not contain repeated page furniture. [A42]
- Any sequence of links is a list. [A42]

## Presentation (criterion 10)

- Pixel units are no longer prohibited; graphical zoom is used to assess criterion 10.4. The test often passes while usability issues may remain. [ED]
- Criterion 10.11 tests 400% zoom in a 1280px-wide viewport, not mobile use. [A42] On mobile browsers, the reference treats it as not applicable. [RGAA]
- Focus: preserve the native outline or provide a custom style with 3:1 contrast against adjacent colors. [A42] [A42-D]
- An underlined link in a text environment is not applicable to criterion 10.6. [A42]
- Criterion 10.3 does not define a "no CSS" user mode; it checks logical source order (for example, a date placed before the heading it dates fails). [A42]
- For a cookie banner, assess its first occurrence in source order, regardless of where it is displayed. [A42]

## Forms (criterion 11)

- A wrapping `<label>` without `for` and `id` fails; test 11.1.2 specifies explicit association only. [RGAA] [A42]
- A placeholder is not a label, accessible name or format hint. It may be used as a non-essential guide. If it coexists with `title`, both must be identical. [RGAA] (glossary, "Label") [A42] [A42-D] [ED]
- A label hidden without other visible text fails the visible-label requirement. A `title` or adjacent button (for example, in a search field) may be sufficient in the relevant case. [A42] [RGAA]
- The first option in a select list is not a label. [A42]
- Two `<label>` elements for the same `for` fail. [A42]
- A button may have no visible label if it has an accessible name; a field may not. [A42]
- `required` and `aria-required` do not remove the need for a visible indication. A single-field form, or a short form that identifies optional fields, is an exception. [A42]
- An error message should provide a realistic example of valid input, except for a password. [A42]
- Criterion 11.13 concerns fields about the user; `autocomplete` is expected there. [A42]

## Multimedia (criterion 4) and consultation (criterion 13)

- Caption tracks use `kind="captions"`, not `subtitles` (which is reserved for translation). [A42]
- Automatically generated captions are insufficient. [A42-D]
- Audio description is not applicable when the soundtrack has no gaps in which it could be inserted. [A42]
- Hashtags are not applicable to cryptic content when an alternative would not improve understanding. [ED]
- The YouTube player was considered compatible in 2022; verify before relying on that conclusion. [A42]

## Navigation (criterion 12)

- Tab order must be logical, not necessarily left-to-right. Typical failures include automatic focus on a form, a single-page application that does not restore focus, and off-screen menu items that remain tabbable. [A42]
- After activating "Show more", focus moves to the first newly added item. [A42]
- `tabindex` must never be greater than 0. `-1` removes an element from sequential keyboard navigation without hiding it from assistive technologies; `aria-hidden` does the reverse. [A42]
- A search engine counts as a navigation system only if it indexes all content, including legal notices. [A42]

## Audits and exemptions

- A third-party library selected and hosted by the publisher (for example, a cookie manager) is not exempt third-party content. [ED]
- Excluding a defect because content is exempt requires justification and a compensating alternative on the site. [A42]
- A sample of 10 to 15 pages should include mandatory pages and randomly selected pages. A single failure on one page makes the criterion non-compliant for the whole sample. [A42] [ED]
- **To verify**: exemption deadlines for office documents differ between sources. Read the official text before citing a date.
