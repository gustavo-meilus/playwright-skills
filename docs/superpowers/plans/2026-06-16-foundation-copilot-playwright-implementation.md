# Foundation Copilot Playwright Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Align the Cornerstone Playwright Copilot ecosystem with official GitHub Copilot hook/skill conventions and close the missing planning-skill/template gap.

**Architecture:** Keep the repo as a standalone Copilot CLI ecosystem. Runtime files live under `.github/`, workflow packet templates live beside owning skills under `references/`, and local TypeScript validators enforce the official hook shape plus required foundation skills.

**Tech Stack:** GitHub Copilot custom agents, Copilot skills, Copilot hooks JSON, Node.js, TypeScript, tsx, Vitest, Playwright test guidance files.

---

## File Structure

- Modify `.github/hooks/cornerstone-playwright-guardrails.json`: replace legacy top-level event objects with official `{ "version": 1, "hooks": { ... } }` shape.
- Create `scripts/copilot/hooks/classify-prompt.mjs`: conservative no-op command target for `userPromptSubmitted`.
- Create `scripts/copilot/hooks/pre-tool-guard.mjs`: conservative no-op command target for `preToolUse`.
- Create `scripts/copilot/hooks/post-tool-validate.mjs`: conservative no-op command target for `postToolUse`.
- Create `scripts/copilot/hooks/error-report.mjs`: conservative no-op command target for `errorOccurred`.
- Modify `scripts/copilot/validate-hooks.ts`: validate official hook schema and reject legacy schema.
- Modify `scripts/copilot/validate-skills.ts`: require the 11th foundation skill, `playwright-plan-from-prd`.
- Create `tests/hooks.test.ts`: unit tests for hook validator behavior.
- Modify `package.json`: add `tests/hooks.test.ts` to `npm test`.
- Create `.github/skills/playwright-plan-from-prd/SKILL.md`: planning bridge from PRD/manual QA notes to Playwright scenario packets.
- Create `.github/skills/playwright-plan-from-prd/references/plan-template.md`: exact plan output template.
- Create `.github/skills/playwright-generate-scenario/references/scenario-packet-template.md`: exact scenario packet template.
- Create `.github/skills/playwright-heal-failure/references/healing-packet-template.md`: exact healing packet template.
- Create `.github/skills/playwright-spec-review/references/spec-review-template.md`: exact spec review template.
- Create `.github/skills/playwright-quality-review/references/quality-review-template.md`: exact quality review template.
- Create `.github/skills/playwright-verification-before-completion/references/evidence-template.md`: exact verification evidence template.
- Modify `.github/skills/playwright-generate-scenario/SKILL.md`: reference scenario packet template.
- Modify `.github/skills/playwright-heal-failure/SKILL.md`: reference healing packet template.
- Modify `.github/skills/playwright-spec-review/SKILL.md`: reference spec review template.
- Modify `.github/skills/playwright-quality-review/SKILL.md`: reference quality review template.
- Modify `.github/skills/playwright-verification-before-completion/SKILL.md`: reference evidence template.

### Task 1: Hook Validator Test Coverage

**Files:**
- Create: `tests/hooks.test.ts`

- [ ] **Step 1: Write failing validator tests**

