---
name: playwright-receiving-code-review
description: Use when applying review feedback on Playwright skills, agents, tests, hooks, guards, or docs.
---

# Playwright Receiving Code Review

Source adaptation: Copied from Superpowers skill `receiving-code-review` and adapted for the Cornerstone Playwright Copilot ecosystem.

## Required Behavior

- Treat each piece of review feedback as a hypothesis to verify rather than a directive to execute blindly; confirm the technical claim before changing code.
- Fix root causes, not symptoms; do not suppress a validator, guard, or annotation warning without understanding why it fires.
- Keep unrelated changes out of the review iteration and add or adjust tests when the review reveals missing coverage.

## Playwright Workflow

For each review comment on a skill file, agent, hook, guard, or doc: read the referenced lines in context, confirm whether the reviewer's technical claim is accurate against the Cornerstone Playwright Copilot conventions and official Playwright docs, then apply the fix if correct or note the disagreement with evidence. After all fixes, rerun `npm test`, `npm run validate:skills`, `npm run validate:hooks`, `npm run guards`, and `npm run annotations:validate`. Record fresh command output in `references/evidence-template.md` and share updated evidence with the reviewer before closing the review cycle.
