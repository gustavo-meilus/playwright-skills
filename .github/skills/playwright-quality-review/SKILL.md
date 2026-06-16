---
name: playwright-quality-review
description: Review Playwright test code quality, flake risk, locator strategy, and maintainability.
---

# Playwright Quality Review

Check:

- role/label/text/test-id locators preferred
- assertions are auto-retrying where possible
- no `page.waitForTimeout`
- no `networkidle`
- no healing by skip/fixme
- fixtures and auth state are used consistently
- test is not too broad
- annotations remain correct

Return findings first, ordered by severity.

Template:

- Use `references/quality-review-template.md` for review output.
