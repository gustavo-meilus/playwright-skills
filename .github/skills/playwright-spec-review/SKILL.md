---
name: playwright-spec-review
description: Review a generated or healed Playwright test against its spec, PRD, plan, or intended user behavior.
---

# Playwright Spec Review

Pass criteria:

- scenario matches requested behavior
- steps are present and ordered correctly
- assertions prove user-visible results
- no intended behavior was removed or weakened
- app-vs-spec mismatches are explicit

Return pass/fail and findings with file/line references when possible.

Template:

- Use `references/spec-review-template.md` for review output.
