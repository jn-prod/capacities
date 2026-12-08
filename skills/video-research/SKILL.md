---
name: video-research
description: Research and analyze accessible content from a video or podcast using links, metadata, public feeds and supplied transcripts. Use when a question concerns the content of an online video or audio source.
---

# Video research

## When to use

Use this skill when a user asks about the content, claims, speakers or structure of a video or podcast.

## Workflow

1. Identify the canonical media URL and retrieve only publicly accessible metadata.
2. Separate metadata (title, channel, description, publication date) from spoken or visual content.
3. Check whether a reliable transcript or podcast feed is available. Do not infer video contents from its title or description.
4. If the media itself is inaccessible, state exactly what is available and request a transcript, excerpt or user-provided notes when needed.
5. Attribute claims to the speaker or source only when the transcript supports the attribution.
6. Preserve timestamps for quotations and verify exact wording against the supplied transcript or media.
7. Distinguish source statements from analysis and inference.

## Helper script

`scripts/video-sheet.mjs <youtube-url>` retrieves YouTube oEmbed metadata and checks for a matching public podcast episode feed. It does not download or transcribe video content.

## Constraints

- Do not bypass authentication, access controls or anti-bot protections.
- Do not use private cookies or credentials.
- Do not present descriptions, search snippets or model-generated summaries as direct evidence of spoken content.
- Do not quote without a source and, when available, a timestamp.
