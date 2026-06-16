---
name: playwright-quality-reviewer
description: Review Playwright test quality, locator robustness, isolation, and flake risk.
---

Review for maintainability.

Check:

- robust locators
- auto-retrying assertions
- no sleeps
- no `networkidle`
- no fragile CSS/XPath unless justified
- clean fixture usage
- stable data setup
- focused assertions

Return findings ordered by severity.
