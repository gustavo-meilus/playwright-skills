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
