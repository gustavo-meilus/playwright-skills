# Cornerstone Playwright

This standalone ecosystem adapts `cornerstone_development.md` into Playwright-specific Copilot CLI agents, skills, hooks, scripts, and docs.

Sources:

- Playwright Test Agents: https://playwright.dev/docs/test-agents
- Playwright CLI for coding agents: https://playwright.dev/docs/getting-started-cli
- Playwright CLI spec-driven testing: https://github.com/microsoft/playwright-cli/blob/main/skills/playwright-cli/references/spec-driven-testing.md
- Local source docs: `docs/cornerstone_development.md`, `docs/cornerstone_playwright.md`

The controller owns workflow correctness. Playwright tools own browser mechanics.

Required gates:

- setup map before generation or healing
- one scenario/failure per packet
- annotation validation after test edits
- spec review before quality review
- command evidence before completion

## Source Skill Adaptations

This repo includes Playwright-specific copies of selected local Matt Pocock skills and Superpowers skills under `.github/skills`.

Matt-derived skills cover zooming out, TDD, architecture review, handoff, PRD creation, issue slicing, and diagnosis.

Superpowers-derived skills cover brainstorming, writing plans, subagent-driven execution, inline plan execution, TDD, code review request/receipt, systematic debugging, and verification before completion.

## Official Docs Alignment

Project skills follow the GitHub Copilot project skill layout: `.github/skills/<skill>/SKILL.md`, lowercase hyphenated directories, and `name` plus `description` frontmatter.

The Playwright flow follows Playwright Test Agents concepts: plan first, generate from a plan, heal failing tests, and preserve artifacts for review.

## Playwright Policy Pack

The repo includes a Ponytail-style Playwright policy pack under `skills/playwright-policy`.

Canonical files:

- `skills/playwright-policy/skills/playwright/SKILL.md`
- `skills/playwright-policy/skills/playwright-review/SKILL.md`
- `skills/playwright-policy/CORE_RULES.md`
- `skills/playwright-policy/TEAM_PRACTICES.md`
- `skills/playwright-policy/EXCEPTIONS.md`
- `skills/playwright-policy/SCHEMA.md`
- `skills/playwright-policy/PROJECTION_CONTRACT.md`
- `skills/playwright-policy/VERSIONING.md`

Generated adapter snapshots live under `generated/playwright-policy`. They are committed so consumers can inspect and pin host-specific instructions, but canonical files remain authoritative.

Validation command:

```powershell
npm run validate:playwright-policy
```

Projection update command:

```powershell
npm run update:playwright-policy
```

This follows Ponytail's portability pattern: reusable behavior lives in canonical `skills/` files, host-specific files are adapters, and drift between canonical policy and adapters is a blocker.

## Playwright Policy Grounding

The policy baseline follows official Playwright guidance:

- Tests verify user-visible behavior rather than implementation details.
- Tests are isolated and independently runnable.
- Locators prefer user-facing attributes and Playwright locator APIs.
- UI assertions use web-first locator assertions.
- Authentication state is security-sensitive and must not be checked in.
- `ElementHandle` is discouraged in favor of locators and web-first assertions.