Create `tests/hooks.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { validateHookConfig } from '../scripts/copilot/validate-hooks.js';

const officialConfig = {
  version: 1,
  hooks: {
    sessionStart: [
      {
        type: 'prompt',
        prompt: 'Local Cornerstone Playwright Copilot ecosystem active. Use .github/agents and .github/skills.'
      }
    ],
    userPromptSubmitted: [
      {
        type: 'command',
        command: 'node scripts/copilot/hooks/classify-prompt.mjs',
        timeoutSec: 10
      }
    ],
    preToolUse: [
      {
        type: 'command',
        command: 'node scripts/copilot/hooks/pre-tool-guard.mjs',
        timeoutSec: 10
      }
    ],
    postToolUse: [
      {
        type: 'command',
        command: 'node scripts/copilot/hooks/post-tool-validate.mjs',
        timeoutSec: 10
      }
    ],
    errorOccurred: [
      {
        type: 'command',
        command: 'node scripts/copilot/hooks/error-report.mjs',
        timeoutSec: 10
      }
    ]
  }
};

describe('validateHookConfig', () => {
  it('accepts the official Copilot hooks shape', () => {
    expect(validateHookConfig(officialConfig)).toEqual([]);
  });

  it('rejects legacy top-level event objects', () => {
    const errors = validateHookConfig({
      sessionStart: { message: 'legacy' },
      preToolUse: { warningOnly: true }
    });

    expect(errors).toContain('Missing required top-level version: 1.');
    expect(errors).toContain('Missing required top-level hooks object.');
    expect(errors).toContain('Legacy top-level hook event "sessionStart" must be moved under hooks.sessionStart.');
    expect(errors).toContain('Legacy top-level hook event "preToolUse" must be moved under hooks.preToolUse.');
  });

  it('requires each configured event value to be an array', () => {
    const errors = validateHookConfig({
      ...officialConfig,
      hooks: {
        ...officialConfig.hooks,
        preToolUse: { type: 'command', command: 'node scripts/copilot/hooks/pre-tool-guard.mjs' }
      }
    });

    expect(errors).toContain('hooks.preToolUse must be an array.');
  });

  it('requires every hook entry to have a type', () => {
    const errors = validateHookConfig({
      ...officialConfig,
      hooks: {
        ...officialConfig.hooks,
        postToolUse: [{ command: 'node scripts/copilot/hooks/post-tool-validate.mjs' }]
      }
    });

    expect(errors).toContain('hooks.postToolUse[0] must include type.');
  });

  it('requires prompt entries to include prompt text', () => {
    const errors = validateHookConfig({
      ...officialConfig,
      hooks: {
        ...officialConfig.hooks,
        sessionStart: [{ type: 'prompt' }]
      }
    });

    expect(errors).toContain('hooks.sessionStart[0] with type "prompt" must include prompt.');
  });

  it('requires command entries to include command, bash, or powershell', () => {
    const errors = validateHookConfig({
      ...officialConfig,
      hooks: {
        ...officialConfig.hooks,
        errorOccurred: [{ type: 'command', timeoutSec: 10 }]
      }
    });

    expect(errors).toContain('hooks.errorOccurred[0] with type "command" must include command, bash, or powershell.');
  });
});
```

- [ ] **Step 2: Run focused test and verify it fails**

Run:

```bash
npx vitest run tests/hooks.test.ts
```

Expected: fails because `scripts/copilot/validate-hooks.ts` does not export `validateHookConfig`.

- [ ] **Step 3: Commit the failing test**

```bash
git add tests/hooks.test.ts
git commit -m "test: cover official Copilot hook validation"
```

### Task 2: Official Hook Validator

**Files:**
- Modify: `scripts/copilot/validate-hooks.ts`

- [ ] **Step 1: Replace validator with exported schema checks**

Replace `scripts/copilot/validate-hooks.ts` with:

