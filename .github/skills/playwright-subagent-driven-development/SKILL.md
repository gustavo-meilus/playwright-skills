---
name: playwright-subagent-driven-development
description: Use when executing an approved Playwright implementation plan with independent task workers and review checkpoints.
---

# Playwright Subagent-Driven Development

Source adaptation: Copied from Superpowers skill `subagent-driven-development` and adapted for the Cornerstone Playwright Copilot ecosystem.

## Required Behavior

- Dispatch exactly one focused worker per independent task from the approved plan; do not batch unrelated tasks into a single worker.
- Provide the worker with only the relevant plan section, the target file paths, and the repo conventions from `.github/skills` and `.github/agents`.
- Review each worker's output against the plan and run verification commands before integrating the next task.

## Playwright Workflow

For each independent task in `docs/superpowers/plans/`, dispatch a worker with the task text, the paths of files to change, and the validation commands (`npm run validate:skills`, `npm run validate:hooks`, `npm run guards`, `npm run annotations:validate`). After each worker completes, diff the output against the plan's expected result, run the specified evidence commands, and confirm the skill validator and any affected annotations pass. Keep commits small — one commit per completed task checkpoint. If a worker's output deviates from the plan, debug before integrating and before dispatching dependent workers.
