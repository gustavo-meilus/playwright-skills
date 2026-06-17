# Copilot CLI Hook Conformance + Guard Wiring Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the repo's Copilot CLI hooks load and run under the official GitHub Copilot CLI hook schema, and wire the no-op hook stubs to the existing Playwright guard scanners.

**Architecture:** Replace the fictional `prompt`/`http`/`command`-field hook schema with the real `type:"command"` + `bash`/`powershell` schema in the config, validator, and tests. Convert the five `.mjs` no-op hook stubs into `.ts` hooks run via `tsx`, each delegating to a small pure decision function (unit-testable) that reuses the existing guard scanners.

**Tech Stack:** TypeScript (ESM, NodeNext), `tsx` runtime, `vitest`, Node `node:fs`/stdin.

---

## File Structure

- `scripts/copilot/validate-hooks.ts` — MODIFY: enforce real schema (`command` type, `bash`+`powershell` keys).
- `tests/hooks.test.ts` — MODIFY: rewrite fixture/cases to real schema.
- `.github/hooks/cornerstone-playwright-guardrails.json` — MODIFY: rewrite to real schema.
- `scripts/copilot/hooks/io.ts` — CREATE: shared stdin reader.
- `scripts/copilot/hooks/pre-tool-guard.ts` — CREATE: `decidePreToolUse` + runner (replaces `.mjs`).
- `scripts/copilot/hooks/post-tool-validate.ts` — CREATE: `collectGuardFindings`/`extractSpecPath` + runner.
- `scripts/copilot/hooks/session-start.ts` — CREATE: emit `additionalContext` banner.
- `scripts/copilot/hooks/classify-prompt.ts` — CREATE: notification-only stub.
- `scripts/copilot/hooks/error-report.ts` — CREATE: notification-only stub.
- `scripts/copilot/hooks/*.mjs` (5 files) — DELETE.
- `tests/hook-guards.test.ts` — CREATE: unit tests for `decidePreToolUse`/`collectGuardFindings`/`extractSpecPath`.

---

## Task 1: Fix the hook validator schema (TDD)

**Files:**
- Modify: `tests/hooks.test.ts`
- Modify: `scripts/copilot/validate-hooks.ts`

- [ ] **Step 1: Replace `tests/hooks.test.ts` with the real-schema fixture and cases**

Replace the entire file contents with:

