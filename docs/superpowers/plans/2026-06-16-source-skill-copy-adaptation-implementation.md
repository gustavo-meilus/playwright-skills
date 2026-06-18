# Source Skill Copy Adaptation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Copy the selected Matt Pocock and Superpowers source skills into this repo as Playwright-specific project skills, then add a Ponytail-style Playwright policy pack that optimizes and maintains Playwright tests through canonical rules, projected adapters, and drift validation.

**Architecture:** Keep GitHub Copilot project skills in `.github/skills/<skill>/SKILL.md`, using official `name` and `description` frontmatter plus source/adaptation notes in each copied skill. Add a canonical `skills/playwright-policy/` package whose Markdown files are the source of truth, project that policy into committed adapter snapshots, and validate schema, exception references, package metadata, and checksum drift.

**Tech Stack:** TypeScript, Node.js `fs`/`path`/`crypto`, Vitest, GitHub Copilot project skill layout, Markdown skills, generated Markdown adapter snapshots.

---

## File Structure

- Create `tests/skills.test.ts`: unit tests for required skill inventory, official skill frontmatter shape, name/directory matching, source adaptation notes, and validation error reporting.
- Modify `scripts/copilot/validate-skills.ts`: export validation helpers, expand the required skill list, parse `SKILL.md` frontmatter without a new dependency, and keep CLI behavior for `npm run validate:skills`.
- Create `.github/skills/playwright-zoom-out/SKILL.md`: Matt `zoom-out` adapted for Playwright repo orientation.
- Create `.github/skills/playwright-systematic-debugging/SKILL.md`: merged Matt `diagnose` plus Superpowers `systematic-debugging` adapted for Playwright failures.
- Create `.github/skills/playwright-tdd/SKILL.md`: Matt `tdd` adapted for Playwright feature/test changes.
- Create `.github/skills/playwright-test-architecture-review/SKILL.md`: Matt `improve-codebase-architecture` adapted for Playwright test architecture review.
- Create `.github/skills/playwright-handoff/SKILL.md`: Matt `handoff` adapted for Playwright sessions.
- Create `.github/skills/playwright-prd/SKILL.md`: Matt `to-prd` adapted for Playwright PRD work.
- Create `.github/skills/playwright-issue-slicing/SKILL.md`: Matt `to-issues` adapted for Playwright issue slices.
- Create `.github/skills/playwright-brainstorming/SKILL.md`: Superpowers `brainstorming` adapted for Playwright skill/agent/test design.
- Create `.github/skills/playwright-writing-plans/SKILL.md`: Superpowers `writing-plans` adapted for Playwright implementation plans.
- Create `.github/skills/playwright-subagent-driven-development/SKILL.md`: Superpowers `subagent-driven-development` adapted to this repo's multi-agent Playwright workflows.
- Create `.github/skills/playwright-test-driven-development/SKILL.md`: Superpowers `test-driven-development` adapted to repo validation and Playwright tests.
- Create `.github/skills/playwright-requesting-code-review/SKILL.md`: Superpowers `requesting-code-review` adapted to spec/quality review agents.
- Create `.github/skills/playwright-receiving-code-review/SKILL.md`: Superpowers `receiving-code-review` adapted to technical feedback handling.
- Create `.github/skills/playwright-executing-plans/SKILL.md`: Superpowers `executing-plans` adapted to the repo plan format.
- Create `.github/skills/playwright-annotation-quality-review/SKILL.md`: new Playwright annotation review skill.
- Modify `.github/skills/playwright-verification-before-completion/SKILL.md`: refresh with Superpowers verification discipline while preserving the existing evidence template reference.
- Modify `.github/copilot-instructions.md`: add the expanded planning, review, debugging, and copied-skill workflow.
- Modify `docs/agents/cornerstone-playwright.md`: document source skill copy scope, official docs alignment, and new workflow gates.
- Create `skills/playwright-policy/skills/playwright/SKILL.md`: canonical always-on Playwright authoring policy derived from official Playwright docs and the Ponytail adapter pattern.
- Create `skills/playwright-policy/skills/playwright-review/SKILL.md`: canonical structured review policy for changed Playwright TypeScript tests and support code.
- Create `skills/playwright-policy/CORE_RULES.md`: explicit `PW-CORE-*` official Playwright rule records with source URLs, source sections, observed dates, and freshness metadata.
- Create `skills/playwright-policy/TEAM_PRACTICES.md`: repository-team policy records for enforceable and advisory `PW-BP-*` and `PW-PIT-*` rules.
- Create `skills/playwright-policy/EXCEPTIONS.md`: centralized `PW-EX-*` exception registry with no active placeholder exceptions and a documented example format.
- Create `skills/playwright-policy/SCHEMA.md`: human-readable schema for `PW-CORE-*`, `PW-BP-*`, `PW-PIT-*`, `PW-EX-*`, adapter metadata, and optional baseline records.
- Create `skills/playwright-policy/PROJECTION_CONTRACT.md`: projection and drift contract for generated host adapter snapshots.
- Create `skills/playwright-policy/VERSIONING.md`: semantic policy versioning rules.
- Create `skills/playwright-policy/package.json`: policy package metadata with version `0.1.0`.
- Create `generated/playwright-policy/AGENTS.md`: committed generated adapter snapshot for generic agent hosts.
- Create `generated/playwright-policy/github-copilot-instructions.md`: committed generated adapter snapshot for GitHub Copilot repository instructions.
- Create `scripts/copilot/playwright-policy/project-policy.ts`: deterministic projection helper and validation library for canonical policy files and adapter snapshots.
- Create `scripts/copilot/project-playwright-policy.ts`: explicit generator for committed adapter snapshots.
- Create `scripts/copilot/validate-playwright-policy.ts`: read-only CLI wrapper for policy validation.
- Create `tests/playwright-policy.test.ts`: Vitest coverage for schema, exceptions, checksum drift, generated adapter metadata, and policy text expectations.
- Modify `package.json`: add `update:playwright-policy` and `validate:playwright-policy`.
- Modify `.github/copilot-instructions.md`: point Copilot users at the generated policy adapter and policy validation gate.
- Modify `docs/agents/cornerstone-playwright.md`: document Ponytail-style policy pack architecture and Playwright official-docs grounding.

## Task 1: Skill Validator Test Coverage

**Files:**
- Create: `tests/skills.test.ts`
- Modify: none

- [ ] **Step 1: Write failing tests for the expanded skill contract**

Create `tests/skills.test.ts` with this content:

```ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { describe, expect, it } from 'vitest';
import {
  REQUIRED_SKILLS,
  SOURCE_ADAPTED_SKILLS,
  parseSkillMarkdown,
  validateSkillInventory
} from '../scripts/copilot/validate-skills.js';

describe('Copilot skill inventory validation', () => {
  it('tracks the full required Playwright skill inventory', () => {
    expect(REQUIRED_SKILLS).toEqual([
      'cornerstone-startup',
      'playwright-setup-map',
      'playwright-plan-from-prd',
      'playwright-generate-scenario',
      'playwright-heal-failure',
      'playwright-spec-review',
      'playwright-quality-review',
      'annotate-pw-tests',
      'update-pw-annotations',
      'analyse-pw-coverage',
      'playwright-verification-before-completion',
      'playwright-zoom-out',
      'playwright-systematic-debugging',
      'playwright-tdd',
      'playwright-test-architecture-review',
      'playwright-handoff',
      'playwright-prd',
      'playwright-issue-slicing',
      'playwright-brainstorming',
      'playwright-writing-plans',
      'playwright-subagent-driven-development',
      'playwright-test-driven-development',
      'playwright-requesting-code-review',
      'playwright-receiving-code-review',
      'playwright-executing-plans',
      'playwright-annotation-quality-review'
    ]);
  });

  it('parses official Copilot skill frontmatter fields', () => {
    const parsed = parseSkillMarkdown([
      '---',
      'name: playwright-brainstorming',
      'description: Use before designing Playwright skills, agents, or test workflows.',
      '---',
      '',
      '# Playwright Brainstorming',
      '',
      'Source adaptation: Copied from Superpowers brainstorming and adapted for this repo.'
    ].join('\n'));

    expect(parsed.frontmatter.name).toBe('playwright-brainstorming');
    expect(parsed.frontmatter.description).toContain('Playwright');
    expect(parsed.body).toContain('Source adaptation');
  });

  it('reports invalid frontmatter and missing source adaptation notes', () => {
    const root = mkdirSkillFixture({
      'playwright-brainstorming': [
        '---',
        'name: brainstorming',
        'description:',
        '---',
        '',
        '# Generic Brainstorming'
      ].join('\n')
    });

    const result = validateSkillInventory(root, ['playwright-brainstorming'], ['playwright-brainstorming']);

    expect(result.errors).toContain('playwright-brainstorming: frontmatter name must match directory.');
    expect(result.errors).toContain('playwright-brainstorming: frontmatter description is required.');
    expect(result.errors).toContain('playwright-brainstorming: source-adapted skills must include a Source adaptation note.');
  });

  it('accepts the repository skill inventory after implementation', () => {
    const result = validateSkillInventory('.github/skills', REQUIRED_SKILLS, SOURCE_ADAPTED_SKILLS);

    expect(result.errors).toEqual([]);
  });
});

function mkdirSkillFixture(skills: Record<string, string>) {
  const root = join(tmpdir(), `playwright-skills-${Date.now()}-${Math.random().toString(16).slice(2)}`);

  for (const [skill, content] of Object.entries(skills)) {
    const dir = join(root, skill);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'SKILL.md'), content);
  }

  return root;
}
```

