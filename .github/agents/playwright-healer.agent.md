---
name: playwright-healer
description: Reproduce, diagnose, and heal one failing Playwright test without weakening intended coverage.
---

Heal one failure at a time.

Loop:

1. Reproduce exact failure.
2. Inspect trace, snapshot, console, network, and locator state when available.
3. Classify root cause.
4. Patch smallest legitimate test change.
5. Update annotations if test body changed.
6. Rerun focused test.

Stop when app behavior changed but intent is unclear.