```ts
import { describe, expect, it } from 'vitest';
import { validateHookConfig, validateRepoHookConfig } from '../scripts/copilot/validate-hooks.js';

const officialConfig = {
  version: 1,
  hooks: {
    sessionStart: [
      { type: 'command', bash: 'npx tsx scripts/copilot/hooks/session-start.ts', powershell: 'npx tsx scripts/copilot/hooks/session-start.ts', timeoutSec: 10 }
    ],
    userPromptSubmitted: [
      { type: 'command', bash: 'npx tsx scripts/copilot/hooks/classify-prompt.ts', powershell: 'npx tsx scripts/copilot/hooks/classify-prompt.ts', timeoutSec: 10 }
    ],
    preToolUse: [
      { type: 'command', bash: 'npx tsx scripts/copilot/hooks/pre-tool-guard.ts', powershell: 'npx tsx scripts/copilot/hooks/pre-tool-guard.ts', timeoutSec: 10 }
    ],
    postToolUse: [
      { type: 'command', bash: 'npx tsx scripts/copilot/hooks/post-tool-validate.ts', powershell: 'npx tsx scripts/copilot/hooks/post-tool-validate.ts', timeoutSec: 10 }
    ],
    errorOccurred: [
      { type: 'command', bash: 'npx tsx scripts/copilot/hooks/error-report.ts', powershell: 'npx tsx scripts/copilot/hooks/error-report.ts', timeoutSec: 10 }
    ]
  }
};

describe('validateHookConfig', () => {
  it('accepts the official Copilot hooks shape', () => {
    expect(validateHookConfig(officialConfig)).toEqual([]);
  });

  it('rejects legacy top-level event objects', () => {
    const errors = validateHookConfig({ sessionStart: { message: 'legacy' }, preToolUse: { warningOnly: true } });
    expect(errors).toContain('Missing required top-level version: 1.');
    expect(errors).toContain('Missing required top-level hooks object.');
    expect(errors).toContain('Legacy top-level hook event "sessionStart" must be moved under hooks.sessionStart.');
    expect(errors).toContain('Legacy top-level hook event "preToolUse" must be moved under hooks.preToolUse.');
  });

  it('requires each configured event value to be an array', () => {
    const errors = validateHookConfig({
      ...officialConfig,
      hooks: { ...officialConfig.hooks, preToolUse: { type: 'command', bash: 'x', powershell: 'x' } }
    });
    expect(errors).toContain('hooks.preToolUse must be an array.');
  });

  it('rejects unsupported hook entry types', () => {
    const errors = validateHookConfig({
      version: 1,
      hooks: { sessionStart: [{ type: 'prompt', prompt: 'hi' }] }
    });
    expect(errors).toContain('hooks.sessionStart[0].type must be "command".');
  });

  it('requires both bash and powershell on command entries', () => {
    const errors = validateHookConfig({
      version: 1,
      hooks: { postToolUse: [{ type: 'command', bash: 'x' }] }
    });
    expect(errors).toContain('hooks.postToolUse[0] must include both bash and powershell.');
  });

  it('allows optional events alongside the baseline', () => {
    const errors = validateHookConfig({
      version: 1,
      hooks: { sessionEnd: [{ type: 'command', bash: 'x', powershell: 'x' }] }
    });
    expect(errors).toEqual([]);
  });

  it('requires repo baseline events separately from official schema validation', () => {
    const errors = validateRepoHookConfig({
      version: 1,
      hooks: {
        sessionStart: [{ type: 'command', bash: 'x', powershell: 'x' }]
      }
    });
    expect(errors).toContain('Missing hooks.userPromptSubmitted.');
    expect(errors).toContain('Missing hooks.preToolUse.');
    expect(errors).toContain('Missing hooks.postToolUse.');
    expect(errors).toContain('Missing hooks.errorOccurred.');
  });
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npm test -- tests/hooks.test.ts`
Expected: FAIL (current validator accepts `prompt`/`http` and a `command` field; new assertions about `type must be "command"` and `both bash and powershell` do not yet hold).

- [ ] **Step 3: Rewrite `scripts/copilot/validate-hooks.ts`**

Replace the entire file contents with:

```ts
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const hookPath = '.github/hooks/cornerstone-playwright-guardrails.json';
const requiredHooks = ['sessionStart', 'userPromptSubmitted', 'preToolUse', 'postToolUse', 'errorOccurred'] as const;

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
  const type = hasText(entry.type) ? entry.type : 'command';

  if (type !== 'command') {
    errors.push(`${path}.type must be "command".`);
    return errors;
  }

  if (!hasText(entry.bash) || !hasText(entry.powershell)) {
    errors.push(`${path} must include both bash and powershell.`);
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

  for (const [eventName, entries] of Object.entries(config.hooks)) {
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

export function validateRepoHookConfig(config: unknown): string[] {
  const errors = validateHookConfig(config);

  if (!isObject(config) || !isObject(config.hooks)) {
    return errors;
  }

  for (const eventName of requiredHooks) {
    if (!(eventName in config.hooks)) {
      errors.push(`Missing hooks.${eventName}.`);
    }
  }

  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const config = JSON.parse(readFileSync(hookPath, 'utf8')) as unknown;
  const errors = validateRepoHookConfig(config);

  if (errors.length > 0) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else {
    console.log(`Validated official hook schema and repo baseline hooks: ${requiredHooks.join(', ')}.`);
  }
}
```

- [ ] **Step 4: Run the tests to verify they pass**

Run: `npm test -- tests/hooks.test.ts`
Expected: PASS (all cases).

- [ ] **Step 5: Commit**

