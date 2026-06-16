---
name: playwright-zoom-out
description: Use when you need broader context before changing Playwright agents, skills, tests, hooks, or docs.
---

# Playwright Zoom Out

Source adaptation: Copied from Matt Pocock skill `zoom-out` and adapted for the Cornerstone Playwright Copilot ecosystem.

## Use When

- Before modifying any `.github/skills` or `.github/agents` file to ensure changes align with the overall testing workflow.
- When a proposed Playwright test change feels disconnected from the intended generation, healing, or annotation behavior described in `docs/agents/cornerstone-playwright.md`.
- When uncertain which skill, agent, or hook owns a responsibility and you need to map the full picture before acting.

## Playwright Adaptation

Begin by reading `input.md` for the session's objective, then `docs/agents/cornerstone-playwright.md` to understand the intended Playwright testing behavior and agent responsibilities. Next read `.github/copilot-instructions.md` for project-level conventions, and finally the specific skill or agent file under `.github/skills` or `.github/agents` that is in scope. Summarize the current end-to-end workflow — covering how specs are planned, tests are generated, failures are healed, annotations are applied, and quality is reviewed — then identify the smallest useful next action that moves the session forward without disrupting other workflow stages.
