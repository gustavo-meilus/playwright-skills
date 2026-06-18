---
sourcePackageVersion: 0.1.0
generatedAt: 2026-06-18T00:00:00.000Z
targetHost: github-copilot
projectionTool: scripts/copilot/playwright-policy/project-policy.ts
sourceChecksums:
  skills/playwright/SKILL.md: b32a5e13f1459cd2c1daa7d903a5ac8aad987928c856748771cc8048f7bba6f5
  skills/playwright-review/SKILL.md: 7c4d19ecba23d332ce7fa2c2119f5b56c070f644b2eaf08d5c9619f02760df47
  CORE_RULES.md: 2e22df6907cb822045d638cc9f733de1dad0673a15f84bbff311c36ed36c2c3a
  TEAM_PRACTICES.md: 7bc45090ea5a7f36993624ff8260f795da980e7e1f4771c46526ed482f9b07e6
  EXCEPTIONS.md: eb1800583ed663a85879e7d68ccbd6c11671f7696c959b38fdbbb30910e79ee0
  SCHEMA.md: 0762bbb70991f0a6540054d83c5a4eabeb5924d09405dfac56c7b99f159dee4c
  PROJECTION_CONTRACT.md: f61aa3540780865ceecfe680515cddb90cbfadfbaa63581863b828935316e976
  VERSIONING.md: 08f992aa575e0324c3ce7efccc50d2e269041dee154c653daecc213a72c91fe2
---

# Playwright Policy Adapter Snapshot

Generated from `skills/playwright-policy`. Do not hand edit; update canonical files and regenerate.

## Playwright Policy Authoring Rules

- Test user-observable behavior and meaningful system boundaries.
- Keep tests isolated and independently runnable.
- Prefer resilient Playwright locators in this order: role, label/text/placeholder/alt/title, configured test id, scoped CSS, XPath by exception only.
- Use web-first locator assertions for UI state.
- Treat authentication state and artifacts as security-sensitive. Do not commit session-bearing storage state or sensitive auth artifacts.
- Prefer local locators and minimal helpers over POM or POM-equivalent indirection.

## Official Core Rules

- `CORE_RULES.md` contains checksum-tracked `PW-CORE-*` records for official Playwright guidance.
- Consumer validation warns when official-doc freshness metadata is older than 90 days.

## Playwright Policy Review Rules

- Review changed tests, fixtures, helpers, auth setup, Playwright config, and CI-relevant settings.
- Emit structured findings with severity, source, location, problem, replacement, and exceptionRule.
- Fail PR review only on blockers.
- Convert legacy non-diff findings into audit or debt candidates.

## Drift Contract

- Adapter drift is a blocker.
- Missing source package version, target host, checksum metadata, or mandatory policy sections is a blocker.
- Canonical policy files are authoritative over generated adapters.