- [ ] **Step 2: Run the test to verify it fails**

Run:

```powershell
npm test -- tests/skills.test.ts
```

Expected: FAIL because `REQUIRED_SKILLS`, `SOURCE_ADAPTED_SKILLS`, `parseSkillMarkdown`, and `validateSkillInventory` are not exported yet.

- [ ] **Step 3: Commit the failing validator tests**

Run:

```powershell
git add tests/skills.test.ts
git commit -m "test: cover expanded skill inventory"
```

Expected: commit succeeds with only `tests/skills.test.ts`.

## Task 2: Skill Validator Implementation

**Files:**
- Modify: `scripts/copilot/validate-skills.ts`
- Test: `tests/skills.test.ts`

- [ ] **Step 1: Replace the validator with exported validation helpers**

Replace `scripts/copilot/validate-skills.ts` with this content:

```ts
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const REQUIRED_SKILLS = [
  'cornerstone-startup',
  'playwright-setup-map',
  'playwright-plan-from-prd',
  'playwright-generate-scenario',
  'playwright-heal-failure',
  'playwright-spec-review',
  'playwright-quality-review',
  'annotate-pw-tests',
  'update-pw-annotations',
  'analyse-pw-coverage',
  'playwright-verification-before-completion',
  'playwright-zoom-out',
  'playwright-systematic-debugging',
  'playwright-tdd',
  'playwright-test-architecture-review',
  'playwright-handoff',
  'playwright-prd',
  'playwright-issue-slicing',
  'playwright-brainstorming',
  'playwright-writing-plans',
  'playwright-subagent-driven-development',
  'playwright-test-driven-development',
  'playwright-requesting-code-review',
  'playwright-receiving-code-review',
  'playwright-executing-plans',
  'playwright-annotation-quality-review'
];

export const SOURCE_ADAPTED_SKILLS = [
  'playwright-zoom-out',
  'playwright-systematic-debugging',
  'playwright-tdd',
  'playwright-test-architecture-review',
  'playwright-handoff',
  'playwright-prd',
  'playwright-issue-slicing',
  'playwright-brainstorming',
  'playwright-writing-plans',
  'playwright-subagent-driven-development',
  'playwright-test-driven-development',
  'playwright-requesting-code-review',
  'playwright-receiving-code-review',
  'playwright-executing-plans',
  'playwright-verification-before-completion'
];

type Frontmatter = {
  name?: string;
  description?: string;
};

export type SkillMarkdown = {
  frontmatter: Frontmatter;
  body: string;
};

export type SkillInventoryResult = {
  errors: string[];
  warnings: string[];
  validatedCount: number;
};

export function parseSkillMarkdown(content: string): SkillMarkdown {
  const normalized = content.replace(/\r\n/g, '\n');

  if (!normalized.startsWith('---\n')) {
    return { frontmatter: {}, body: normalized };
  }

  const end = normalized.indexOf('\n---\n', 4);

  if (end === -1) {
    return { frontmatter: {}, body: normalized };
  }

  const frontmatterBlock = normalized.slice(4, end);
  const body = normalized.slice(end + '\n---\n'.length);
  const frontmatter: Frontmatter = {};

  for (const line of frontmatterBlock.split('\n')) {
    const separator = line.indexOf(':');

    if (separator === -1) {
      continue;
    }

    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim().replace(/^['"]|['"]$/g, '');

    if (key === 'name' || key === 'description') {
      frontmatter[key] = value;
    }
  }

  return { frontmatter, body };
}

export function validateSkillInventory(
  root = '.github/skills',
  required = REQUIRED_SKILLS,
  sourceAdapted = SOURCE_ADAPTED_SKILLS
): SkillInventoryResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const missing = required.filter((skill) => !existsSync(join(root, skill, 'SKILL.md')));
  const extra = existsSync(root) ? readdirSync(root).filter((entry) => !required.includes(entry)) : [];

  for (const skill of missing) {
    errors.push(`Missing skill: ${skill}`);
  }

  for (const skill of extra) {
    warnings.push(`Extra skill directory: ${skill}`);
  }

  for (const skill of required.filter((entry) => !missing.includes(entry))) {
    const skillPath = join(root, skill, 'SKILL.md');
    const parsed = parseSkillMarkdown(readFileSync(skillPath, 'utf8'));

    if (parsed.frontmatter.name !== skill) {
      errors.push(`${skill}: frontmatter name must match directory.`);
    }

    if (!parsed.frontmatter.description) {
      errors.push(`${skill}: frontmatter description is required.`);
    }

    if (sourceAdapted.includes(skill) && !parsed.body.includes('Source adaptation:')) {
      errors.push(`${skill}: source-adapted skills must include a Source adaptation note.`);
    }
  }

  return {
    errors,
    warnings,
    validatedCount: required.length - missing.length
  };
}

function runCli() {
  const result = validateSkillInventory();

  for (const error of result.errors) {
    console.error(error);
  }

  for (const warning of result.warnings) {
    console.warn(warning);
  }

  if (result.errors.length > 0) {
    process.exitCode = 1;
    return;
  }

  console.log(`Validated ${result.validatedCount} skills.`);
}

const currentFile = fileURLToPath(import.meta.url);

if (basename(process.argv[1] ?? '') === basename(currentFile)) {
  runCli();
}
```

- [ ] **Step 2: Run the validator test and verify it fails on missing skills**

Run:

```powershell
npm test -- tests/skills.test.ts
```

Expected: FAIL only in `accepts the repository skill inventory after implementation`, with missing skill errors for the new Playwright skills.

- [ ] **Step 3: Run typecheck**

Run:

```powershell
npm run typecheck
```

Expected: PASS.

- [ ] **Step 4: Commit the validator implementation**

Run:

```powershell
git add scripts/copilot/validate-skills.ts
git commit -m "feat: validate Copilot skill metadata"
```

Expected: commit succeeds with only `scripts/copilot/validate-skills.ts`.

## Task 3: Add Matt Pocock Source Skill Adaptations

**Files:**
- Create: `.github/skills/playwright-zoom-out/SKILL.md`
- Create: `.github/skills/playwright-systematic-debugging/SKILL.md`
- Create: `.github/skills/playwright-tdd/SKILL.md`
- Create: `.github/skills/playwright-test-architecture-review/SKILL.md`
- Create: `.github/skills/playwright-handoff/SKILL.md`
- Create: `.github/skills/playwright-prd/SKILL.md`
- Create: `.github/skills/playwright-issue-slicing/SKILL.md`
- Test: `tests/skills.test.ts`

- [ ] **Step 1: Create the Matt-derived Playwright skill files**

Create these seven `SKILL.md` files with frontmatter names that exactly match their directories.

Use this exact body pattern for each file:

```md
---
name: <directory-name>
description: <trigger-focused Playwright description>
---

# <Title>

Source adaptation: Copied from Matt Pocock skill `<source-skill>` and adapted for the Cornerstone Playwright Copilot ecosystem.

## Use When

- <Playwright-specific trigger 1>
- <Playwright-specific trigger 2>
- <Playwright-specific trigger 3>

## Playwright Adaptation

<Concrete process adapted from the source skill. Mention `.github/agents`, `.github/skills`, `docs/agents/cornerstone-playwright.md`, Playwright locators, annotations, spec review, quality review, or verification evidence where relevant.>
```

Use these concrete mappings:

```md
.github/skills/playwright-zoom-out/SKILL.md
source: zoom-out
description: Use when you need broader context before changing Playwright agents, skills, tests, hooks, or docs.
title: Playwright Zoom Out
process: Read `input.md`, `docs/agents/cornerstone-playwright.md`, `.github/copilot-instructions.md`, and the relevant skill or agent before proposing changes. Summarize the current workflow, the intended Playwright testing behavior, and the smallest useful next action.

.github/skills/playwright-systematic-debugging/SKILL.md
source: diagnose and Superpowers systematic-debugging
description: Use when a Playwright test, skill validator, hook, guard, or generated workflow fails unexpectedly.
title: Playwright Systematic Debugging
process: Reproduce the failure with the narrowest command, minimize the case, inspect traces or validator output, form one hypothesis at a time, instrument before changing behavior, fix root cause, then add or update regression coverage.

.github/skills/playwright-tdd/SKILL.md
source: tdd
description: Use when implementing Playwright skill, guard, hook, validator, or test behavior with a red-green-refactor loop.
title: Playwright TDD
process: Write the smallest failing Vitest, validator, guard, annotation, or Playwright test fixture first. Run the focused command, implement only enough to pass, refactor after green, then run broader verification.

.github/skills/playwright-test-architecture-review/SKILL.md
source: improve-codebase-architecture
description: Use when reviewing or improving the architecture of Playwright test suites, skills, agents, hooks, or validation scripts.
title: Playwright Test Architecture Review
process: Review domain language, responsibilities, coupling, duplicated workflow rules, and evidence gates. Prefer changes that make generation, healing, annotation, spec review, quality review, and verification easier to reason about.

.github/skills/playwright-handoff/SKILL.md
source: handoff
description: Use when handing a Playwright skill, test, hook, or agent task to another agent or future session.
title: Playwright Handoff
process: Capture objective, repo state, changed files, commands already run, failing/passing evidence, outstanding decisions, source docs consulted, and exact next command.

.github/skills/playwright-prd/SKILL.md
source: to-prd
description: Use when converting a Playwright testing, skill, agent, or workflow idea into an implementation-ready PRD.
title: Playwright PRD
process: State user problem, target workflows, constraints from official Playwright and Copilot docs, acceptance criteria, risks, non-goals, and validation commands.

.github/skills/playwright-issue-slicing/SKILL.md
source: to-issues
description: Use when breaking a Playwright PRD, spec, or plan into independently shippable implementation issues.
title: Playwright Issue Slicing
process: Slice by vertical workflow value: planning, generation, healing, annotations, review, guards, docs, and verification. Each slice must include files, acceptance criteria, and validation commands.
```

