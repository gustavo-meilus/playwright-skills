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

## Source Skill Workflow Mapping

The local skill copies are workflow-specific adapters, not generic user-home skill dependencies.

- `playwright-brainstorming` maps broad coverage or workflow ideas into clarified Playwright intent.
- `playwright-writing-plans` maps approved specs into exact implementation plans.
- `playwright-subagent-driven-development` maps plan execution into fresh implementer plus spec and quality review gates.
- `playwright-executing-plans` is the inline fallback when subagents are unavailable.
- `playwright-test-driven-development` and `playwright-tdd` enforce red-green-refactor for validators, hooks, and support code.
- `playwright-systematic-debugging` maps failed tests and hook failures into reproduce-first diagnosis.
- `playwright-receiving-code-review` maps review feedback into verified fixes rather than blind edits.
- `playwright-verification-before-completion` enforces fresh command evidence before completion claims.
- `playwright-cli` maps upstream browser automation commands into Cornerstone's plan, generate, heal, review, and evidence loop.

## Official Docs Alignment

Project skills follow the GitHub Copilot project skill layout: `.github/skills/<skill>/SKILL.md`, lowercase hyphenated directories, and `name` plus `description` frontmatter.

The Playwright flow follows Playwright Test Agents concepts: plan first, generate from a plan, heal failing tests, and preserve artifacts for review.

## Implementation Coverage Against `input.md`

Implemented:

- Standalone public repository for the Cornerstone Playwright Copilot ecosystem.
- `.github/agents` controller, explorer, generator, healer, spec reviewer, quality reviewer, coverage analyst, and annotation agent surfaces.
- `.github/skills` Playwright workflow skills for setup, planning, generation, healing, annotations, reviews, verification, TDD, debugging, PRD, issue slicing, architecture review, handoff, and execution discipline.
- Official Copilot hook JSON shape with local TypeScript validation.
- Guard scripts for unsafe Playwright waits, `networkidle`, and skip/fixme-only healing shortcuts.
- Annotation validation for generated Playwright tests.
- Vendored Playwright CLI skill entry point with byte-faithful upstream snapshots and local policy-safe references.
- Ponytail-style Playwright policy pack with canonical skills, rules, schema, exceptions, projection contract, versioning, generated adapters, and drift validation.

Intentionally out of scope:

- Running Playwright Test Agents directly. This repo documents and adapts the workflow but does not vendor Playwright's upstream agent runtime.
- Installing user-home Matt Pocock or Superpowers skills at runtime.
- Codemodding consumer test suites.
- Shipping consumer-side CI workflows beyond local validators and generated adapter snapshots.
- Creating real application Playwright tests; this repo provides the agentic framework and policy package.

## Runtime Dependency Rule

Project runtime must not depend on user-home skill installation.

All repository-required Copilot skills live under `.github/skills`. User-home Matt Pocock skills and Superpowers skills may inform the design process, but a fresh checkout must validate and expose the project workflow through committed repository files.

Validation command:

```powershell
npm run validate:skills
```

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
