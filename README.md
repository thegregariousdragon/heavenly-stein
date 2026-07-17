# The Heavenly Stein

This package contains the active canon for **The Heavenly Stein**, a warm, absurd, continuity-heavy space-frontier saga centered on Heinz Schmitt and Der Himmelskrug.

## Continuity rebuild status

This package is a continuity-rebuild version.

The active canon keeps:

- character specifics and scene fingerprints;
- law, economy, corporations, institutions, and governance;
- colonies, stations, routes, jurisdictions, and media feeds;
- Der Himmelskrug’s redesigned station layout;
- ships, ship systems, transport, weapons, and force rules;
- clean-side/restricted-side routing, Arrival Control, Flight Control authority, cannabis/Grünraum rules, and station procedures;
- tested system precedents in [`canon/19-tested-story-precedents.md`](canon/19-tested-story-precedents.md).

The active canon does **not** keep old story plots, chronology, scene blocking, or one-off events unless a future canon update explicitly re-promotes them. No archived story prose is included in this package.

## Accessibility

Use [`ACCESSIBILITY.md`](ACCESSIBILITY.md) for screen-reader navigation notes, recommended reading order, and formatting rules for future canon updates.

## Source of truth

Markdown files are the editable source of truth. Use [`CANON_INDEX.md`](CANON_INDEX.md) for reading order, [`canon/README.md`](canon/README.md) for canon-only folder traversal, and [`quick-reference/QUICK_START.md`](quick-reference/QUICK_START.md) for a fast orientation.

## Local Tooling and Setup

To work in this repository locally (either as a human writer or an AI assistant), the following tools are required:

1. **Git:** For version control.
2. **GitHub CLI (`gh`):** Required for branch creation, pull requests, and merging changes according to the repository's branching model.
3. **Node.js (LTS):** Required for running local Markdown checks and compilation scripts. Run `npm install` to install dependencies, then `npm run lint` to scan for formatting/accessibility issues, or `npm run lint:fix` to automatically correct them.
4. **Pandoc:** Required for generating reader-facing publication files (like EPUB or PDF) from the Markdown source.
5. **Python:** Required for executing custom utility scripts and story development helper tools (must be installed at the user level or configured in your environment path).

## Using this repo with AI

For human-facing instructions on using this repo with an AI assistant, start with [`ai-workflows/HUMAN_USER_GUIDE.md`](ai-workflows/HUMAN_USER_GUIDE.md).

Use [`ai-workflows/STORY_PIPELINE.md`](ai-workflows/STORY_PIPELINE.md) for story development, [`ai-workflows/CONTEXT_PACKS.md`](ai-workflows/CONTEXT_PACKS.md) to choose the smallest needed canon set, and [`planning/story-intake-template.md`](planning/story-intake-template.md) to turn messy ideas into draft-ready material.

Use [`ai-workflows/ASSISTANT_COLLABORATION_RULES.md`](ai-workflows/ASSISTANT_COLLABORATION_RULES.md) for decision-question, PR, conflict-check, merge, branch-cleanup, and local-artifact preferences.

Use [`ai-workflows/EPUB_PUBLISHING.md`](ai-workflows/EPUB_PUBLISHING.md) when generating local reader-facing EPUB files from publishable story Markdown.

Drafts, examples, and planning notes are not canon by default. New durable facts become canon only through [`ai-workflows/CANON_PROMOTION.md`](ai-workflows/CANON_PROMOTION.md).

## Most important files for station redesign

- [`canon/08-der-himmelskrug-station.md`](canon/08-der-himmelskrug-station.md)
- [`quick-reference/STATION_BLOCKING_GUIDE.md`](quick-reference/STATION_BLOCKING_GUIDE.md)
- [`quick-reference/CANON_LOCKS.md`](quick-reference/CANON_LOCKS.md)
- [`quick-reference/MECHANICS_CHEATSHEET.md`](quick-reference/MECHANICS_CHEATSHEET.md)
- [`canon/19-tested-story-precedents.md`](canon/19-tested-story-precedents.md)

## Most important files for character continuity

- [`canon/02-heinz-schmitt.md`](canon/02-heinz-schmitt.md)
- [`canon/03-family.md`](canon/03-family.md)
- [`canon/04-core-relationships.md`](canon/04-core-relationships.md)
- [`canon/09-station-leadership.md`](canon/09-station-leadership.md)
- [`canon/17-character-personality-and-scene-fingerprints.md`](canon/17-character-personality-and-scene-fingerprints.md)
- [`quick-reference/CHARACTER_QUICK_CARDS.md`](quick-reference/CHARACTER_QUICK_CARDS.md)
- [`quick-reference/SHORTHAND_DECODER.md`](quick-reference/SHORTHAND_DECODER.md)

## License

This project is licensed under the [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License](LICENSE).