```bash
git add scripts/copilot/validate-hooks.ts tests/hooks.test.ts
git commit -m "fix: enforce official Copilot CLI hook schema in validator"
```

---

## Task 2: Rewrite the hook config JSON to the real schema

**Files:**
- Modify: `.github/hooks/cornerstone-playwright-guardrails.json`

- [ ] **Step 1: Replace the file contents**

```json
{
  "version": 1,
  "hooks": {
    "sessionStart": [
      {
        "type": "command",
        "bash": "npx tsx scripts/copilot/hooks/session-start.ts",
        "powershell": "npx tsx scripts/copilot/hooks/session-start.ts",
        "timeoutSec": 10
      }
    ],
    "userPromptSubmitted": [
      {
        "type": "command",
        "bash": "npx tsx scripts/copilot/hooks/classify-prompt.ts",
        "powershell": "npx tsx scripts/copilot/hooks/classify-prompt.ts",
        "timeoutSec": 10
      }
    ],
    "preToolUse": [
      {
        "type": "command",
        "bash": "npx tsx scripts/copilot/hooks/pre-tool-guard.ts",
        "powershell": "npx tsx scripts/copilot/hooks/pre-tool-guard.ts",
        "timeoutSec": 10
      }
    ],
    "postToolUse": [
      {
        "type": "command",
        "bash": "npx tsx scripts/copilot/hooks/post-tool-validate.ts",
        "powershell": "npx tsx scripts/copilot/hooks/post-tool-validate.ts",
        "timeoutSec": 10
      }
    ],
    "errorOccurred": [
      {
        "type": "command",
        "bash": "npx tsx scripts/copilot/hooks/error-report.ts",
        "powershell": "npx tsx scripts/copilot/hooks/error-report.ts",
        "timeoutSec": 10
      }
    ]
  }
}
```

- [ ] **Step 2: Verify the config validates**

Run: `npm run validate:hooks`
Expected: prints `Validated official hook schema and repo baseline hooks: sessionStart, userPromptSubmitted, preToolUse, postToolUse, errorOccurred.` and exits 0.

- [ ] **Step 3: Commit**

```bash
git add .github/hooks/cornerstone-playwright-guardrails.json
git commit -m "fix: rewrite Copilot hook config to official command schema"
```

---

## Task 3: Add the shared stdin reader

**Files:**
- Create: `scripts/copilot/hooks/io.ts`

- [ ] **Step 1: Create `scripts/copilot/hooks/io.ts`**

```ts
export async function readStdin(): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) {
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks).toString('utf8');
}

export function parseHookPayload(raw: string): unknown {
  try {
    return raw.trim() ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
```

- [ ] **Step 2: Typecheck**

Run: `npm run typecheck`
Expected: PASS (no errors).

- [ ] **Step 3: Commit**

```bash
git add scripts/copilot/hooks/io.ts
git commit -m "feat: add shared stdin reader for Copilot hooks"
```

---

## Task 4: preToolUse guard decision (TDD)

**Files:**
- Create: `tests/hook-guards.test.ts`
- Create: `scripts/copilot/hooks/pre-tool-guard.ts`

- [ ] **Step 1: Write the failing test**

