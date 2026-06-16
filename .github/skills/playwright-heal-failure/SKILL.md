---
name: playwright-heal-failure
description: Reproduce and heal one failing Playwright test without weakening intended coverage.
---

# Playwright Heal Failure

Inputs:

- failing test path
- failing command and output
- spec/plan context
- trace, screenshot, video, console, or network evidence if available

Loop:

1. Reproduce exact failure.
2. Classify root cause.
3. Patch one issue.
4. Update annotations if test body changed.
5. Rerun focused command.
6. Run spec review and quality review.

Stop if behavior changed and product intent is unclear.

Template:

- Use `references/healing-packet-template.md` to capture failure evidence, root cause, patch, and verification.