```ts
import { readFileSync } from 'node:fs';

const hookPath = '.github/hooks/cornerstone-playwright-guardrails.json';
const requiredHooks = ['sessionStart', 'userPromptSubmitted', 'preToolUse', 'postToolUse', 'errorOccurred'] as const;
const hookTypes = ['prompt', 'command'] as const;

type HookType = (typeof hookTypes)[number];
type JsonObject = Record<string, unknown>;

function isObject(value: unknown): value is JsonObject {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function hasText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function validateHookEntry(eventName: string, index: number, entry: unknown): string[] {
  const path = `hooks.${eventName}[${index}]`;

  if (!isObject(entry)) {
    return [`${path} must be an object.`];
  }

  const errors: string[] = [];
  const type = entry.type;

  if (!hasText(type)) {
    errors.push(`${path} must include type.`);
    return errors;
  }

  if (!hookTypes.includes(type as HookType)) {
    errors.push(`${path}.type must be one of: ${hookTypes.join(', ')}.`);
    return errors;
  }

  if (type === 'prompt' && !hasText(entry.prompt)) {
    errors.push(`${path} with type "prompt" must include prompt.`);
  }

  if (type === 'command' && !hasText(entry.command) && !hasText(entry.bash) && !hasText(entry.powershell)) {
    errors.push(`${path} with type "command" must include command, bash, or powershell.`);
  }

  return errors;
}

export function validateHookConfig(config: unknown): string[] {
  const errors: string[] = [];

  if (!isObject(config)) {
    return ['Hook config must be a JSON object.'];
  }

  if (config.version !== 1) {
    errors.push('Missing required top-level version: 1.');
  }

  if (!isObject(config.hooks)) {
    errors.push('Missing required top-level hooks object.');
  }

  for (const eventName of requiredHooks) {
    if (eventName in config) {
      errors.push(`Legacy top-level hook event "${eventName}" must be moved under hooks.${eventName}.`);
    }
  }

  if (!isObject(config.hooks)) {
    return errors;
  }

  for (const eventName of requiredHooks) {
    if (!(eventName in config.hooks)) {
      errors.push(`Missing hooks.${eventName}.`);
      continue;
    }

    const entries = config.hooks[eventName];

    if (!Array.isArray(entries)) {
      errors.push(`hooks.${eventName} must be an array.`);
      continue;
    }

    entries.forEach((entry, index) => {
      errors.push(...validateHookEntry(eventName, index, entry));
    });
  }

  return errors;
}

const config = JSON.parse(readFileSync(hookPath, 'utf8')) as unknown;
const errors = validateHookConfig(config);

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Validated official hooks: ${requiredHooks.join(', ')}.`);
}
```

- [ ] **Step 2: Run focused hook test and verify it passes**

Run:

```bash
npx vitest run tests/hooks.test.ts
```

Expected: 6 tests pass.

- [ ] **Step 3: Run current hook validation and verify repo config still fails**

Run:

```bash
npm run validate:hooks
```

Expected: fails with messages about missing `version`, missing `hooks`, and legacy top-level events. This proves the validator catches the current invalid schema.

- [ ] **Step 4: Commit validator**

```bash
git add scripts/copilot/validate-hooks.ts
git commit -m "feat: validate official Copilot hook schema"
```

### Task 3: Official Hook Config And Command Targets

**Files:**
- Modify: `.github/hooks/cornerstone-playwright-guardrails.json`
- Create: `scripts/copilot/hooks/classify-prompt.mjs`
- Create: `scripts/copilot/hooks/pre-tool-guard.mjs`
- Create: `scripts/copilot/hooks/post-tool-validate.mjs`
- Create: `scripts/copilot/hooks/error-report.mjs`

- [ ] **Step 1: Replace hook config**

Replace `.github/hooks/cornerstone-playwright-guardrails.json` with:

```json
{
  "version": 1,
  "hooks": {
    "sessionStart": [
      {
        "type": "prompt",
        "prompt": "Local Cornerstone Playwright Copilot ecosystem active. Use .github/agents and .github/skills."
      }
    ],
    "userPromptSubmitted": [
      {
        "type": "command",
        "command": "node scripts/copilot/hooks/classify-prompt.mjs",
        "timeoutSec": 10
      }
    ],
    "preToolUse": [
      {
        "type": "command",
        "command": "node scripts/copilot/hooks/pre-tool-guard.mjs",
        "timeoutSec": 10
      }
    ],
    "postToolUse": [
      {
        "type": "command",
        "command": "node scripts/copilot/hooks/post-tool-validate.mjs",
        "timeoutSec": 10
      }
    ],
    "errorOccurred": [
      {
        "type": "command",
        "command": "node scripts/copilot/hooks/error-report.mjs",
        "timeoutSec": 10
      }
    ]
  }
}
```

- [ ] **Step 2: Add conservative no-op hook command scripts**

Create `scripts/copilot/hooks/classify-prompt.mjs`:

```js
#!/usr/bin/env node