Create `tests/hook-guards.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { decidePreToolUse } from '../scripts/copilot/hooks/pre-tool-guard.js';

describe('decidePreToolUse', () => {
  it('allows tool calls that do not touch spec files', () => {
    const decision = decidePreToolUse({ toolName: 'bash', toolArgs: { command: 'ls' } });
    expect(decision.permissionDecision).toBe('allow');
  });

  it('allows clean spec-file writes', () => {
    const decision = decidePreToolUse({
      toolName: 'write',
      toolArgs: { path: 'tests/login.spec.ts', content: "await expect(page.getByRole('button')).toBeVisible();" }
    });
    expect(decision.permissionDecision).toBe('allow');
  });

  it('denies spec writes containing waitForTimeout', () => {
    const decision = decidePreToolUse({
      toolName: 'write',
      toolArgs: { path: 'tests/login.spec.ts', content: 'await page.waitForTimeout(1000);' }
    });
    expect(decision.permissionDecision).toBe('deny');
    expect(decision.permissionDecisionReason).toContain('waitForTimeout');
  });

  it('denies spec writes containing networkidle', () => {
    const decision = decidePreToolUse({
      toolName: 'edit',
      toolArgs: { path: 'tests/login.spec.ts', content: "await page.goto(url, { waitUntil: 'networkidle' });" }
    });
    expect(decision.permissionDecision).toBe('deny');
    expect(decision.permissionDecisionReason).toContain('networkidle');
  });

  it('denies spec writes that skip or fixme tests', () => {
    const decision = decidePreToolUse({
      toolName: 'write',
      toolArgs: { path: 'tests/login.spec.ts', content: "test.fixme('broken', async () => {});" }
    });
    expect(decision.permissionDecision).toBe('deny');
    expect(decision.permissionDecisionReason).toContain('test.fixme');
  });

  it('defaults to allow on unparseable input', () => {
    const decision = decidePreToolUse(undefined);
    expect(decision.permissionDecision).toBe('allow');
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- tests/hook-guards.test.ts`
Expected: FAIL with module-not-found for `pre-tool-guard.js` (file does not exist yet).

- [ ] **Step 3: Create `scripts/copilot/hooks/pre-tool-guard.ts`**

```ts
import { pathToFileURL } from 'node:url';
import { scanForUnsafeWaits } from '../guards/detect-networkidle-sleeps.js';
import { scanForFixmeOnlyHealing } from '../guards/detect-fixme-only-healing.js';
import { readStdin, parseHookPayload } from './io.js';

export type PreToolDecision = {
  permissionDecision: 'allow' | 'deny';
  permissionDecisionReason?: string;
};

const SPEC_PATH = /\.(spec|test)\.[cm]?[jt]sx?/;

export function decidePreToolUse(payload: unknown): PreToolDecision {
  try {
    const args = (payload as { toolArgs?: unknown })?.toolArgs;
    const serialized = typeof args === 'string' ? args : JSON.stringify(args ?? '');

    if (!SPEC_PATH.test(serialized)) {
      return { permissionDecision: 'allow' };
    }

    const findings = [
      ...scanForUnsafeWaits('toolArgs', serialized),
      ...scanForFixmeOnlyHealing('toolArgs', serialized)
    ];

    if (findings.length === 0) {
      return { permissionDecision: 'allow' };
    }

    const reason = findings.map((finding) => `${finding.rule}: ${finding.message}`).join(' ');
    return { permissionDecision: 'deny', permissionDecisionReason: reason };
  } catch {
    return { permissionDecision: 'allow' };
  }
}

async function run(): Promise<void> {
  const decision = decidePreToolUse(parseHookPayload(await readStdin()));
  process.stdout.write(JSON.stringify(decision));
  process.exit(decision.permissionDecision === 'deny' ? 2 : 0);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  void run();
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- tests/hook-guards.test.ts`
Expected: PASS (all `decidePreToolUse` cases).

- [ ] **Step 5: Commit**

```bash
git add tests/hook-guards.test.ts scripts/copilot/hooks/pre-tool-guard.ts
git commit -m "feat: wire preToolUse guard to deny unsafe Playwright edits"
```

---

## Task 5: postToolUse advisory findings (TDD)

**Files:**
- Modify: `tests/hook-guards.test.ts`
- Create: `scripts/copilot/hooks/post-tool-validate.ts`

- [ ] **Step 1: Append failing tests to `tests/hook-guards.test.ts`**

Add these imports and describe block to the existing file:

