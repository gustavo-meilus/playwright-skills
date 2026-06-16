---
name: playwright-brainstorming
description: Use before designing or changing Playwright agents, skills, guards, hooks, annotations, or testing workflows.
---

# Playwright Brainstorming

Source adaptation: Copied from Superpowers skill `brainstorming` and adapted for the Cornerstone Playwright Copilot ecosystem.

## Required Behavior

- Explore `input.md`, local docs under `.github/skills`, `.github/agents`, and `docs/superpowers/specs/`, and official Playwright docs before proposing any direction.
- Ask only blocking questions; compare at least two concrete approaches with trade-offs before recommending one.
- Do not begin implementation until both the design spec and the implementation plan are explicitly approved.

## Playwright Workflow

Gather context from `input.md`, existing skill and agent files under `.github/skills` and `.github/agents`, current specs in `docs/superpowers/specs/`, and official Playwright documentation when the change touches browser automation behavior. Surface at most one clarifying question per blocking unknown. Compare approaches — for example, guard vs. annotation vs. fixture — with concrete trade-offs for the Cornerstone ecosystem. Once an approach is selected, write a design spec under `docs/superpowers/specs/<feature>.md`, commit it, and wait for explicit approval of both the spec and the resulting implementation plan before touching any code or skill file.
