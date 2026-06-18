# Projection Contract

Defines how canonical policy files are projected into consuming repository adapter files.

The upstream package ships canonical files only. Consuming repositories own projection into files such as `AGENTS.md`, `.github/copilot-instructions.md`, other host-specific instruction files, and CI workflow files.

## Adapter Snapshot Requirements

Every generated adapter snapshot must include:

```yaml
sourcePackageVersion: string
sourceChecksums:
  skills/playwright/SKILL.md: sha256
  skills/playwright-review/SKILL.md: sha256
  CORE_RULES.md: sha256
  TEAM_PRACTICES.md: sha256
  EXCEPTIONS.md: sha256
  SCHEMA.md: sha256
  PROJECTION_CONTRACT.md: sha256
  VERSIONING.md: sha256
generatedAt: ISO-8601 timestamp
targetHost: string
projectionTool: string
```

## Drift Rules

Adapter drift is a blocker. A consuming repository must fail validation when generated checksums do not match canonical files, source package version is missing, target host metadata is missing, mandatory sections are omitted, or generated snapshots contain stale hand-edited rule text.

## MVP Adapter Targets

The MVP generated snapshots target `AGENTS.md` and GitHub Copilot repository instructions. Broad multi-agent adapters are deferred.