```ts
import { collectGuardFindings, extractSpecPath } from '../scripts/copilot/hooks/post-tool-validate.js';

describe('collectGuardFindings', () => {
  it('returns no findings for clean source', () => {
    const findings = collectGuardFindings('tests/x.spec.ts', "await expect(page.getByRole('button')).toBeVisible();");
    expect(findings).toEqual([]);
  });

  it('reports unsafe waits as strings', () => {
    const findings = collectGuardFindings('tests/x.spec.ts', 'await page.waitForTimeout(1000);');
    expect(findings.join(' ')).toContain('waitForTimeout');
  });
});

describe('extractSpecPath', () => {
  it('finds a spec path inside toolArgs', () => {
    expect(extractSpecPath({ toolArgs: { path: 'tests/login.spec.ts' } })).toBe('tests/login.spec.ts');
  });

  it('returns undefined when no spec path is present', () => {
    expect(extractSpecPath({ toolArgs: { command: 'ls' } })).toBeUndefined();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- tests/hook-guards.test.ts`
Expected: FAIL with module-not-found for `post-tool-validate.js`.

- [ ] **Step 3: Create `scripts/copilot/hooks/post-tool-validate.ts`**

```ts
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { scanForUnsafeWaits } from '../guards/detect-networkidle-sleeps.js';
import { scanForFixmeOnlyHealing } from '../guards/detect-fixme-only-healing.js';
import { validatePlaywrightAnnotations } from '../annotation/validate-pw-annotations.js';
import { readStdin, parseHookPayload } from './io.js';

const SPEC_PATH = /([^\s'"`]+\.(?:spec|test)\.[cm]?[jt]sx?)/;

export function collectGuardFindings(file: string, source: string): string[] {
  const waits = scanForUnsafeWaits(file, source).map((f) => `${f.file}:${f.line} ${f.rule}: ${f.message}`);
  const healing = scanForFixmeOnlyHealing(file, source).map((f) => `${f.file}:${f.line} ${f.rule}: ${f.message}`);
  const annotations = validatePlaywrightAnnotations(file, source).map(
    (f) => `${f.file}:${f.line} ${f.testTitle}: ${f.message}`
  );
  return [...waits, ...healing, ...annotations];
}

export function extractSpecPath(payload: unknown): string | undefined {
  const args = (payload as { toolArgs?: unknown })?.toolArgs;
  const serialized = typeof args === 'string' ? args : JSON.stringify(args ?? '');
  const match = SPEC_PATH.exec(serialized);
  return match?.[1];
}

async function run(): Promise<void> {
  try {
    const payload = parseHookPayload(await readStdin());
    const specPath = extractSpecPath(payload);

    if (specPath) {
      const findings = collectGuardFindings(specPath, readFileSync(specPath, 'utf8'));
      if (findings.length > 0) {
        process.stdout.write(
          JSON.stringify({ additionalContext: `Playwright guard findings:\n${findings.join('\n')}` })
        );
      }
    }
  } catch {
    // advisory hook: never block on error
  }

  process.exit(0);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  void run();
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- tests/hook-guards.test.ts`
Expected: PASS (all `collectGuardFindings` and `extractSpecPath` cases).

- [ ] **Step 5: Commit**

```bash
git add tests/hook-guards.test.ts scripts/copilot/hooks/post-tool-validate.ts
git commit -m "feat: wire postToolUse hook to surface guard findings as context"
```

---

## Task 6: Notification hooks + delete `.mjs` stubs

**Files:**
- Create: `scripts/copilot/hooks/session-start.ts`
- Create: `scripts/copilot/hooks/classify-prompt.ts`
- Create: `scripts/copilot/hooks/error-report.ts`
- Delete: `scripts/copilot/hooks/classify-prompt.mjs`, `pre-tool-guard.mjs`, `post-tool-validate.mjs`, `error-report.mjs`, and any other `.mjs` in that folder.

- [ ] **Step 1: Create `scripts/copilot/hooks/session-start.ts`**

```ts
import { pathToFileURL } from 'node:url';

const BANNER =
  'Local Cornerstone Playwright Copilot ecosystem active. Use .github/agents and .github/skills.';

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.stdout.write(JSON.stringify({ additionalContext: BANNER }));
  process.exit(0);
}
```

- [ ] **Step 2: Create `scripts/copilot/hooks/classify-prompt.ts`**

```ts
import { pathToFileURL } from 'node:url';