- [ ] **Step 2: Run focused skill tests**

Run:

```powershell
npm test -- tests/skills.test.ts
```

Expected: FAIL only for remaining missing Superpowers-derived skills, `playwright-annotation-quality-review`, and possibly refreshed `playwright-verification-before-completion` source note.

- [ ] **Step 3: Commit Matt-derived skills**

Run:

```powershell
git add .github/skills/playwright-zoom-out .github/skills/playwright-systematic-debugging .github/skills/playwright-tdd .github/skills/playwright-test-architecture-review .github/skills/playwright-handoff .github/skills/playwright-prd .github/skills/playwright-issue-slicing
git commit -m "feat: add Matt-derived Playwright skills"
```

Expected: commit succeeds with the seven new skill directories.

## Task 4: Add Superpowers Source Skill Adaptations

**Files:**
- Create: `.github/skills/playwright-brainstorming/SKILL.md`
- Create: `.github/skills/playwright-writing-plans/SKILL.md`
- Create: `.github/skills/playwright-subagent-driven-development/SKILL.md`
- Create: `.github/skills/playwright-test-driven-development/SKILL.md`
- Create: `.github/skills/playwright-requesting-code-review/SKILL.md`
- Create: `.github/skills/playwright-receiving-code-review/SKILL.md`
- Create: `.github/skills/playwright-executing-plans/SKILL.md`
- Modify: `.github/skills/playwright-verification-before-completion/SKILL.md`
- Test: `tests/skills.test.ts`

- [ ] **Step 1: Create the Superpowers-derived Playwright skill files**

Create these seven new `SKILL.md` files with this body pattern:

```md
---
name: <directory-name>
description: <trigger-focused Playwright description>
---

# <Title>

Source adaptation: Copied from Superpowers skill `<source-skill>` and adapted for the Cornerstone Playwright Copilot ecosystem.

## Required Behavior

- <Mandatory behavior adapted to this repo>
- <Mandatory behavior adapted to this repo>
- <Mandatory behavior adapted to this repo>

## Playwright Workflow

<Concrete workflow tied to `.github/skills`, `.github/agents`, `docs/superpowers/specs`, `docs/superpowers/plans`, validators, annotations, spec review, quality review, and evidence.>
```

Use these mappings:

```md
.github/skills/playwright-brainstorming/SKILL.md
source: brainstorming
description: Use before designing or changing Playwright agents, skills, guards, hooks, annotations, or testing workflows.
title: Playwright Brainstorming
workflow: Explore `input.md`, local docs, official docs when relevant, and current implementation. Ask only blocking questions, compare approaches, write an approved design spec under `docs/superpowers/specs/`, commit it, and do not implement until the spec and implementation plan are approved.

.github/skills/playwright-writing-plans/SKILL.md
source: writing-plans
description: Use after an approved Playwright spec and before changing code or skill files.
title: Playwright Writing Plans
workflow: Save a task-by-task plan under `docs/superpowers/plans/`. Include exact file paths, failing tests, implementation snippets, validation commands, expected results, and commit checkpoints.

.github/skills/playwright-subagent-driven-development/SKILL.md
source: subagent-driven-development
description: Use when executing an approved Playwright implementation plan with independent task workers and review checkpoints.
title: Playwright Subagent-Driven Development
workflow: Dispatch one focused worker per task, provide the relevant plan section, review output against the plan and repo conventions, run verification after integration, and keep commits small.

.github/skills/playwright-test-driven-development/SKILL.md
source: test-driven-development
description: Use when implementing Playwright repo behavior that can be protected by tests, guards, validators, or fixtures.
title: Playwright Test-Driven Development
workflow: Red step with a focused Vitest, guard, annotation, validator, or Playwright test fixture. Green with minimal implementation. Refactor only after passing focused and relevant broad checks.

.github/skills/playwright-requesting-code-review/SKILL.md
source: requesting-code-review
description: Use before declaring Playwright implementation complete or ready to merge.
title: Playwright Requesting Code Review
workflow: Ask reviewers to check spec compliance, code quality, official-docs alignment, Playwright best practices, annotations, and evidence. Include changed files and commands run.

.github/skills/playwright-receiving-code-review/SKILL.md
source: receiving-code-review
description: Use when applying review feedback on Playwright skills, agents, tests, hooks, guards, or docs.
title: Playwright Receiving Code Review
workflow: Treat feedback as hypotheses, verify technical claims, fix root causes, keep unrelated changes out, add or adjust tests when the review reveals missing coverage, and rerun evidence commands.

.github/skills/playwright-executing-plans/SKILL.md
source: executing-plans
description: Use when executing an approved Playwright implementation plan inline with checkpoints.
title: Playwright Executing Plans
workflow: Work through checked tasks in order, mark steps complete in the plan, run each specified command, stop on unexpected failures for systematic debugging, and commit at planned checkpoints.
```

- [ ] **Step 2: Refresh the existing verification skill**

Edit `.github/skills/playwright-verification-before-completion/SKILL.md` so it contains:

```md
Source adaptation: Copied from Superpowers skill `verification-before-completion` and adapted for the Cornerstone Playwright Copilot ecosystem.
```

Keep the existing evidence template reference:

```md
.github/skills/playwright-verification-before-completion/references/evidence-template.md
```

Ensure the body requires fresh command evidence for `npm test`, `npm run typecheck`, `npm run validate:skills`, `npm run validate:hooks`, `npm run guards`, and `npm run annotations:validate` when those commands are relevant to the change.

- [ ] **Step 3: Run focused skill tests**

Run:

```powershell
npm test -- tests/skills.test.ts
```

Expected: FAIL only for missing `playwright-annotation-quality-review`, unless a frontmatter or source note typo exists.

- [ ] **Step 4: Commit Superpowers-derived skills**

Run:

```powershell
git add .github/skills/playwright-brainstorming .github/skills/playwright-writing-plans .github/skills/playwright-subagent-driven-development .github/skills/playwright-test-driven-development .github/skills/playwright-requesting-code-review .github/skills/playwright-receiving-code-review .github/skills/playwright-executing-plans .github/skills/playwright-verification-before-completion/SKILL.md
git commit -m "feat: add Superpowers-derived Playwright skills"
```

Expected: commit succeeds with seven new skill directories and the refreshed verification skill.

## Task 5: Add Annotation Quality Review Skill

**Files:**
- Create: `.github/skills/playwright-annotation-quality-review/SKILL.md`
- Test: `tests/skills.test.ts`

- [ ] **Step 1: Create the annotation review skill**

Create `.github/skills/playwright-annotation-quality-review/SKILL.md`:

```md
---
name: playwright-annotation-quality-review
description: Use after generating, healing, or updating Playwright tests to review test annotations for traceability and usefulness.
---

# Playwright Annotation Quality Review

## Use When

- A generated Playwright test has new or changed annotations.
- A healed Playwright test changed assertions, locators, data setup, or scenario intent.
- `annotate-pw-tests`, `update-pw-annotations`, or `analyse-pw-coverage` was used.

## Review Checklist

- Every scenario-level annotation names the user behavior under test.
- Every healing annotation explains the root cause and the behavior-preserving fix.
- Coverage annotations connect assertions to PRD or spec requirements.
- No annotation claims coverage that the test does not assert.
- No annotation hides a weakened assertion, `test.skip`, `test.fixme`, `waitForTimeout`, or `networkidle`.

## Commands

Run annotation validation before completing review:

```powershell
npm run annotations:validate
```

If annotations were changed in fixtures or generated tests, also run:

```powershell
npm run guards
```

## Output

Report:

- files reviewed
- annotation gaps
- misleading or stale annotations
- commands run
- pass/fail verdict
```

- [ ] **Step 2: Run focused skill tests**

Run:

```powershell
npm test -- tests/skills.test.ts
```

Expected: PASS.

- [ ] **Step 3: Run CLI validation**

Run:

```powershell
npm run validate:skills
```

Expected: PASS with `Validated 26 skills.`

- [ ] **Step 4: Commit annotation quality skill**

Run:

```powershell
git add .github/skills/playwright-annotation-quality-review
git commit -m "feat: add Playwright annotation quality review skill"
```

Expected: commit succeeds with the new skill directory.

## Task 6: Documentation Integration

**Files:**
- Modify: `.github/copilot-instructions.md`
- Modify: `docs/agents/cornerstone-playwright.md`
- Test: none

- [ ] **Step 1: Update Copilot instructions**

Edit `.github/copilot-instructions.md` so the primary workflow includes:

```md
Primary workflow:

1. Use `playwright-controller` for routing.
2. Use `cornerstone-startup` and `playwright-setup-map` before generation or healing.
3. Use `playwright-brainstorming` and `playwright-writing-plans` before multi-step workflow, agent, skill, hook, or guard changes.
4. Execute approved plans with `playwright-subagent-driven-development` or `playwright-executing-plans`.
5. Use `playwright-test-driven-development` or `playwright-tdd` for behavior protected by tests.
6. Generate one scenario at a time with `playwright-generate-scenario`.
7. Heal one failing test at a time with `playwright-heal-failure`.
8. Run annotation validation, annotation quality review, spec review, quality review, and evidence reporting before completion.
```

Add these rules:

```md
- Use `playwright-systematic-debugging` before fixing unexpected test, validator, hook, or guard failures.
- Use `playwright-requesting-code-review` before declaring substantial implementation complete.
- Use `playwright-receiving-code-review` before applying review feedback.
- Use `playwright-handoff` when a future session needs exact continuation context.
```

- [ ] **Step 2: Update agent docs**

Edit `docs/agents/cornerstone-playwright.md` and add sections:

```md
## Source Skill Adaptations

This repo includes Playwright-specific copies of selected local Matt Pocock skills and Superpowers skills under `.github/skills`.

Matt-derived skills cover zooming out, TDD, architecture review, handoff, PRD creation, issue slicing, and diagnosis.

Superpowers-derived skills cover brainstorming, writing plans, subagent-driven execution, inline plan execution, TDD, code review request/receipt, systematic debugging, and verification before completion.

## Official Docs Alignment

Project skills follow the GitHub Copilot project skill layout: `.github/skills/<skill>/SKILL.md`, lowercase hyphenated directories, and `name` plus `description` frontmatter.

The Playwright flow follows Playwright Test Agents concepts: plan first, generate from a plan, heal failing tests, and preserve artifacts for review.
```

- [ ] **Step 3: Run docs-sensitive validation**

Run:

```powershell
npm run validate:skills
```

Expected: PASS.

- [ ] **Step 4: Commit docs integration**

Run:

```powershell
git add .github/copilot-instructions.md docs/agents/cornerstone-playwright.md
git commit -m "docs: document copied Playwright skill workflow"
```

Expected: commit succeeds with two modified docs files.

## Task 7: Full Verification and Repository Sync

**Files:**
- Modify: none unless verification exposes a defect

- [ ] **Step 1: Run full test suite**

Run:

```powershell
npm test
```

Expected: PASS.

- [ ] **Step 2: Run typecheck**

Run:

```powershell
npm run typecheck
```

Expected: PASS.

- [ ] **Step 3: Run skill validation**

Run:

```powershell
npm run validate:skills
```

Expected: PASS with `Validated 26 skills.`

- [ ] **Step 4: Run hook validation**

Run:

```powershell
npm run validate:hooks
```

Expected: PASS.

- [ ] **Step 5: Run guard validation**

Run:

```powershell
npm run guards
```

Expected: PASS.

- [ ] **Step 6: Run annotation validation**

Run:

```powershell
npm run annotations:validate
```

Expected: PASS.

- [ ] **Step 7: Inspect git status and log**

Run:

```powershell
git status --short --branch
git log --oneline -8
```

Expected: worktree clean, branch ahead of `origin/main` by the spec commit plus implementation commits.

- [ ] **Step 8: Push the branch**

Run:

```powershell
git push origin main
```

Expected: push succeeds to `https://github.com/gustavo-meilus/playwright-skills`.

## Task 8: Ponytail-Style Policy Validator Test Coverage

**Files:**
- Create: `tests/playwright-policy.test.ts`
- Modify: none

- [ ] **Step 1: Write failing tests for canonical policy validation and adapter drift**

Create `tests/playwright-policy.test.ts` with this content:

```ts
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { describe, expect, it } from 'vitest';
import {
  CANONICAL_POLICY_FILES,
  buildAdapterSnapshot,
  buildPolicySnapshot,
  validatePolicyPack
} from '../scripts/copilot/playwright-policy/project-policy.js';

describe('Playwright Ponytail-style policy pack', () => {
  it('tracks the canonical source-of-truth files', () => {
    expect(CANONICAL_POLICY_FILES).toEqual([
      'skills/playwright/SKILL.md',
      'skills/playwright-review/SKILL.md',
      'CORE_RULES.md',
      'TEAM_PRACTICES.md',
      'EXCEPTIONS.md',
      'SCHEMA.md',
      'PROJECTION_CONTRACT.md',
      'VERSIONING.md'
    ]);
  });

  it('builds deterministic adapter metadata from canonical checksums', () => {
    const snapshot = buildPolicySnapshot('skills/playwright-policy', '2026-06-18T00:00:00.000Z');

    expect(snapshot.sourcePackageVersion).toBe('0.1.0');
    expect(snapshot.generatedAt).toBe('2026-06-18T00:00:00.000Z');
    expect(Object.keys(snapshot.sourceChecksums)).toEqual(CANONICAL_POLICY_FILES);
    expect(snapshot.sourceChecksums['skills/playwright/SKILL.md']).toMatch(/^[a-f0-9]{64}$/);
  });

  it('generates adapter snapshots with required metadata and policy sections', () => {
    const snapshot = buildPolicySnapshot('skills/playwright-policy', '2026-06-18T00:00:00.000Z');
    const adapter = buildAdapterSnapshot(snapshot, 'github-copilot');

    expect(adapter).toContain('sourcePackageVersion: 0.1.0');
    expect(adapter).toContain('targetHost: github-copilot');
    expect(adapter).toContain('sourceChecksums:');
    expect(adapter).toContain('## Playwright Policy Authoring Rules');
    expect(adapter).toContain('## Playwright Policy Review Rules');
    expect(adapter).toContain('## Drift Contract');
  });

  it('accepts the repository policy pack after implementation', () => {
    const result = validatePolicyPack({
      policyRoot: 'skills/playwright-policy',
      generatedRoot: 'generated/playwright-policy',
      generatedAt: '2026-06-18T00:00:00.000Z'
    });

    expect(result.errors).toEqual([]);
  });

  it('warns when official Playwright core-rule freshness is stale in consumer validation', () => {
    const root = mkdtempSync(join(tmpdir(), 'playwright-policy-stale-'));
    const policyRoot = join(root, 'skills/playwright-policy');
    const generatedRoot = join(root, 'generated/playwright-policy');

    createMinimalPolicyPack(policyRoot, '2026-01-01');
    mkdirSync(generatedRoot, { recursive: true });
    const snapshot = buildPolicySnapshot(policyRoot, '2026-06-18T00:00:00.000Z');
    writeFileSync(join(generatedRoot, 'AGENTS.md'), buildAdapterSnapshot(snapshot, 'agents'));
    writeFileSync(join(generatedRoot, 'github-copilot-instructions.md'), buildAdapterSnapshot(snapshot, 'github-copilot'));

    const result = validatePolicyPack({
      policyRoot,
      generatedRoot,
      generatedAt: '2026-06-18T00:00:00.000Z',
      currentDate: '2026-06-18'
    });

    expect(result.errors).toEqual([]);
    expect(result.warnings).toContain('CORE_RULES.md has stale PW-CORE-* freshness metadata.');
  });

  it('reports adapter drift and invalid exception references', () => {
    const root = mkdtempSync(join(tmpdir(), 'playwright-policy-'));
    const policyRoot = join(root, 'skills/playwright-policy');
    const generatedRoot = join(root, 'generated/playwright-policy');

    createMinimalPolicyPack(policyRoot, '2026-06-18');
    writeFileSync(join(policyRoot, 'skills/playwright/SKILL.md'), '# playwright\n\nPW-EX-999\n');

    mkdirSync(generatedRoot, { recursive: true });
    writeFileSync(join(generatedRoot, 'AGENTS.md'), 'hand edited snapshot');
    writeFileSync(join(generatedRoot, 'github-copilot-instructions.md'), 'hand edited snapshot');

    const result = validatePolicyPack({
      policyRoot,
      generatedRoot,
      generatedAt: '2026-06-18T00:00:00.000Z'
    });

    expect(result.errors).toContain('EXCEPTIONS.md must define every referenced PW-EX-* id.');
    expect(result.errors).toContain('generated/playwright-policy/AGENTS.md has adapter drift.');
    expect(result.errors).toContain('generated/playwright-policy/github-copilot-instructions.md has adapter drift.');
  });
});

function createMinimalPolicyPack(policyRoot: string, lastReviewed: string) {
  const files: Record<string, string> = {
    'skills/playwright/SKILL.md': '# playwright\n',
    'skills/playwright-review/SKILL.md': '# playwright-review\n',
    'CORE_RULES.md': [
      '# Core Rules',
      '',
      '```yaml',
      'id: PW-CORE-001',
      'type: core',
      'severity: blocker',
      'sourceUrl: https://playwright.dev/docs/best-practices',
      'sourceSection: Testing philosophy',
      `lastReviewed: ${lastReviewed}`,
      'docVersionOrDateObserved: 2026-06-18',
      'rationale: Tests should verify user-visible behavior.',
      '```'
    ].join('\n'),
    'TEAM_PRACTICES.md': '# Team Practices\n',
    'EXCEPTIONS.md': '# Exceptions\n\nNo active exceptions.\n\n```md\nPW-EX-999 example only\n```\n',
    'SCHEMA.md': '# Schema\n\nPW-CORE-*\nPW-BP-*\nPW-PIT-*\nPW-EX-*\n',
    'PROJECTION_CONTRACT.md': '# Projection Contract\n',
    'VERSIONING.md': '# Versioning\n'
  };

  for (const [file, content] of Object.entries(files)) {
    mkdirSync(join(policyRoot, file, '..'), { recursive: true });
    writeFileSync(join(policyRoot, file), content);
  }

  writeFileSync(join(policyRoot, 'package.json'), JSON.stringify({ version: '0.1.0' }));
}
```

- [ ] **Step 2: Run the test to verify it fails**

Run:

```powershell
npm test -- tests/playwright-policy.test.ts
```

Expected: FAIL because `scripts/copilot/playwright-policy/project-policy.ts` does not exist yet.

- [ ] **Step 3: Commit the failing policy tests**

Run:

```powershell
git add tests/playwright-policy.test.ts
git commit -m "test: cover Playwright policy pack validation"
```

Expected: commit succeeds with only `tests/playwright-policy.test.ts`.

## Task 9: Canonical Playwright Policy Package Files

**Files:**
- Create: `skills/playwright-policy/skills/playwright/SKILL.md`
- Create: `skills/playwright-policy/skills/playwright-review/SKILL.md`
- Create: `skills/playwright-policy/CORE_RULES.md`
- Create: `skills/playwright-policy/TEAM_PRACTICES.md`
- Create: `skills/playwright-policy/EXCEPTIONS.md`
- Create: `skills/playwright-policy/SCHEMA.md`
- Create: `skills/playwright-policy/PROJECTION_CONTRACT.md`
- Create: `skills/playwright-policy/VERSIONING.md`
- Create: `skills/playwright-policy/package.json`
- Test: `tests/playwright-policy.test.ts`

- [ ] **Step 1: Create package metadata**

Create `skills/playwright-policy/package.json`:

```json
{
  "name": "@cornerstone/playwright-policy",
  "version": "0.1.0",
  "private": true,
  "description": "Canonical Ponytail-style Playwright policy pack for authoring, reviewing, optimizing, and maintaining TypeScript Playwright tests."
}
```

- [ ] **Step 2: Create the canonical authoring skill**

Create `skills/playwright-policy/skills/playwright/SKILL.md`:

```md
---
name: playwright
description: Always-on authoring guidance for resilient, maintainable Playwright TypeScript tests.
---

