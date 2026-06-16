---
name: playwright-verification-before-completion
description: Require fresh command evidence before claiming Playwright generation, healing, annotation, or review work is complete.
---

# Playwright Verification Before Completion

Before completion, run the strongest available focused command.

Minimum evidence:

- focused Playwright command result, if target app exists
- `npm run annotations:validate` after annotation edits
- `npm run guards` after test edits
- spec review result
- quality review result

Report commands exactly. Do not claim completion without fresh evidence.

Template:

- Use `references/evidence-template.md` to record final verification evidence.
