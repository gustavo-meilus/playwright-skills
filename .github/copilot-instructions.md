# Cornerstone Playwright Copilot Instructions

Use this repo as a Copilot CLI ecosystem for Playwright test generation, healing, annotation, review, and coverage analysis.

Primary workflow:

1. Use `playwright-controller` for routing.
2. Use `cornerstone-startup` and `playwright-setup-map` before generation or healing.
3. Generate one scenario at a time with `playwright-generate-scenario`.
4. Heal one failing test at a time with `playwright-heal-failure`.
5. Run annotation validation, spec review, quality review, and evidence reporting before completion.

Rules:

- Prefer Playwright user-facing locators: role, label, text, placeholder, alt text, title, and test id.
- Prefer auto-retrying Playwright assertions.
- Do not use `page.waitForTimeout`.
- Do not use `waitUntil: 'networkidle'`.
- Do not heal by adding `test.skip` or `test.fixme` without explicit human approval.
- Do not silently weaken assertions or update specs when user-visible behavior changed.
- If app behavior and spec disagree, stop and ask whether this is intended behavior or regression.

Evidence format:

```md
## Done Evidence

Task:
Spec:
Tests changed:
Commands:
Result:
Spec review:
Quality review:
Annotation review:
Risks:
Follow-ups:
```
