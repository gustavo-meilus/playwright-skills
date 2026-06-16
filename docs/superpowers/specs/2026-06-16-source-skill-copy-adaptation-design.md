# Source Skill Copy Adaptation Design

## Summary

Close the remaining `input.md` gap by copying the needed Matt Pocock and Superpowers skills into this repo as project skills, then adapting them for the Cornerstone Playwright workflow.

The current implementation covers the foundation: Copilot instructions, agents, core Playwright skills, official hook schema, validation scripts, and workflow packet templates. It does not yet include repo-local copies of the source skills that `input.md` says the ecosystem is based on. This phase makes the repo self-contained by bringing those source skills into `.github/skills` as adapted Playwright-specific skills.

## Goals

- Compare `input.md` requirements against the current implementation and document the missing expected pieces.
- Copy the selected Matt Pocock and Superpowers source skills into `.github/skills` as runtime project skills.
- Modify each copied skill so it is Playwright-specific and useful inside the Copilot CLI ecosystem.
- Add the missing `playwright-annotation-quality-review` skill from `input.md`.
- Update skill validation to require the expanded skill set.
- Add validation coverage for skill frontmatter and required skill presence.

## Non-Goals

- Copy every Matt Pocock skill.
- Copy every Superpowers skill.
- Implement full hook guard behavior beyond the existing warning/no-op foundation.
- Add CI workflows unless needed by validation.
- Generate Playwright tests against a real application.
- Remove or rewrite the existing foundation skills unless needed to connect the expanded set.

## Current-State Findings

The repo currently has:

- `.github/copilot-instructions.md`
- 8 Copilot agents under `.github/agents`
- 11 required skills under `.github/skills`
- official-shape hook config under `.github/hooks`
- validation scripts and tests for hooks, guards, annotations, and required skills
- docs for the foundation spec and implementation plan

`input.md` also expects:

- local adaptations of Matt Pocock engineering skills
- local adaptations of Superpowers development workflow skills
- annotation quality review as a first-class gate
- systematic debugging, TDD, handoff, architecture review, brainstorming, planning, subagent execution, and code-review discipline as repo-local skills

Those expected pieces are not fully present today.

## Source Skills To Copy

Copy these Matt Pocock skills from the local installed skill source:

```text
diagnose
tdd
improve-codebase-architecture
handoff
to-prd
to-issues
zoom-out
```

Copy these Superpowers skills from the local installed plugin source:

```text
brainstorming
writing-plans
subagent-driven-development
test-driven-development
systematic-debugging
requesting-code-review
receiving-code-review
verification-before-completion
executing-plans
```

Do not copy personal/productivity skills that do not materially serve Playwright generation, healing, annotation, review, or evidence.

## Runtime Skill Names

Copied skills become project skills with Playwright-specific names:

```text
playwright-zoom-out
playwright-systematic-debugging
playwright-tdd
playwright-test-architecture-review
playwright-handoff
playwright-prd
playwright-issue-slicing
playwright-brainstorming
playwright-writing-plans
playwright-subagent-driven-development
playwright-test-driven-development
playwright-requesting-code-review
playwright-receiving-code-review
playwright-executing-plans
playwright-annotation-quality-review
```

The existing `playwright-verification-before-completion` skill remains the canonical verification skill, but it must be refreshed with the relevant Superpowers source behavior and kept aligned with the existing evidence template.

`playwright-systematic-debugging` is a merged adaptation of Matt Pocock `diagnose` and Superpowers `systematic-debugging`. It should preserve the shared reproduce-before-fix discipline without creating two competing debugging skills.

## Adaptation Rules

Each copied skill must:

- live at `.github/skills/<skill-name>/SKILL.md`
- use lowercase hyphenated `name` frontmatter matching the directory
- include a trigger-focused `description`
- state its source skill and that it is adapted for this repo
- replace generic references with repo-local paths such as `.github/skills`, `.github/agents`, `specs/`, `tests/`, and `docs/reports`
- prefer Playwright-specific examples: planning, generating, healing, annotation updates, coverage analysis, spec review, quality review, and evidence
- remove instructions that conflict with GitHub Copilot CLI skill loading or this repo's official hook schema
- avoid broad `allowed-tools` frontmatter unless the skill needs it and the referenced commands are repo-local

Where a source skill contains too much generic process, preserve the process but narrow the scope to Playwright test work.

## Integration Design

The expanded workflow should route like this:

```text
playwright-brainstorming
-> playwright-writing-plans
-> playwright-subagent-driven-development or playwright-executing-plans
-> playwright-test-driven-development where code changes are made
-> playwright-systematic-debugging for failures
-> playwright-requesting-code-review
-> playwright-receiving-code-review if review finds issues
-> playwright-verification-before-completion
```

Generated or healed Playwright test changes must additionally route through:

```text
annotate-pw-tests or update-pw-annotations
-> playwright-annotation-quality-review
-> playwright-spec-review
-> playwright-quality-review
```

Architecture or suite-level concerns route through:

```text
playwright-zoom-out
-> playwright-test-architecture-review
-> playwright-prd or playwright-issue-slicing when follow-up work is needed
```

Long sessions or interrupted work route through:

```text
playwright-handoff
```

## Validation Design

Update `scripts/copilot/validate-skills.ts` so the required skill list includes the expanded runtime set.

Add or update tests so validation checks:

- every required skill directory exists
- every required skill has `SKILL.md`
- every required `SKILL.md` has YAML frontmatter
- `name` matches the directory name
- `description` exists and is non-empty
- no copied skill keeps the original unmodified generic name
- source-derived skills include an adaptation/source note

Validation should remain deterministic and local. It should not call GitHub, Playwright, or external registries.

## Documentation Updates

Update `docs/agents/cornerstone-playwright.md` to include:

- current implementation coverage against `input.md`
- the expanded source-derived skill set
- how copied Matt Pocock and Superpowers skills map into the Playwright workflow
- the rule that project runtime must not depend on user-home skill installation

Update `.github/copilot-instructions.md` to mention the expanded workflow only where it helps routing. Keep the file concise.

## Acceptance Criteria

Before completion:

```bash
npm test
npm run typecheck
npm run validate:skills
npm run validate:hooks
npm run guards
npm run annotations:validate
```

Expected outcomes:

- all required expanded skills validate
- copied/adapted skills have valid Copilot skill structure
- `playwright-annotation-quality-review` exists and is referenced by generation/healing annotation workflows
- documentation states what from `input.md` is implemented and what remains intentionally out of scope
- work is committed and pushed to the public repo

## Assumptions

- The selected local Matt Pocock skills are the available installed copy of the upstream skills referenced by `input.md`.
- Literal copy means the source process is brought into this repo, then rewritten enough to be a valid Playwright-focused project skill.
- The repo should stay self-contained for runtime usage; external skill installations may be cited as sources but not required.