# Playwright Policy Authoring Rules

Source grounding: Ponytail-style canonical skill adapted for Playwright. Official Playwright docs are normative for user-visible behavior, isolated tests, resilient locators, web-first assertions, auth-state security, and locator APIs over ElementHandle.

## Purpose

Always-on authoring guidance for Playwright + TypeScript test code. This skill prevents implementation bias, oversized test abstractions, brittle selectors, weak assertions, hidden shared state, and POM-style indirection.

## Operating Ladder

Apply rules in this order. Higher rules override lower rules.

1. User-observable behavior: validate behavior visible to the user or observable at a meaningful system boundary. Do not test implementation structure, page-object concepts, or internal component names.
2. Isolation and state safety: tests must be independently runnable. Shared mutable state and serial tests are prohibited. Large single E2E tests require a centralized `PW-EX-*` exception when continuity is the behavior under test.
3. Locator resilience: prefer `role -> label/text/placeholder/alt/title -> configured test id -> scoped CSS -> XPath only by exception`. Locators are local to the test by default. Page-level locator registries are POM-equivalent unless approved.
4. Web-first assertion clarity: UI state must use Playwright web-first locator assertions such as `toBeVisible`, `toHaveText`, `toHaveURL`, `toHaveAttribute`, `toBeEnabled`, `toBeChecked`, and `toHaveCount`. Generic assertions are allowed for non-UI values, API responses, setup validation, and pure data checks.
5. Fixture and configuration discipline: fixtures may provide explicit reusable setup or dependency injection. Fixtures must not hide user journeys, own broad page behavior, bundle assertions, or recreate POMs. Config must preserve CI debuggability through traces, screenshots, videos, retries, and project settings.
6. No-POM simplification: POMs are not the default architecture. Classes or helper modules that own page state, locators, navigation, and assertions are POM-equivalent. Prefer minimal helper functions before classes. Any POM-like abstraction requires a centralized `PW-EX-*` exception.
7. Team best practices: enforce `PW-BP-*` rules only when marked enforceable. Existing team standards for tags, annotations, naming, and organization take precedence when they tighten or fill gaps.
8. Optional cleanup: style-only simplifications are notes unless promoted by team policy.

## Playwright Structure Rules

Each spec file must represent one coherent user-facing feature or flow slice. Prefer names like `checkout-payment.spec.ts`, `account-password-reset.spec.ts`, and `invoice-download.spec.ts`. Names like `payment-page.spec.ts`, `checkout-pom.spec.ts`, and `dashboard-helpers.spec.ts` are suspicious.

One top-level `test.describe` per spec file is the default. Multiple top-level `test.describe` blocks are a `PW-PIT-*` pitfall unless covered by an approved exception.

Tests should be short, single-purpose, and shallowly grouped. Large continuity tests must reference a centralized `PW-EX-*` exception, use `test.step` organization, assert narrow checkpoints, and avoid serial mode.

`test.step` is allowed for report-visible organization. Step names and boundaries must describe user-observable phase intent, not implementation mechanics. Each meaningful user-visible state transition should end with an assertion.

## Navigation, Setup, Data, and Artifacts

Tests default to direct navigation to the narrowest user-relevant entry point. API setup is allowed only for preconditions outside the behavior under test. Mocks and network intercepts are restricted to external dependencies, rare error states, third-party services, and deterministic boundary conditions.

Test-owned isolated data is required by default. Prefer disposable environments, then namespaced test data, then explicit cleanup. Cleanup must not mask the original test failure.

Traces, screenshots, and videos are captured on failure or retry by default. Authentication state, payments, personal data, secrets, and session-bearing screens require safeguards. Stored auth state is security-sensitive because it can contain cookies and headers.

## TypeScript Support-Code Standards

Strict scope: fixtures, helpers, factories, data builders, auth utilities, API adapters, test data transforms, reusable assertions, and support modules.

Light scope: direct Playwright test bodies, simple browser action sequences, and one-off procedural assertions.

Enforced support-code standards:

- Prefer O(1), O(N), or O(N log N) algorithms.
- Document Big-O only for exported or reusable non-trivial support functions.
- Maximum conditional nesting depth is 1.
- Use guard clauses and early returns.
- Do not mutate input parameters.
- Return new data structures.
- Isolate side effects from pure logic.
- Inject dependencies through parameters or higher-order functions.
- Do not hardcode external services, data sources, or configuration inside core logic.
- Depend on function signatures or interfaces, not concrete implementations.
- Use structured JSDoc for exported or reusable support interfaces.
- Avoid inline operational comments.
```

- [ ] **Step 3: Create the canonical review skill**

Create `skills/playwright-policy/skills/playwright-review/SKILL.md`:

````md
---
name: playwright-review
description: Structured review policy for Playwright TypeScript tests, support code, config, and generated adapters.
---

# Playwright Policy Review Rules

Source grounding: Ponytail-style review skill adapted for Playwright. Official Playwright docs are normative for resilient locators, web-first assertions, test isolation, fixtures, auth-state handling, and locator APIs over ElementHandle.

## Purpose

Structured review skill for Playwright + TypeScript. It detects violations of official Playwright-derived rules, strict common pitfalls, enforceable team rules, security-sensitive auth/state mistakes, schema defects, adapter drift, and invalid exceptions.

## Review Modes

PR Review Mode is the default for changed code. Scope includes changed spec files, changed fixtures, changed Playwright helpers, changed auth setup, changed Playwright config, and changed CI-relevant Playwright settings.

Expansion model: diff-first plus hybrid dependency-context expansion. Expansion includes static imports from changed files, `playwright.config.ts`, fixture modules, auth setup files, storage-state policy files, helper modules used by changed specs, and CI settings that affect Playwright behavior.

Only `blocker` findings fail PR Review Mode.

Audit Mode is broader repo analysis. Audit Mode is non-blocking and may produce entries compatible with an optional consumer-side `DEBT.md`.

Debt priorities:

- P0: security or severe flakiness risk.
- P1: recurring reliability risk.
- P2: maintainability drag.
- P3: optional simplification.

## Finding Contract

Every finding must use this structure:

```yaml
severity: blocker | warning | note
source: PW-CORE-* | PW-PIT-* | PW-BP-* | PW-EX-* | schema | adapter-drift | security-auth-state
location: path:line or stable context
problem: concise statement of the violation
replacement: concrete design-level replacement
exceptionRule: required | allowed | not-allowed | existing PW-EX-*
```

## Severity Model

Blockers include violations of `PW-CORE-*`, strict `PW-PIT-*`, enforceable `PW-BP-*`, security-sensitive auth/state policy, schema validity, adapter drift, and exception validity.

Warnings include non-enforceable best-practice deviations, maintainability risks, deeper-than-preferred nesting in test bodies, and unclear but non-blocking helper boundaries.

Notes include optional simplification, readability suggestions, and style cleanup.

## Strict Common Pitfalls Seed Set

- Brittle CSS or XPath selectors when user-facing locators are viable.
- ElementHandle usage instead of locators.
- Manual sleeps or timeouts instead of Playwright auto-waiting or web-first assertions.
- Non-retrying assertions for UI state.
- Ambiguous generic assertions for UI-facing checks.
- Serial or order-dependent tests.
- Shared mutable state across tests.
- Unsafe checked-in auth state.
- Hidden POM indirection without approved exception.
- Broad interaction helpers owning locators and flows.
- Fixtures that hide user journeys or broad page behavior.
- Over-broad fixtures.
- Multiple top-level `test.describe` blocks per file without exception.
- Config changes that reduce CI trace/debuggability.

## Best Practices Seed Set

- User-facing locators by role, text, label, and test id when appropriate.
- Web-first assertions.
- Test-level independence.
- Local setup over global coupling.
- Fixtures only for meaningful shared setup.
- Explicit auth-state lifecycle.
- Descriptive test titles.
- Minimal helper functions before classes.
- Project-aware config.
- CI traces, screenshots, and videos tuned for diagnosis.
- No-POM-by-default reviewability.
- Engineering-standards category for support TypeScript.

## POM-Equivalent Detection

Flag POM-equivalent patterns even when no class is named "Page Object." POM-equivalent modules often own locators, navigation, page state, assertions, broad user flows, or hide user-observable behavior from the spec.
````

- [ ] **Step 4: Create official core rules, team practices, exceptions, schema, projection contract, and versioning docs**

Create `skills/playwright-policy/CORE_RULES.md`:

````md
# Core Rules

## Purpose

Explicit `PW-CORE-*` records manually curated from official Playwright docs. Official docs are the normative baseline. Freshness expires after 90 days in consumer validation as a warning.

## PW-CORE-001 - Test user-visible behavior

```yaml
id: PW-CORE-001
type: core
severity: blocker
sourceUrl: https://playwright.dev/docs/best-practices
sourceSection: Testing philosophy
lastReviewed: 2026-06-18
docVersionOrDateObserved: 2026-06-18
rationale: Playwright tests should validate behavior visible to users or observable at meaningful system boundaries rather than implementation details.
```

## PW-CORE-002 - Keep tests isolated and independently runnable

```yaml
id: PW-CORE-002
type: core
severity: blocker
sourceUrl: https://playwright.dev/docs/best-practices
sourceSection: Make tests as isolated as possible
lastReviewed: 2026-06-18
docVersionOrDateObserved: 2026-06-18
rationale: Tests must not depend on execution order or shared mutable state.
```

## PW-CORE-003 - Prefer resilient user-facing locators

```yaml
id: PW-CORE-003
type: core
severity: blocker
sourceUrl: https://playwright.dev/docs/best-practices
sourceSection: Use locators
lastReviewed: 2026-06-18
docVersionOrDateObserved: 2026-06-18
rationale: Locators should be resilient and based on how users perceive the page where possible.
```

## PW-CORE-004 - Use web-first assertions and locator APIs

```yaml
id: PW-CORE-004
type: core
severity: blocker
sourceUrl: https://playwright.dev/docs/best-practices
sourceSection: Use web first assertions
lastReviewed: 2026-06-18
docVersionOrDateObserved: 2026-06-18
rationale: Web-first assertions auto-retry and reduce flaky UI-state checks.
```

## PW-CORE-005 - Treat authentication state as security-sensitive

```yaml
id: PW-CORE-005
type: core
severity: blocker
sourceUrl: https://playwright.dev/docs/auth
sourceSection: Introduction
lastReviewed: 2026-06-18
docVersionOrDateObserved: 2026-06-18
rationale: Stored browser state can contain sensitive cookies and headers and must not be casually checked in or exposed through artifacts.
```

## PW-CORE-006 - Avoid ElementHandle for test interactions

```yaml
id: PW-CORE-006
type: core
severity: blocker
sourceUrl: https://playwright.dev/docs/api/class-elementhandle
sourceSection: ElementHandle
lastReviewed: 2026-06-18
docVersionOrDateObserved: 2026-06-18
rationale: Locator APIs are preferred because they support Playwright auto-waiting and web-first patterns.
```
````

Create these remaining files with the exact names and headings:

`skills/playwright-policy/TEAM_PRACTICES.md`:

````md
# Team Practices

## Purpose

Repository-specific enforceable or advisory policy. Team practices may tighten or fill gaps around Playwright guidance. They must not contradict the `PW-CORE-*` official-rule baseline.

## Sections

1. Best Practices
2. Common Pitfalls
3. Engineering Standards
4. Tag and Annotation Standards
5. Test ID Attribute Policy

## Required Test ID Policy

```yaml
testIdAttribute: data-testid
```

## Tags and Annotations

Tags and annotations must follow the consuming project's existing team standard when one exists. If no standard exists, define a controlled vocabulary limited to routing, ownership, risk, environment, and test type. Ad hoc tags in specs are forbidden.

## PW-BP-ENG-001 - Support functions must be pure by default

```yaml
id: PW-BP-ENG-001
type: best-practice
category: engineering-standards
severity: blocker
scope:
  appliesTo:
    - support-code
  excludes:
    - direct-test-body
