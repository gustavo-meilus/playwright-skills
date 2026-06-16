---
name: update-pw-annotations
description: Refresh Playwright test annotations after generation, healing, or test refactors.
---

# Update Playwright Annotations

Use after any Playwright test body changes.

Modes:

- patch missing fields
- full re-infer when behavior changed
- stale check for review
- field-targeted update

Do not preserve annotations that contradict actual test behavior.