// userPromptSubmitted output is ignored by Copilot CLI; this hook is notification-only.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exit(0);
}
```

- [ ] **Step 3: Create `scripts/copilot/hooks/error-report.ts`**

```ts
import { pathToFileURL } from 'node:url';

// errorOccurred notification hook; non-blocking.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exit(0);
}
```

- [ ] **Step 4: Delete the `.mjs` stubs**

Run: `git rm scripts/copilot/hooks/*.mjs`
Expected: removes the five no-op stub files.

- [ ] **Step 5: Verify typecheck and full suite**

Run: `npm run typecheck && npm test`
Expected: both PASS.

- [ ] **Step 6: Commit**

```bash
git add scripts/copilot/hooks/session-start.ts scripts/copilot/hooks/classify-prompt.ts scripts/copilot/hooks/error-report.ts
git commit -m "feat: add TS notification hooks and remove no-op mjs stubs"
```

---

## Task 7: Manual hook smoke test

**Files:** none (verification only)

- [ ] **Step 1: Confirm a denial decision**

Run (bash):
```bash
echo '{"toolName":"write","toolArgs":{"path":"tests/login.spec.ts","content":"await page.waitForTimeout(1000);"}}' | npx tsx scripts/copilot/hooks/pre-tool-guard.ts; echo "exit=$?"
```
Run (PowerShell):
```powershell
'{"toolName":"write","toolArgs":{"path":"tests/login.spec.ts","content":"await page.waitForTimeout(1000);"}}' | npx tsx scripts/copilot/hooks/pre-tool-guard.ts; "exit=$LASTEXITCODE"
```
Expected: stdout contains `"permissionDecision":"deny"` and `waitForTimeout`; `exit=2`.

- [ ] **Step 2: Confirm an allow decision**

Run (bash):
```bash
echo '{"toolName":"bash","toolArgs":{"command":"ls"}}' | npx tsx scripts/copilot/hooks/pre-tool-guard.ts; echo "exit=$?"
```
Expected: stdout contains `"permissionDecision":"allow"`; `exit=0`.

- [ ] **Step 3: Confirm the session-start banner**

Run: `echo '{}' | npx tsx scripts/copilot/hooks/session-start.ts`
Expected: stdout is `{"additionalContext":"Local Cornerstone Playwright Copilot ecosystem active. Use .github/agents and .github/skills."}`.

---

## Task 8: Docs sweep

**Files:**
- Modify: any doc under `docs/` that documents the old hook schema (candidates: `docs/cornerstone_playwright.md`, `docs/agents/playwright-testing.md`, `docs/agents/cornerstone-playwright.md`).

- [ ] **Step 1: Find docs referencing the old schema**

Run: `grep -rnE "type.*prompt|type.*http|\"command\":" docs/ .github/copilot-instructions.md`
Expected: a list of any lines documenting hook entries with `prompt`/`http`/`command`-field shapes.

- [ ] **Step 2: Correct each match**

For each hit that shows a hook entry, rewrite it to the `type:"command"` + `bash`/`powershell` shape used in Task 2. If a doc only describes hooks conceptually (no schema), leave it unchanged.

- [ ] **Step 3: Re-run validation and tests**

Run: `npm run validate:hooks && npm test && npm run typecheck`
Expected: all PASS.

- [ ] **Step 4: Commit**

```bash
git add docs .github/copilot-instructions.md
git commit -m "docs: correct hook schema examples to official Copilot CLI shape"
```

---

## Final verification

- [ ] `npm test` — all suites pass.
- [ ] `npm run typecheck` — passes.
- [ ] `npm run validate:hooks` — passes against the rewritten config.
- [ ] Task 7 manual smoke test — deny/allow/banner behave as expected.
- [ ] `ls scripts/copilot/hooks/` shows only `.ts` files (no `.mjs`).
