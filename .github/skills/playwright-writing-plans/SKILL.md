---
name: playwright-writing-plans
description: Use after an approved Playwright spec and before changing code or skill files.
---

# Playwright Writing Plans

Source adaptation: Copied from Superpowers skill `writing-plans` and adapted for the Cornerstone Playwright Copilot ecosystem.

## Required Behavior

- Save the plan as a task-by-task document under `docs/superpowers/plans/` before touching any code, skill, or agent file.
- Each task must reference exact file paths, failing tests or validators to run, implementation snippets, and expected results.
- Include commit checkpoints so progress is recoverable and reviewable at each milestone.

## Playwright Workflow

After an approved spec in `docs/superpowers/specs/`, create a numbered plan file at `docs/superpowers/plans/<feature>.md`. For each task specify: the files to create or edit (absolute repo paths), the failing test, guard, validator, or annotation command that will go green, a minimal implementation snippet showing the intended change, the exact commands to run (`npm test`, `npm run validate:skills`, `npm run validate:hooks`, `npm run guards`, `npm run annotations:validate`), expected output or exit code, and a git commit checkpoint message. Do not begin implementation until the plan file is committed and approved.