process.exit(0);
```

Create `scripts/copilot/hooks/pre-tool-guard.mjs`:

```js
#!/usr/bin/env node

process.exit(0);
```

Create `scripts/copilot/hooks/post-tool-validate.mjs`:

```js
#!/usr/bin/env node

process.exit(0);
```

Create `scripts/copilot/hooks/error-report.mjs`:

```js
#!/usr/bin/env node

process.exit(0);
```

- [ ] **Step 3: Validate hook config**

Run:

```bash
npm run validate:hooks
```

Expected: passes with `Validated official hooks: sessionStart, userPromptSubmitted, preToolUse, postToolUse, errorOccurred.`

- [ ] **Step 4: Run hook tests**

Run:

```bash
npx vitest run tests/hooks.test.ts
```

Expected: 6 tests pass.

- [ ] **Step 5: Commit hook config and command targets**

```bash
git add .github/hooks/cornerstone-playwright-guardrails.json scripts/copilot/hooks tests/hooks.test.ts package.json
git commit -m "feat: use official Copilot hook config"
```

### Task 4: Include Hook Tests In Standard Test Script

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Update npm test script**

Change the `test` script in `package.json` from:

```json
"test": "vitest run tests/guards.test.ts tests/annotations.test.ts"
```

to:

```json
"test": "vitest run tests/guards.test.ts tests/annotations.test.ts tests/hooks.test.ts"
```

- [ ] **Step 2: Run standard tests**

Run:

```bash
npm test
```

Expected: all guard, annotation, and hook tests pass.

- [ ] **Step 3: Commit test script**

```bash
git add package.json
git commit -m "test: include hook validation tests"
```

### Task 5: Planning Skill And Skill Validator

**Files:**
- Create: `.github/skills/playwright-plan-from-prd/SKILL.md`
- Modify: `scripts/copilot/validate-skills.ts`

- [ ] **Step 1: Create planning skill**

Create `.github/skills/playwright-plan-from-prd/SKILL.md`:

```md
---
name: playwright-plan-from-prd
description: Convert PRDs, manual QA notes, and feature notes into Playwright test plans and scenario packets.
---

# Playwright Plan From PRD

Use this skill when the input is a PRD, manual QA checklist, feature note, bug bash note, or broad request for Playwright coverage.

Inputs:

- source PRD, manual QA notes, or feature notes
- seed test, setup map, fixture map, or existing test examples
- target application route or user journey
- known auth, data, and environment constraints

Rules:

- require seed test or setup-map context before generating scenario packets
- produce a plan using `references/plan-template.md`
- slice broad coverage into focused scenario packets
- keep each scenario packet to one user-visible behavior
- mark app-vs-spec uncertainty explicitly
- route approved scenario packets to `playwright-generate-scenario`
- do not write Playwright test code directly from an unapproved broad PRD

Output:

- save plans under `docs/specs/*.plan.md` when writing to disk
- include scenario packet titles, intent, setup, steps, assertions, target file, and focused run command
```

- [ ] **Step 2: Update required skills**

In `scripts/copilot/validate-skills.ts`, insert `'playwright-plan-from-prd'` after `'playwright-setup-map'`:

```ts
const required = [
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
  'playwright-verification-before-completion'
];
```

- [ ] **Step 3: Run skill validation**

Run:

```bash
npm run validate:skills
```

Expected: passes with `Validated 11 skills.`

- [ ] **Step 4: Commit planning skill**

```bash
git add .github/skills/playwright-plan-from-prd/SKILL.md scripts/copilot/validate-skills.ts
git commit -m "feat: add Playwright PRD planning skill"
```

### Task 6: Workflow Packet Templates

**Files:**
- Create: `.github/skills/playwright-plan-from-prd/references/plan-template.md`
- Create: `.github/skills/playwright-generate-scenario/references/scenario-packet-template.md`
- Create: `.github/skills/playwright-heal-failure/references/healing-packet-template.md`
- Create: `.github/skills/playwright-spec-review/references/spec-review-template.md`
- Create: `.github/skills/playwright-quality-review/references/quality-review-template.md`
- Create: `.github/skills/playwright-verification-before-completion/references/evidence-template.md`

- [ ] **Step 1: Create plan template**

Create `.github/skills/playwright-plan-from-prd/references/plan-template.md`:

```md
# Playwright Plan

