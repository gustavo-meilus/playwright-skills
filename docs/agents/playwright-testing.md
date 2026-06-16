# Playwright Testing Standard

Use Playwright native agents and `playwright-cli` where available. This repo adds governance: exact packets, annotations, reviews, guardrails, and evidence.

Core loop:

```text
plan -> generate -> annotate -> run -> heal -> spec review -> quality review -> evidence
```

Generation rules:

- Start from a seed test or fixture.
- Write one scenario at a time.
- Add six annotation fields.
- Use user-facing locators and retrying assertions.
- Avoid unrelated coverage.

Healing rules:

- Reproduce first.
- Fix one failure at a time.
- Do not use sleeps or `networkidle`.
- Do not skip or mark fixme as a healing shortcut.
- Stop on app-vs-spec ambiguity.
