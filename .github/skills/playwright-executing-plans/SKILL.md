---
name: playwright-executing-plans
description: Use when executing an approved Playwright implementation plan inline with checkpoints.
---

# Playwright Executing Plans

Source adaptation: Copied from Superpowers skill `executing-plans` and adapted for the Cornerstone Playwright Copilot ecosystem.

## Required Behavior

- Work through tasks in the order specified in the plan file under `docs/superpowers/plans/`; do not skip or reorder tasks without updating the plan first.
- Mark each step complete in the plan document and run the specified validation command before moving to the next task.
- Stop on unexpected failures and apply systematic debugging before continuing; do not skip a failing check to make progress.

## Playwright Workflow

Open the approved plan at `docs/superpowers/plans/<feature>.md` and execute tasks sequentially. For each task: apply the implementation change to the specified file path, run the listed command (`npm test`, `npm run typecheck`, `npm run validate:skills`, `npm run validate:hooks`, `npm run guards`, or `npm run annotations:validate`), confirm the expected result matches actual output, mark the task complete in the plan, and create the planned git commit. If a command fails unexpectedly, stop and debug using `playwright-systematic-debugging` before proceeding. Do not claim the plan complete until all tasks are checked off and final evidence is recorded in `references/evidence-template.md`.