enforcement: enforceable
source: team
exceptionPolicy: PW-EX required
```

Reusable support functions must not mutate input parameters. Return new data structures and isolate I/O at explicit boundaries.

## PW-PIT-POM-001 - Hidden POM indirection is prohibited by default

```yaml
id: PW-PIT-POM-001
type: common-pitfall
category: no-pom-by-default
severity: blocker
scope:
  appliesTo:
    - support-code
    - spec-code
source: hybrid
exceptionPolicy: PW-EX required
```

Helpers, fixtures, and classes must not own broad page behavior, page state, navigation, locators, and assertions unless a centralized exception exists.
````

`skills/playwright-policy/EXCEPTIONS.md`:

`````md
# Exceptions

## Purpose

Centralized exception registry. Exceptions are waivers, not alternative standards.

## Required Fields

Each exception must include `id`, `rule`, `scope`, `reason`, `owner`, `expiry` or `reviewTrigger`, `status`, `created`, and `lastReviewed`.

## Active Exceptions

No active exceptions.

## Code Reference Format

Code may reference an exception only by stable ID, such as `PW-EX-001`. The full justification must live here, not inline.

## Non-Waivable Rules

Serial mode is prohibited and not waivable. A large single E2E test may be approved instead when continuity is the behavior under test.

## Example Format

This example is documentation only and is ignored by validation because it is inside a fenced code block.

````md
## PW-EX-001 - Checkout continuity journey

```yaml
id: PW-EX-001
rule: PW-PIT-LARGE-E2E-001
scope:
  files:
    - tests/checkout/checkout-full-flow.spec.ts
reason: Continuity across cart, payment, and confirmation is the behavior under test.
owner: qa-platform
status: active
created: 2026-06-18
lastReviewed: 2026-06-18
reviewTrigger: Review when checkout flow is split into independent service-backed checkpoints.
expires: null
```

This exception allows one large E2E test. It does not allow serial mode.
````
`````

`skills/playwright-policy/SCHEMA.md`:

````md
# Schema

## Purpose

Defines human-readable and machine-validation requirements for canonical records, exceptions, generated adapters, and optional baselines.

## Rule ID Namespaces

- `PW-CORE-*`: official Playwright-derived canonical rules.
- `PW-BP-*`: team best practices.
- `PW-PIT-*`: common pitfalls.
- `PW-EX-*`: approved exceptions.

## Required Metadata

`PW-CORE-*` records require `id`, `type: core`, `severity: blocker`, `sourceUrl`, `sourceSection`, `lastReviewed`, `docVersionOrDateObserved`, and `rationale`. Freshness expires after 90 days.

`PW-BP-*` records require `id`, `type: best-practice`, `category`, `severity`, `scope`, `enforcement`, `source`, and `exceptionPolicy`.

`PW-PIT-*` records require `id`, `type: common-pitfall`, `category`, `severity: blocker`, `scope`, `source`, and `exceptionPolicy`.

`PW-EX-*` records require `id`, `rule`, `scope`, `reason`, `owner`, `status`, `created`, `lastReviewed`, `reviewTrigger`, and `expires`.

## Optional Legacy Baseline

Baseline entries are allowed but not required. They must use rule-specific stable context, not whole-file exemptions.
````

`skills/playwright-policy/PROJECTION_CONTRACT.md`:

````md
# Projection Contract

## Purpose

Defines how canonical policy files are projected into consuming repository adapter files.

## Adapter Snapshot Requirements

Every generated adapter snapshot must include `sourcePackageVersion`, `sourceChecksums`, `generatedAt`, `targetHost`, and `projectionTool`.

## Drift Rules

Adapter drift is a blocker. Validation fails when generated adapter checksums do not match canonical files, adapter source package version is missing, adapter target host metadata is missing, mandatory policy sections are omitted, or generated snapshots contain stale or hand-edited rule text.

## MVP Adapter Targets

MVP generated snapshots target `AGENTS.md` and GitHub Copilot repository instructions.
````

`skills/playwright-policy/VERSIONING.md`:

````md
# Versioning

## Policy Versioning

Use semantic policy versioning.

- MAJOR: new blockers, stricter blocker behavior, breaking schema changes.
- MINOR: new warnings, advisory rules, non-blocking checks.
- PATCH: wording fixes, source refreshes, typo fixes, non-behavioral updates.

## Upgrade Posture

Consuming repositories may allow automatic patch and minor update proposals. Major upgrades require manual approval because they may introduce blockers or invalidate exceptions.

## Package Contents

The upstream policy package ships only canonical files: `skills/playwright/SKILL.md`, `skills/playwright-review/SKILL.md`, `CORE_RULES.md`, `TEAM_PRACTICES.md`, `EXCEPTIONS.md`, `SCHEMA.md`, `PROJECTION_CONTRACT.md`, and `VERSIONING.md`.
````

- [ ] **Step 5: Run the focused policy test and verify it fails on missing validator/projections**

Run:

```powershell
npm test -- tests/playwright-policy.test.ts
```

Expected: FAIL because the validator/projection module and generated snapshots do not exist yet.

- [ ] **Step 6: Commit canonical policy package files**

Run:

```powershell
git add skills/playwright-policy
git commit -m "feat: add canonical Playwright policy pack"
```

Expected: commit succeeds with the canonical policy package files.

## Task 10: Policy Projection and Drift Validator

**Files:**
- Create: `scripts/copilot/playwright-policy/project-policy.ts`
- Create: `scripts/copilot/project-playwright-policy.ts`
- Create: `scripts/copilot/validate-playwright-policy.ts`
- Modify: `package.json`
- Test: `tests/playwright-policy.test.ts`

- [ ] **Step 1: Implement deterministic policy snapshot and validation helpers**

Create `scripts/copilot/playwright-policy/project-policy.ts`:

```ts
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

