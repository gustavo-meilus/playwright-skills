# Versioning

## Policy Versioning

Use semantic policy versioning.

- MAJOR: new blockers, stricter blocker behavior, breaking schema changes
- MINOR: new warnings, advisory rules, non-blocking checks
- PATCH: wording fixes, source refreshes, typo fixes, non-behavioral updates

## Upgrade Posture

Consuming repositories may allow automatic patch and minor update proposals. Major upgrades require manual approval because they may introduce blockers or invalidate exceptions.

## Package Contents

The upstream policy package ships only canonical files:

- `skills/playwright/SKILL.md`
- `skills/playwright-review/SKILL.md`
- `CORE_RULES.md`
- `TEAM_PRACTICES.md`
- `EXCEPTIONS.md`
- `SCHEMA.md`
- `PROJECTION_CONTRACT.md`
- `VERSIONING.md`
