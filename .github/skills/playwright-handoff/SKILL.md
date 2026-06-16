---
name: playwright-handoff
description: Use when handing a Playwright skill, test, hook, or agent task to another agent or future session.
---

# Playwright Handoff

Source adaptation: Copied from Matt Pocock skill `handoff` and adapted for the Cornerstone Playwright Copilot ecosystem.

## Use When

- When a Playwright skill, hook, or agent implementation is partially complete and needs to continue in a new session or with a different agent.
- When passing a failing test investigation to another team member or agent and all context — traces, hypotheses tried, commands run — must be preserved.
- When a multi-stage workflow (planning, generation, healing, annotation, review, verification) is interrupted mid-stage and the next agent must pick up without re-deriving context.

## Playwright Adaptation

Capture and write out the following in a structured handoff note: the objective (what workflow stage and outcome was targeted), the current repo state (branch, uncommitted changes, last passing test run), every file changed or created during the session (paths relative to repo root), the exact commands already run and their outcomes (pass/fail/error output), the outstanding decisions or open questions that were not resolved, the source docs consulted (e.g., `docs/agents/cornerstone-playwright.md`, specific skill files under `.github/skills`), and the exact next command the receiving agent should run to continue. Include any Playwright trace paths or validator output snippets that are load-bearing evidence. The handoff note should be self-contained enough that a cold-start agent requires no additional context gathering before acting.