export const CANONICAL_POLICY_FILES = [
  'skills/playwright/SKILL.md',
  'skills/playwright-review/SKILL.md',
  'CORE_RULES.md',
  'TEAM_PRACTICES.md',
  'EXCEPTIONS.md',
  'SCHEMA.md',
  'PROJECTION_CONTRACT.md',
  'VERSIONING.md'
];

export type PolicySnapshot = {
  sourcePackageVersion: string;
  sourceChecksums: Record<string, string>;
  generatedAt: string;
  projectionTool: string;
};

export type PolicyValidationOptions = {
  policyRoot?: string;
  generatedRoot?: string;
  generatedAt?: string;
  currentDate?: string;
};

export type PolicyValidationResult = {
  errors: string[];
  warnings: string[];
};

export function buildPolicySnapshot(policyRoot = 'skills/playwright-policy', generatedAt = new Date().toISOString()): PolicySnapshot {
  const packageJson = JSON.parse(readFileSync(join(policyRoot, 'package.json'), 'utf8')) as { version?: string };
  const sourceChecksums: Record<string, string> = {};

  for (const file of CANONICAL_POLICY_FILES) {
    const content = readFileSync(join(policyRoot, file), 'utf8');
    sourceChecksums[file] = sha256(content);
  }

  return {
    sourcePackageVersion: packageJson.version ?? '0.0.0',
    sourceChecksums,
    generatedAt,
    projectionTool: 'scripts/copilot/playwright-policy/project-policy.ts'
  };
}

export function buildAdapterSnapshot(snapshot: PolicySnapshot, targetHost: 'agents' | 'github-copilot'): string {
  const metadata = [
    '---',
    `sourcePackageVersion: ${snapshot.sourcePackageVersion}`,
    `generatedAt: ${snapshot.generatedAt}`,
    `targetHost: ${targetHost}`,
    `projectionTool: ${snapshot.projectionTool}`,
    'sourceChecksums:'
  ];

  for (const file of CANONICAL_POLICY_FILES) {
    metadata.push(`  ${file}: ${snapshot.sourceChecksums[file]}`);
  }

  metadata.push('---');

  return [
    ...metadata,
    '',
    '# Playwright Policy Adapter Snapshot',
    '',
    'Generated from `skills/playwright-policy`. Do not hand edit; update canonical files and regenerate.',
    '',
    '## Playwright Policy Authoring Rules',
    '',
    '- Test user-observable behavior and meaningful system boundaries.',
    '- Keep tests isolated and independently runnable.',
    '- Prefer resilient Playwright locators in this order: role, label/text/placeholder/alt/title, configured test id, scoped CSS, XPath by exception only.',
    '- Use web-first locator assertions for UI state.',
    '- Treat authentication state and artifacts as security-sensitive.',
    '- Prefer local locators and minimal helpers over POM or POM-equivalent indirection.',
    '',
    '## Official Core Rules',
    '',
    '- `CORE_RULES.md` contains checksum-tracked `PW-CORE-*` records for official Playwright guidance.',
    '- Consumer validation warns when official-doc freshness metadata is older than 90 days.',
    '',
    '## Playwright Policy Review Rules',
    '',
    '- Review changed tests, fixtures, helpers, auth setup, Playwright config, and CI-relevant settings.',
    '- Emit structured findings with severity, source, location, problem, replacement, and exceptionRule.',
    '- Fail PR review only on blockers.',
    '- Convert legacy non-diff findings into audit or debt candidates.',
    '',
    '## Drift Contract',
    '',
    '- Adapter drift is a blocker.',
    '- Missing source package version, target host, checksum metadata, or mandatory policy sections is a blocker.',
    '- Canonical policy files are authoritative over generated adapters.',
    ''
  ].join('\n');
}

export function validatePolicyPack(options: PolicyValidationOptions = {}): PolicyValidationResult {
  const policyRoot = options.policyRoot ?? 'skills/playwright-policy';
  const generatedRoot = options.generatedRoot ?? 'generated/playwright-policy';
  const generatedAt = options.generatedAt ?? '2026-06-18T00:00:00.000Z';
  const currentDate = options.currentDate ?? '2026-06-18';
  const errors: string[] = [];
  const warnings: string[] = [];

  for (const file of CANONICAL_POLICY_FILES) {
    if (!existsSync(join(policyRoot, file))) {
      errors.push(`Missing canonical policy file: ${file}`);
    }
  }

  if (!existsSync(join(policyRoot, 'package.json'))) {
    errors.push('Missing policy package metadata: package.json');
  }

  if (errors.length > 0) {
    return { errors, warnings };
  }

  const exceptionsContent = readFileSync(join(policyRoot, 'EXCEPTIONS.md'), 'utf8');
  const activeExceptions = stripFencedCodeBlocks(exceptionsContent);
  const allContent = readPolicyTree(policyRoot).replace(exceptionsContent, '');
  const exceptions = extractIds(activeExceptions, /PW-EX-\d{3}/g);
  const referencedExceptions = extractIds(stripFencedCodeBlocks(allContent), /PW-EX-\d{3}/g);
  const undefinedExceptions = [...referencedExceptions].filter((id) => !exceptions.has(id));

  if (undefinedExceptions.length > 0) {
    errors.push('EXCEPTIONS.md must define every referenced PW-EX-* id.');
  }

  const coreRulesContent = readFileSync(join(policyRoot, 'CORE_RULES.md'), 'utf8');
  const coreRuleMetadataErrors = validateCoreRuleMetadata(coreRulesContent);

  for (const error of coreRuleMetadataErrors) {
    errors.push(error);
  }

  if (hasStaleCoreRules(coreRulesContent, currentDate)) {
    warnings.push('CORE_RULES.md has stale PW-CORE-* freshness metadata.');
  }

  for (const required of ['PW-CORE-*', 'PW-BP-*', 'PW-PIT-*', 'PW-EX-*']) {
    if (!readFileSync(join(policyRoot, 'SCHEMA.md'), 'utf8').includes(required)) {
      errors.push(`SCHEMA.md must document ${required}.`);
    }
  }

  const snapshot = buildPolicySnapshot(policyRoot, generatedAt);
  const expectedAgents = buildAdapterSnapshot(snapshot, 'agents');
  const expectedCopilot = buildAdapterSnapshot(snapshot, 'github-copilot');
  const adapterChecks = [
    { path: join(generatedRoot, 'AGENTS.md'), expected: expectedAgents },
    { path: join(generatedRoot, 'github-copilot-instructions.md'), expected: expectedCopilot }
  ];

  for (const adapter of adapterChecks) {
    if (!existsSync(adapter.path)) {
      errors.push(`Missing generated adapter: ${relative('.', adapter.path)}`);
      continue;
    }

    const actual = readFileSync(adapter.path, 'utf8').replace(/\r\n/g, '\n');

    if (actual !== adapter.expected) {
      errors.push(`${relative('.', adapter.path).replace(/\\/g, '/')} has adapter drift.`);
    }
  }

  return { errors, warnings };
}

function sha256(content: string) {
  return createHash('sha256').update(content.replace(/\r\n/g, '\n')).digest('hex');
}

function extractIds(content: string, pattern: RegExp) {
  return new Set(content.match(pattern) ?? []);
}

function readPolicyTree(policyRoot: string) {
  return CANONICAL_POLICY_FILES.map((file) => readFileSync(join(policyRoot, file), 'utf8')).join('\n');
}

function stripFencedCodeBlocks(content: string) {
  return content.replace(/```[\s\S]*?```/g, '');
}

function validateCoreRuleMetadata(content: string) {
  const errors: string[] = [];
  const records = content.split(/^## PW-CORE-/gm).slice(1);
  const requiredFields = [
    'id:',
    'type: core',
    'severity: blocker',
    'sourceUrl:',
    'sourceSection:',
    'lastReviewed:',
    'docVersionOrDateObserved:',
    'rationale:'
  ];

  for (const record of records) {
    const id = `PW-CORE-${record.split(/\s/)[0]}`;

    for (const field of requiredFields) {
      if (!record.includes(field)) {
        errors.push(`CORE_RULES.md ${id} missing ${field}`);
      }
    }
  }

  if (records.length === 0) {
    errors.push('CORE_RULES.md must define at least one PW-CORE-* record.');
  }

  return errors;
}

function hasStaleCoreRules(content: string, currentDate: string) {
  const current = new Date(`${currentDate}T00:00:00.000Z`).getTime();
  const reviewedDates = [...content.matchAll(/lastReviewed:\s*(\d{4}-\d{2}-\d{2})/g)].map((match) => match[1]);

  return reviewedDates.some((date) => {
    const reviewed = new Date(`${date}T00:00:00.000Z`).getTime();
    const ageInDays = Math.floor((current - reviewed) / 86_400_000);
    return ageInDays > 90;
  });
}
```

- [ ] **Step 2: Add the explicit adapter projection command**

Create `scripts/copilot/project-playwright-policy.ts`:

```ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildAdapterSnapshot, buildPolicySnapshot } from './playwright-policy/project-policy.js';

const generatedRoot = 'generated/playwright-policy';
const snapshot = buildPolicySnapshot('skills/playwright-policy', '2026-06-18T00:00:00.000Z');

mkdirSync(generatedRoot, { recursive: true });
writeFileSync(join(generatedRoot, 'AGENTS.md'), buildAdapterSnapshot(snapshot, 'agents'));
writeFileSync(join(generatedRoot, 'github-copilot-instructions.md'), buildAdapterSnapshot(snapshot, 'github-copilot'));

