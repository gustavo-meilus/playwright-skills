---
name: playwright-verification-before-completion
description: Require fresh command evidence before claiming Playwright generation, healing, annotation, or review work is complete.
---

# Playwright Verification Before Completion

Source adaptation: Copied from Superpowers skill `verification-before-completion` and adapted for the Cornerstone Playwright Copilot ecosystem.

Before completion, run the strongest available focused command.

Minimum evidence:

- focused Playwright command result, if target app exists
- `npm test` after any logic change
- `npm run typecheck` after TypeScript changes
- `npm run validate:skills` after skill file edits
- `npm run validate:hooks` after hook file edits
- `npm run guards` after test edits
- `npm run annotations:validate` after annotation edits
- spec review result
- quality review result

Report commands exactly. Do not claim completion without fresh evidence.

Template:

- Use `references/evidence-template.md` to record final verification evidence.
