# Source Skill Copy Adaptation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Copy the selected Matt Pocock and Superpowers source skills into this repo as Playwright-specific project skills, then validate that the skill inventory satisfies `input.md` and the approved design.

**Architecture:** Keep GitHub Copilot project skills in `.github/skills/<skill>/SKILL.md`, using official `name` and `description` frontmatter plus source/adaptation notes in each copied skill. Strengthen `scripts/copilot/validate-skills.ts` so the repo itself verifies required skills, frontmatter, naming, and source-adaptation metadata.

**Tech Stack:** TypeScript, Node.js `fs`/`path`, Vitest, GitHub Copilot project skill layout, Markdown skills.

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

## Self-Review

Spec coverage:

- Compares `input.md` gap to implementation: covered by expanded inventory and docs integration.
- Copies selected Matt Pocock skills: covered by Task 3.
- Copies selected Superpowers skills: covered by Task 4.
- Adds `playwright-annotation-quality-review`: covered by Task 5.
- Updates validator and tests: covered by Tasks 1 and 2.
- Updates docs and Copilot workflow: covered by Task 6.
- Runs acceptance commands: covered by Task 7.

Placeholder scan:

- No unresolved placeholder markers are present.
- The `<directory-name>` and similar tokens appear only inside reusable body templates, followed by concrete mappings for each file.

Type consistency:

- Test imports match exports defined in Task 2.
- Required skill count is 26 in tests, CLI, and expected validation output.
- Skill names match the approved design and directory names.