## Source

- Source file or prompt:
- Product area:
- Target route or journey:
- Seed test or setup map:

## Assumptions

- Confirmed:
- Unconfirmed:

## Coverage Slices

| Scenario | User behavior | Priority | Target file | Focused command |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Scenario Packets

### Scenario: 

- Intent:
- Setup:
- User steps:
- Expected assertions:
- Required annotations:
- Target file:
- Focused run command:
- App-vs-spec uncertainty:
```

- [ ] **Step 2: Create scenario packet template**

Create `.github/skills/playwright-generate-scenario/references/scenario-packet-template.md`:

```md
# Scenario Packet

## Intent

- Scenario title:
- User-visible behavior:
- Source plan or spec:

## Context

- Seed test or fixture:
- Target file:
- Target route:
- Auth or data state:

## Steps

1. 

## Assertions

- 

## Constraints

- Required annotations:
- Locator strategy:
- Forbidden shortcuts:

## Verification

- Focused command:
- Expected result:
```

- [ ] **Step 3: Create healing packet template**

Create `.github/skills/playwright-heal-failure/references/healing-packet-template.md`:

```md
# Healing Packet

## Failure

- Failing test:
- Failing command:
- Error output:
- First failing line:

## Evidence

- Trace:
- Screenshot:
- Video:
- Console:
- Network:

## Intended Behavior

- Source spec or plan:
- User-visible result that must remain covered:

## Root Cause

- Classification:
- Evidence:

## Patch

- Files changed:
- Behavior preserved:
- Annotation updates:

## Verification

- Focused command:
- Broader command:
- Result:
```

- [ ] **Step 4: Create review templates**

Create `.github/skills/playwright-spec-review/references/spec-review-template.md`:

```md
# Spec Review

## Verdict

- Status: pass | fail
- Reviewed test:
- Source spec or plan:

## Findings

| Severity | File | Line | Finding | Required change |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Coverage Check

- Requested behavior present:
- Steps ordered correctly:
- Assertions prove visible result:
- No intended behavior weakened:
- App-vs-spec mismatch documented:
```

Create `.github/skills/playwright-quality-review/references/quality-review-template.md`:

```md
# Quality Review

## Verdict

- Status: pass | fail
- Reviewed test:

## Findings

| Severity | File | Line | Finding | Required change |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Quality Checklist

- User-facing locators:
- Auto-retrying assertions:
- No `page.waitForTimeout`:
- No `networkidle`:
- No skip/fixme healing:
- Fixtures and auth state consistent:
- Scenario scope focused:
- Annotations valid:
```

- [ ] **Step 5: Create evidence template**

Create `.github/skills/playwright-verification-before-completion/references/evidence-template.md`:

```md
# Verification Evidence

## Commands

| Command | Result | Notes |
| --- | --- | --- |
| `npm test` |  |  |
| `npm run typecheck` |  |  |
| `npm run validate:skills` |  |  |
| `npm run validate:hooks` |  |  |
| `npm run guards` |  |  |
| `npm run annotations:validate` |  |  |

## Changed Files

- 

## Residual Risk

