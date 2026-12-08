---
name: motion
description: Design, prototype, implement and verify interface animation or animated media. Use when an interaction or deliverable requires intentional, synchronized or time-based movement.
---

# Motion design

## When to use

Use this skill when motion is part of the requested experience: interface transitions, feedback, animated diagrams, explainers or short-form video.

## Workflow

1. Clarify the purpose of the motion: communicate a change, preserve continuity, provide feedback or direct attention.
2. Define the sequence, timing, easing, hierarchy and final state before implementation.
3. Respect the medium's constraints: viewport, frame rate, duration, output format and safe areas.
4. Prefer CSS transitions/animations or the Web Animations API for browser experiences; choose a rendering tool only when the output requires it.
5. Keep motion understandable without relying on it to convey essential information.
6. Support reduced-motion preferences and provide a stable non-animated state.
7. Inspect key frames, interruptions, resizing, replay and the final rendered output.
8. Report the delivered artifact and any timing or rendering compromises.

## Constraints

- Motion must serve a communicative or functional purpose.
- Avoid continuous, flashing or large-area movement without a clear need.
- Do not use motion as the sole carrier of information.
- Preserve user control over playback where the medium requires it.
- Do not claim a rendered result was inspected if only the source was reviewed.

## Verification

Check the initial, intermediate and final states, reduced-motion behavior, timing, legibility and rendering at the target dimensions.