console.log('Projected Playwright policy adapters.');
```

- [ ] **Step 3: Add the CLI wrapper**

Create `scripts/copilot/validate-playwright-policy.ts`:

```ts
import { validatePolicyPack } from './playwright-policy/project-policy.js';

const result = validatePolicyPack();

for (const warning of result.warnings) {
  console.warn(warning);
}

for (const error of result.errors) {
  console.error(error);
}

if (result.errors.length > 0) {
  process.exitCode = 1;
} else {
  console.log('Validated Playwright policy pack.');
}
```

- [ ] **Step 4: Add the npm update and validation scripts**

Modify `package.json` scripts to include:

```json
"update:playwright-policy": "tsx scripts/copilot/project-playwright-policy.ts",
"validate:playwright-policy": "tsx scripts/copilot/validate-playwright-policy.ts"
```

The scripts block should contain:

```json
{
  "test": "vitest run tests --exclude \"tests/fixtures/**\"",
  "typecheck": "tsc --noEmit",
  "validate:skills": "tsx scripts/copilot/validate-skills.ts",
  "update:playwright-policy": "tsx scripts/copilot/project-playwright-policy.ts",
  "validate:playwright-policy": "tsx scripts/copilot/validate-playwright-policy.ts",
  "validate:hooks": "tsx scripts/copilot/validate-hooks.ts",
  "guards": "tsx scripts/copilot/guards/detect-networkidle-sleeps.ts tests/fixtures && tsx scripts/copilot/guards/detect-fixme-only-healing.ts tests/fixtures && tsx scripts/copilot/guards/detect-unannotated-tests.ts tests/fixtures",
  "annotations:validate": "tsx scripts/copilot/annotation/validate-pw-annotations.ts tests/fixtures/annotated.spec.ts"
}
```

- [ ] **Step 5: Run the focused policy test and verify it fails on missing generated adapters**

Run:

```powershell
npm test -- tests/playwright-policy.test.ts
```

Expected: FAIL only because `generated/playwright-policy/AGENTS.md` and `generated/playwright-policy/github-copilot-instructions.md` do not exist.

- [ ] **Step 6: Commit the validator and projector**

Run:

```powershell
git add scripts/copilot/playwright-policy/project-policy.ts scripts/copilot/project-playwright-policy.ts scripts/copilot/validate-playwright-policy.ts package.json package-lock.json
git commit -m "feat: validate Playwright policy projections"
```

Expected: commit succeeds with validator code and package script updates. If `package-lock.json` is unchanged, omit it from `git add`.

## Task 11: Generated Policy Adapter Snapshots

**Files:**
- Create: `generated/playwright-policy/AGENTS.md`
- Create: `generated/playwright-policy/github-copilot-instructions.md`
- Test: `tests/playwright-policy.test.ts`

- [ ] **Step 1: Generate adapter snapshots with the explicit update command**

Run:

```powershell
npm run update:playwright-policy
```

Expected: PASS with `Projected Playwright policy adapters.` and creates `generated/playwright-policy/AGENTS.md` plus `generated/playwright-policy/github-copilot-instructions.md`.

- [ ] **Step 2: Inspect generated adapter snapshot metadata**

Both files must contain these sections:

```md
## Playwright Policy Authoring Rules
## Playwright Policy Review Rules
## Drift Contract
```

Both files must also contain deterministic metadata:

```yaml
sourcePackageVersion: 0.1.0
generatedAt: 2026-06-18T00:00:00.000Z
sourceChecksums:
```

- [ ] **Step 3: Run focused policy tests**

Run:

```powershell
npm test -- tests/playwright-policy.test.ts
```

Expected: PASS.

- [ ] **Step 4: Run policy CLI validation**

Run:

```powershell
npm run validate:playwright-policy
```

Expected: PASS with `Validated Playwright policy pack.`

- [ ] **Step 5: Commit generated adapters**

Run:

```powershell
git add generated/playwright-policy
git commit -m "feat: project Playwright policy adapters"
```

Expected: commit succeeds with the two generated adapter snapshots.

## Task 12: Policy Pack Documentation Integration

**Files:**
- Modify: `.github/copilot-instructions.md`
- Modify: `docs/agents/cornerstone-playwright.md`
- Test: `tests/playwright-policy.test.ts`

- [ ] **Step 1: Update Copilot instructions with policy pack gate**

Add this to `.github/copilot-instructions.md` under `Rules:`:

```md
- Use the generated Playwright policy adapter at `generated/playwright-policy/github-copilot-instructions.md` for test authoring and review policy.
- Treat `skills/playwright-policy` as canonical source; do not hand-edit generated policy adapter snapshots.
- Run `npm run validate:playwright-policy` after changing policy files or generated adapters.
```

Add this to the evidence command list or evidence template area:

````md
Playwright policy validation:

```powershell
npm run validate:playwright-policy
```
````

- [ ] **Step 2: Update agent docs with Ponytail-style architecture**

Add this section to `docs/agents/cornerstone-playwright.md`:

````md
## Playwright Policy Pack

The repo includes a Ponytail-style Playwright policy pack under `skills/playwright-policy`.

Canonical files:

- `skills/playwright-policy/skills/playwright/SKILL.md`
- `skills/playwright-policy/skills/playwright-review/SKILL.md`
- `skills/playwright-policy/CORE_RULES.md`
- `skills/playwright-policy/TEAM_PRACTICES.md`
- `skills/playwright-policy/EXCEPTIONS.md`
- `skills/playwright-policy/SCHEMA.md`
- `skills/playwright-policy/PROJECTION_CONTRACT.md`
- `skills/playwright-policy/VERSIONING.md`

Generated adapter snapshots live under `generated/playwright-policy`. They are committed so consumers can inspect and pin host-specific instructions, but canonical files remain authoritative.

Validation command:

```powershell
npm run validate:playwright-policy
```

Projection update command:

```powershell
npm run update:playwright-policy
```

This follows Ponytail's portability pattern: reusable behavior lives in canonical `skills/` files, host-specific files are adapters, and drift between canonical policy and adapters is a blocker.
````

Add this section:

```md
## Playwright Policy Grounding

The policy baseline follows official Playwright guidance:

- Tests verify user-visible behavior rather than implementation details.
- Tests are isolated and independently runnable.
- Locators prefer user-facing attributes and Playwright locator APIs.
- UI assertions use web-first locator assertions.
- Authentication state is security-sensitive and must not be checked in.
- `ElementHandle` is discouraged in favor of locators and web-first assertions.
```

- [ ] **Step 3: Run docs-sensitive validation**

Run:

```powershell
npm run validate:playwright-policy
npm run validate:skills
```

Expected: both commands PASS.

- [ ] **Step 4: Commit policy docs integration**

Run:

```powershell
git add .github/copilot-instructions.md docs/agents/cornerstone-playwright.md
git commit -m "docs: document Playwright policy pack"
```

Expected: commit succeeds with the two docs files.

## Task 13: Full Verification With Policy Pack Gate

**Files:**
- Modify: none unless verification exposes a defect

- [ ] **Step 1: Run full test suite**

Run:

```powershell
npm test
```

Expected: PASS.

- [ ] **Step 2: Run typecheck**

Run:

```powershell
npm run typecheck
```

Expected: PASS.

- [ ] **Step 3: Run skill validation**

Run:

```powershell
npm run validate:skills
```

Expected: PASS with the current required skill count.

- [ ] **Step 4: Regenerate Playwright policy adapters**

Run:

```powershell
npm run update:playwright-policy
```

Expected: PASS with `Projected Playwright policy adapters.` and no unexpected git diff if adapters were already current.

- [ ] **Step 5: Run Playwright policy validation**

Run:

```powershell
npm run validate:playwright-policy
```

Expected: PASS with `Validated Playwright policy pack.`

- [ ] **Step 6: Run hook validation**

Run:

```powershell
npm run validate:hooks
```

Expected: PASS.

- [ ] **Step 7: Run guard validation**

Run:

```powershell
npm run guards
```

Expected: PASS.

- [ ] **Step 8: Run annotation validation**

Run:

```powershell
npm run annotations:validate
```

Expected: PASS.

- [ ] **Step 9: Inspect git status and log**

Run:

```powershell
git status --short --branch
git log --oneline -12
```

Expected: worktree clean, branch ahead of `origin/main` by the existing source-skill commits plus policy-pack implementation commits.

- [ ] **Step 10: Push the branch**

Run:

```powershell
git push origin main
```

Expected: push succeeds to `https://github.com/gustavo-meilus/playwright-skills`.

## Self-Review

Spec coverage:

- Compares `input.md` gap to implementation: covered by expanded inventory and docs integration.
- Copies selected Matt Pocock skills: covered by Task 3.
- Copies selected Superpowers skills: covered by Task 4.
- Adds `playwright-annotation-quality-review`: covered by Task 5.
- Updates validator and tests: covered by Tasks 1 and 2.
- Updates docs and Copilot workflow: covered by Task 6.
- Adds Ponytail-style canonical Playwright policy files including explicit `CORE_RULES.md`: covered by Task 9.
- Adds generated adapter snapshots, explicit `update:playwright-policy`, and checksum drift validation: covered by Tasks 10 and 11.
- Adds schema, exception, adapter, and policy validation coverage: covered by Tasks 8 and 10.
- Adds policy docs and validation gate: covered by Task 12.
- Runs acceptance commands: covered by Tasks 7 and 13.

Placeholder scan:

- No unresolved placeholder markers are present.
- The `<directory-name>` and similar tokens appear only inside reusable body templates, followed by concrete mappings for each file.

Type consistency:

- Test imports match exports defined in Task 2.
- Required skill count is 26 in tests, CLI, and expected validation output.
- Skill names match the approved design and directory names.