- 
```

- [ ] **Step 6: Commit templates**

```bash
git add .github/skills/*/references
git commit -m "feat: add Playwright workflow packet templates"
```

### Task 7: Reference Templates From Skills

**Files:**
- Modify: `.github/skills/playwright-plan-from-prd/SKILL.md`
- Modify: `.github/skills/playwright-generate-scenario/SKILL.md`
- Modify: `.github/skills/playwright-heal-failure/SKILL.md`
- Modify: `.github/skills/playwright-spec-review/SKILL.md`
- Modify: `.github/skills/playwright-quality-review/SKILL.md`
- Modify: `.github/skills/playwright-verification-before-completion/SKILL.md`

- [ ] **Step 1: Update generator skill**

Append to `.github/skills/playwright-generate-scenario/SKILL.md`:

```md

Template:

- Use `references/scenario-packet-template.md` when receiving or producing scenario packets.
```

- [ ] **Step 2: Update healer skill**

Append to `.github/skills/playwright-heal-failure/SKILL.md`:

```md

Template:

- Use `references/healing-packet-template.md` to capture failure evidence, root cause, patch, and verification.
```

- [ ] **Step 3: Update review skills**

Append to `.github/skills/playwright-spec-review/SKILL.md`:

```md

Template:

- Use `references/spec-review-template.md` for review output.
```

Append to `.github/skills/playwright-quality-review/SKILL.md`:

```md

Template:

- Use `references/quality-review-template.md` for review output.
```

- [ ] **Step 4: Update verification skill**

Append to `.github/skills/playwright-verification-before-completion/SKILL.md`:

```md

Template:

- Use `references/evidence-template.md` to record final verification evidence.
```

- [ ] **Step 5: Run skill validation**

Run:

```bash
npm run validate:skills
```

Expected: passes with `Validated 11 skills.`

- [ ] **Step 6: Commit skill references**

```bash
git add .github/skills/playwright-plan-from-prd/SKILL.md .github/skills/playwright-generate-scenario/SKILL.md .github/skills/playwright-heal-failure/SKILL.md .github/skills/playwright-spec-review/SKILL.md .github/skills/playwright-quality-review/SKILL.md .github/skills/playwright-verification-before-completion/SKILL.md
git commit -m "docs: link Playwright skills to packet templates"
```

### Task 8: Full Verification And Push

**Files:**
- Verify changed files from prior tasks.

- [ ] **Step 1: Run all required commands**

Run:

```bash
npm test
npm run typecheck
npm run validate:skills
npm run validate:hooks
npm run guards
npm run annotations:validate
```

Expected:

- `npm test`: all Vitest files pass.
- `npm run typecheck`: exits 0.
- `npm run validate:skills`: prints `Validated 11 skills.`
- `npm run validate:hooks`: prints `Validated official hooks: sessionStart, userPromptSubmitted, preToolUse, postToolUse, errorOccurred.`
- `npm run guards`: exits 0.
- `npm run annotations:validate`: exits 0.

- [ ] **Step 2: Inspect worktree**

Run:

```bash
git status --short
```

Expected: either clean, or only intentional changed files from this plan.

- [ ] **Step 3: Commit any remaining intentional changes**

If `git status --short` shows intentional uncommitted files, run:

```bash
git add .github scripts tests package.json
git commit -m "chore: finalize Copilot Playwright foundation"
```

Expected: commit created only if prior tasks left intentional files uncommitted.

- [ ] **Step 4: Push commits**

Run:

```bash
git push origin main
```

Expected: local `main` pushes to `https://github.com/gustavo-meilus/playwright-skills`.

## Self-Review

- Spec coverage: hook schema, validator rules, missing `playwright-plan-from-prd`, six templates, skill validator update, tests, verification, commit, and push are covered.
- Red-flag scan: no unresolved implementation markers are required for executor decisions; blank fields inside markdown templates are intentional fields for future packet users.
- Type consistency: tests import `validateHookConfig`, and Task 2 exports exactly that function. Hook event names match the approved spec.
