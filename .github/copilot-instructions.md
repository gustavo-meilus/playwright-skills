# Cornerstone Playwright Copilot Instructions

Use this repo as a Copilot CLI ecosystem for Playwright test generation, healing, annotation, review, and coverage analysis.

Primary workflow:

1. Use `playwright-controller` for routing.
2. Use `cornerstone-startup` and `playwright-setup-map` before generation or healing.
3. Use `playwright-brainstorming` and `playwright-writing-plans` before multi-step workflow, agent, skill, hook, or guard changes.
4. Execute approved plans with `playwright-subagent-driven-development` or `playwright-executing-plans`.
5. Use `playwright-test-driven-development` or `playwright-tdd` for behavior protected by tests.
6. Generate one scenario at a time with `playwright-generate-scenario`.
7. Heal one failing test at a time with `playwright-heal-failure`.
8. Use the vendored `playwright-cli` skill for token-efficient browser exploration, generation, and debug-attach during planning, generation, and healing.
9. Run annotation validation, annotation quality review, spec review, quality review, and evidence reporting before completion.

Rules:

- Use `playwright-systematic-debugging` before fixing unexpected test, validator, hook, or guard failures.
- Use `playwright-requesting-code-review` before declaring substantial implementation complete.
- Use `playwright-receiving-code-review` before applying review feedback.
- Use `playwright-handoff` when a future session needs exact continuation context.
- Use the generated Playwright policy adapter at `generated/playwright-policy/github-copilot-instructions.md` for test authoring and review policy.
- Treat `skills/playwright-policy` as canonical source; do not hand-edit generated policy adapter snapshots.
- Run `npm run validate:playwright-policy` after changing policy files or generated adapters.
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

Playwright policy validation:

```powershell
npm run validate:playwright-policy
```
