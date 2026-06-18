# Progressive Review Findings Fix Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix all active Standards and Spec findings from the progressive commit-by-commit review of `main`.

**Architecture:** Separate upstream provenance from local policy guidance: keep Playwright CLI upstream reference snapshots byte-faithful under a clearly named upstream directory, and expose policy-safe local reference overlays through the project skill. Restore live freshness aging in policy validation while keeping deterministic projection timestamps. Fill the missing Cornerstone documentation coverage against `input.md` and the user-home skill dependency rule.

**Tech Stack:** TypeScript, Vitest, GitHub Copilot skills under `.github/skills`, Markdown docs, local validators under `scripts/copilot`.

---

## File Structure

- Modify `.github/skills/playwright-cli/SKILL.md`
  - Owns the local Copilot skill entry point.
  - Must explain that upstream snapshots are provenance artifacts and local references are the policy-safe guidance used by agents.
  - Must link to `local-references/*.md`, not unsafe upstream snapshots, for local workflow guidance.

- Move `.github/skills/playwright-cli/references/*.md` to `.github/skills/playwright-cli/upstream-references/*.md`
  - Owns byte-faithful upstream `playwright-cli` reference snapshots.
  - Must not be edited during this fix except restoring current local patches back to upstream text if needed.

- Create `.github/skills/playwright-cli/local-references/running-code.md`
  - Owns local, policy-safe run-code guidance.
  - Must include safe auth-state handling and may keep the `waitForResponse` example.

- Create `.github/skills/playwright-cli/local-references/video-recording.md`
  - Owns local, policy-safe video guidance without `page.waitForTimeout`.

- Create `.github/skills/playwright-cli/local-references/README.md`
  - Explains local references override upstream examples when policy conflicts exist.

- Modify `scripts/copilot/validate-skills.ts`
  - Validate upstream snapshot file inventory separately from local reference inventory.
  - Validate local references do not teach prohibited waits.
  - Validate local references contain auth-state safety guidance.
  - Stop requiring the policy-safe wait scan to pass over upstream byte-faithful files.

- Modify `tests/skills.test.ts`
  - Update existing reference inventory tests.
  - Add tests for upstream/local reference separation and auth-state safety.

- Modify `scripts/copilot/playwright-policy/project-policy.ts`
  - Change default `currentDate` to live UTC date.
  - Keep `generatedAt` deterministic by default for adapter drift stability.

- Modify `tests/playwright-policy.test.ts`
  - Replace the current "deterministic freshness validation by default" test with a test that proves default freshness follows the system date.
  - Keep deterministic adapter metadata tests unchanged.

- Modify `docs/agents/cornerstone-playwright.md`
  - Add implementation coverage against `input.md`.
  - Add explicit source-skill workflow mapping.
  - Add explicit rule: repository runtime must not depend on user-home skill installation.
  - Add out-of-scope notes for upstream Playwright/Matt/Superpowers behavior that is referenced but not vendored or executable here.

---

### Task 1: Split Playwright CLI Upstream Snapshots From Local Policy References

**Files:**
- Move: `.github/skills/playwright-cli/references/*.md` -> `.github/skills/playwright-cli/upstream-references/*.md`
- Create: `.github/skills/playwright-cli/local-references/README.md`
- Create: `.github/skills/playwright-cli/local-references/running-code.md`
- Create: `.github/skills/playwright-cli/local-references/video-recording.md`
- Modify: `.github/skills/playwright-cli/SKILL.md`
- Test: `tests/skills.test.ts`

- [ ] **Step 1: Write failing inventory tests**

Modify `tests/skills.test.ts`.

Replace the current `vendors the exact 10 playwright-cli reference files` test and `does not teach prohibited Playwright waits in vendored references` test with:

```ts
  it('keeps the exact 10 upstream playwright-cli reference snapshots separate from local guidance', () => {
    const upstreamDir = '.github/skills/playwright-cli/upstream-references';
    const localDir = '.github/skills/playwright-cli/local-references';

    expect(existsSync(upstreamDir)).toBe(true);
    expect(readdirSync(upstreamDir).sort()).toEqual([
      'element-attributes.md',
      'playwright-tests.md',
      'request-mocking.md',
      'running-code.md',
      'session-management.md',
      'spec-driven-testing.md',
      'storage-state.md',
      'test-generation.md',
      'tracing.md',
      'video-recording.md'
    ]);

    expect(existsSync(localDir)).toBe(true);
    expect(readdirSync(localDir).sort()).toEqual(['README.md', 'running-code.md', 'video-recording.md']);
  });

  it('does not teach prohibited waits in local Playwright CLI guidance', () => {
    const referencesRoot = '.github/skills/playwright-cli/local-references';
    const content = readdirSync(referencesRoot)
      .map((file) => readFileSync(join(referencesRoot, file), 'utf8'))
      .join('\n');

    expect(content).not.toContain("waitForLoadState('networkidle')");
    expect(content).not.toContain('waitForLoadState("networkidle")');
    expect(content).not.toContain('page.waitForTimeout');
  });

  it('teaches safe auth-state handling in local Playwright CLI guidance', () => {
    const runningCode = readFileSync(
      '.github/skills/playwright-cli/local-references/running-code.md',
      'utf8'
    );

    expect(runningCode).toContain('Auth State Safety');
    expect(runningCode).toContain('Do not commit session-bearing storage state');
    expect(runningCode).toContain('safe fixture account');
    expect(runningCode).toContain('tmp/playwright-auth');
  });
```

- [ ] **Step 2: Run the focused test and confirm it fails**

Run:

```powershell
npm test -- tests/skills.test.ts
```

Expected: FAIL because `.github/skills/playwright-cli/upstream-references` and `.github/skills/playwright-cli/local-references` do not exist yet.

- [ ] **Step 3: Move current reference files to upstream snapshot directory**

Run:

```powershell
New-Item -ItemType Directory -Force .github\skills\playwright-cli\upstream-references
Move-Item .github\skills\playwright-cli\references\*.md .github\skills\playwright-cli\upstream-references\
Remove-Item .github\skills\playwright-cli\references
```

Expected: the 10 upstream files exist under `.github/skills/playwright-cli/upstream-references`.

- [ ] **Step 4: Create local policy-safe reference directory**

Run:

```powershell
New-Item -ItemType Directory -Force .github\skills\playwright-cli\local-references
```

Expected: `.github/skills/playwright-cli/local-references` exists.

- [ ] **Step 5: Create local reference README**

Create `.github/skills/playwright-cli/local-references/README.md`:

```md
# Local Playwright CLI References

These files are Cornerstone-local guidance. They are intentionally not byte-faithful upstream snapshots.

Use these local references when upstream Playwright CLI examples conflict with repository policy:

- no arbitrary sleeps
- no `networkidle`
- safe auth-state handling
- no committed session-bearing storage state

Byte-faithful upstream snapshots live in `../upstream-references/` for provenance.
```

- [ ] **Step 6: Create local safe running-code reference**

Create `.github/skills/playwright-cli/local-references/running-code.md`:

````md
# Running Custom Playwright Code

Use `run-code` for narrow Playwright operations that are not covered by direct `playwright-cli` commands.

Prefer locator actions and web-first assertions. Do not use arbitrary sleeps or `networkidle`.

## Wait For A Specific Response

Use `waitForResponse` only when the response is the meaningful boundary being tested or debugged.

```bash
playwright-cli run-code "async page => {
  const responsePromise = page.waitForResponse(response =>
    response.url().includes('/api/search') &&
    response.status() === 200
  );
  await page.getByRole('button', { name: 'Search' }).click();
  return await responsePromise;
}"
```

## Auth State Safety

Do not commit session-bearing storage state, cookies, headers, credentials, or persistent profile data.

Only save auth state when all of these are true:

- the account is a safe fixture account
- the path is ignored or temporary
- the state is deleted after use
- the test or debug task explicitly needs session reuse

Use a temporary path such as `tmp/playwright-auth/auth.json`.

```bash
playwright-cli run-code "async page => {
  const authPath = 'tmp/playwright-auth/auth.json';
  await page.goto('https://example.com/login');
  await page.getByRole('textbox', { name: 'Email' }).fill(process.env.PW_FIXTURE_EMAIL ?? '');
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.PW_FIXTURE_PASSWORD ?? '');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForURL('**/dashboard');
  await page.context().storageState({ path: authPath });
  return authPath;
}"
```

Review generated files before committing:

```powershell
git status --short
```

If any auth state file appears, remove it or add the correct ignored temporary directory before continuing.
````

- [ ] **Step 7: Create local safe video-recording reference**

Create `.github/skills/playwright-cli/local-references/video-recording.md`:

````md
# Video Recording

Use video recording for demos, motion bugs, and review evidence.

Do not use `page.waitForTimeout` to create pacing. Prefer explicit visual chapters and action annotations.

```bash
playwright-cli video-start demo.webm
playwright-cli video-chapter "Open checkout" --description="Navigate to checkout"
playwright-cli click "getByRole('link', { name: 'Checkout' })"
playwright-cli video-chapter "Submit payment" --description="Submit safe fixture payment data"
playwright-cli click "getByRole('button', { name: 'Pay' })"
playwright-cli video-stop
```
````

- [ ] **Step 8: Update the Playwright CLI skill to link local references and upstream snapshots**

Modify `.github/skills/playwright-cli/SKILL.md`.

Replace the `## Specific tasks` list with:

```md
## Specific tasks

Use local policy-safe references first:

* **Running Playwright code safely** [local-references/running-code.md](local-references/running-code.md)
* **Video recording safely** [local-references/video-recording.md](local-references/video-recording.md)

Use upstream snapshots only for provenance or command coverage checks:

* **Running and Debugging Playwright tests** [upstream-references/playwright-tests.md](upstream-references/playwright-tests.md)
* **Request mocking** [upstream-references/request-mocking.md](upstream-references/request-mocking.md)
* **Browser session management** [upstream-references/session-management.md](upstream-references/session-management.md)
* **Spec-driven testing (plan / generate / heal)** [upstream-references/spec-driven-testing.md](upstream-references/spec-driven-testing.md)
* **Storage state (cookies, localStorage)** [upstream-references/storage-state.md](upstream-references/storage-state.md)
* **Test generation** [upstream-references/test-generation.md](upstream-references/test-generation.md)
* **Tracing** [upstream-references/tracing.md](upstream-references/tracing.md)
* **Inspecting element attributes** [upstream-references/element-attributes.md](upstream-references/element-attributes.md)
```

Replace the `## Cornerstone integration` paragraph with:

```md
## Cornerstone integration

Source adaptation: Vendored from `microsoft/playwright-cli` (`skills/playwright-cli`).
Byte-faithful upstream reference snapshots live in `upstream-references/`.
Cornerstone-local policy-safe guidance lives in `local-references/` and takes precedence when upstream examples conflict with this repository's Playwright policy.

Use this skill for token-efficient browser control inside the Cornerstone loop:

- Planning/generation/healing: drive `playwright-cli` per upstream spec-driven testing guidance, starting from `tests/seed.spec.ts`.
- For custom code, waits, auth state, and video examples, use `local-references/`.
- After any generated or healed test, run the spec review then the quality review gates before claiming completion.
- Never add arbitrary sleeps and never use `networkidle`.
- Treat storage state, cookies, credentials, traces, screenshots, and videos as security-sensitive artifacts.
```

- [ ] **Step 9: Run focused test and confirm Task 1 passes**

Run:

```powershell
npm test -- tests/skills.test.ts
```

Expected: PASS for the three new Playwright CLI reference tests.

- [ ] **Step 10: Commit Task 1**

Run:

```powershell
git add .github/skills/playwright-cli tests/skills.test.ts
git commit -m "fix: separate Playwright CLI upstream and local guidance"
```

Expected: commit succeeds.

---

### Task 2: Enforce The Upstream/Local Reference Boundary In The Skill Validator

**Files:**
- Modify: `scripts/copilot/validate-skills.ts`
- Modify: `tests/skills.test.ts`

- [ ] **Step 1: Write failing validator tests**

Append this test inside `describe('Copilot skill inventory validation', ...)` in `tests/skills.test.ts`:

```ts
  it('validates Playwright CLI upstream snapshots and local safety guidance', () => {
    const result = validateSkillInventory('.github/skills', REQUIRED_SKILLS, SOURCE_ADAPTED_SKILLS);

    expect(result.errors).toEqual([]);
  });
```

This test already overlaps the repository inventory test, but it will fail once the validator is extended before local files satisfy new invariants during implementation.

- [ ] **Step 2: Add validator constants**

Modify `scripts/copilot/validate-skills.ts`.

Add after `SOURCE_ADAPTED_SKILLS`:

```ts
const PLAYWRIGHT_CLI_UPSTREAM_REFERENCES = [
  'element-attributes.md',
  'playwright-tests.md',
  'request-mocking.md',
  'running-code.md',
  'session-management.md',
  'spec-driven-testing.md',
  'storage-state.md',
  'test-generation.md',
  'tracing.md',
  'video-recording.md'
];

const PLAYWRIGHT_CLI_LOCAL_REFERENCES = ['README.md', 'running-code.md', 'video-recording.md'];
```

- [ ] **Step 3: Add validator helpers**

Add these functions before `function runCli()`:

```ts
function validatePlaywrightCliReferences(root: string, errors: string[]) {
  const skillRoot = join(root, 'playwright-cli');
  const upstreamRoot = join(skillRoot, 'upstream-references');
  const localRoot = join(skillRoot, 'local-references');

  if (!existsSync(upstreamRoot)) {
    errors.push('playwright-cli: missing upstream-references directory.');
    return;
  }

  if (!existsSync(localRoot)) {
    errors.push('playwright-cli: missing local-references directory.');
    return;
  }

  const upstreamFiles = readdirSync(upstreamRoot).sort();
  const localFiles = readdirSync(localRoot).sort();

  if (JSON.stringify(upstreamFiles) !== JSON.stringify(PLAYWRIGHT_CLI_UPSTREAM_REFERENCES)) {
    errors.push('playwright-cli: upstream-references must contain the exact 10 upstream files.');
  }

  if (JSON.stringify(localFiles) !== JSON.stringify(PLAYWRIGHT_CLI_LOCAL_REFERENCES)) {
    errors.push('playwright-cli: local-references must contain README.md, running-code.md, and video-recording.md.');
  }

  const localContent = localFiles
    .map((file) => readFileSync(join(localRoot, file), 'utf8'))
    .join('\n');

  for (const prohibited of ["waitForLoadState('networkidle')", 'waitForLoadState("networkidle")', 'page.waitForTimeout']) {
    if (localContent.includes(prohibited)) {
      errors.push(`playwright-cli: local-references must not contain ${prohibited}.`);
    }
  }

  const runningCode = existsSync(join(localRoot, 'running-code.md'))
    ? readFileSync(join(localRoot, 'running-code.md'), 'utf8')
    : '';

  for (const required of [
    'Auth State Safety',
    'Do not commit session-bearing storage state',
    'safe fixture account',
    'tmp/playwright-auth'
  ]) {
    if (!runningCode.includes(required)) {
      errors.push(`playwright-cli: local running-code.md must include auth safety text: ${required}.`);
    }
  }
}
```

- [ ] **Step 4: Call the validator helper**

In `validateSkillInventory`, after the loop that validates frontmatter and source adaptation notes, add:

```ts
  if (!missing.includes('playwright-cli')) {
    validatePlaywrightCliReferences(root, errors);
  }
```

- [ ] **Step 5: Run focused tests**

Run:

```powershell
npm test -- tests/skills.test.ts
```

Expected: PASS.

- [ ] **Step 6: Run skill validator**

Run:

```powershell
npm run validate:skills
```

Expected: `Validated 27 skills.`

- [ ] **Step 7: Commit Task 2**

Run:

```powershell
git add scripts/copilot/validate-skills.ts tests/skills.test.ts
git commit -m "fix: validate Playwright CLI reference boundaries"
```

Expected: commit succeeds.

---

### Task 3: Restore Live Policy Freshness Aging

**Files:**
- Modify: `scripts/copilot/playwright-policy/project-policy.ts`
- Modify: `tests/playwright-policy.test.ts`

- [ ] **Step 1: Replace the stale deterministic-date test with live-date behavior**

In `tests/playwright-policy.test.ts`, replace:

```ts
  it('uses deterministic freshness validation by default', () => {
    const root = createMinimalPolicyPack('2026-06-18');

    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-10-01T00:00:00.000Z'));

    const result = validatePolicyPack({
      policyRoot: root,
      generatedRoot: join(root, 'generated')
    });

    expect(result.warnings).not.toContain('CORE_RULES.md has stale PW-CORE-* freshness metadata.');
  });
```

with:

```ts
  it('uses the current UTC date for freshness validation by default', () => {
    const root = createMinimalPolicyPack('2026-06-18');

    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-10-01T00:00:00.000Z'));

    const result = validatePolicyPack({
      policyRoot: root,
      generatedRoot: join(root, 'generated')
    });

    expect(result.warnings).toContain('CORE_RULES.md has stale PW-CORE-* freshness metadata.');
  });
```

- [ ] **Step 2: Run focused test and confirm it fails**

Run:

```powershell
npm test -- tests/playwright-policy.test.ts
```

Expected: FAIL because `validatePolicyPack()` still defaults `currentDate` to `2026-06-18`.

- [ ] **Step 3: Add a UTC date helper**

In `scripts/copilot/playwright-policy/project-policy.ts`, add after the `PolicyValidationResult` type:

```ts
function currentUtcDate() {
  return new Date().toISOString().slice(0, 10);
}
```

- [ ] **Step 4: Use the live UTC date for freshness only**

In `validatePolicyPack`, replace:

```ts
  const currentDate = options.currentDate ?? '2026-06-18';
```

with:

```ts
  const currentDate = options.currentDate ?? currentUtcDate();
```

Do not change:

```ts
  const generatedAt = options.generatedAt ?? '2026-06-18T00:00:00.000Z';
```

Reason: adapter snapshots need deterministic metadata by default; freshness validation must age with time.

- [ ] **Step 5: Run focused test**

Run:

```powershell
npm test -- tests/playwright-policy.test.ts
```

Expected: PASS.

- [ ] **Step 6: Run policy validator**

Run:

```powershell
npm run validate:playwright-policy
```

Expected on 2026-06-18: `Validated Playwright policy pack.`

- [ ] **Step 7: Commit Task 3**

Run:

```powershell
git add scripts/copilot/playwright-policy/project-policy.ts tests/playwright-policy.test.ts
git commit -m "fix: use live date for policy freshness"
```

Expected: commit succeeds.

---

### Task 4: Document Implementation Coverage Against `input.md`

**Files:**
- Modify: `docs/agents/cornerstone-playwright.md`

- [ ] **Step 1: Add coverage and dependency sections**

In `docs/agents/cornerstone-playwright.md`, insert this section after `## Official Docs Alignment`:

```md
## Implementation Coverage Against `input.md`

Implemented:

- Standalone public repository for the Cornerstone Playwright Copilot ecosystem.
- `.github/agents` controller, explorer, generator, healer, spec reviewer, quality reviewer, coverage analyst, and annotation agent surfaces.
- `.github/skills` Playwright workflow skills for setup, planning, generation, healing, annotations, reviews, verification, TDD, debugging, PRD, issue slicing, architecture review, handoff, and execution discipline.
- Official Copilot hook JSON shape with local TypeScript validation.
- Guard scripts for unsafe Playwright waits, `networkidle`, and skip/fixme-only healing shortcuts.
- Annotation validation for generated Playwright tests.
- Vendored Playwright CLI skill entry point with byte-faithful upstream snapshots and local policy-safe references.
- Ponytail-style Playwright policy pack with canonical skills, rules, schema, exceptions, projection contract, versioning, generated adapters, and drift validation.

Intentionally out of scope:

- Running Playwright Test Agents directly. This repo documents and adapts the workflow but does not vendor Playwright's upstream agent runtime.
- Installing user-home Matt Pocock or Superpowers skills at runtime.
- Codemodding consumer test suites.
- Shipping consumer-side CI workflows beyond local validators and generated adapter snapshots.
- Creating real application Playwright tests; this repo provides the agentic framework and policy package.
```

Then insert this section after `## Source Skill Adaptations`:

```md
## Source Skill Workflow Mapping

The local skill copies are workflow-specific adapters, not generic user-home skill dependencies.

- `playwright-brainstorming` maps broad coverage or workflow ideas into clarified Playwright intent.
- `playwright-writing-plans` maps approved specs into exact implementation plans.
- `playwright-subagent-driven-development` maps plan execution into fresh implementer plus spec and quality review gates.
- `playwright-executing-plans` is the inline fallback when subagents are unavailable.
- `playwright-test-driven-development` and `playwright-tdd` enforce red-green-refactor for validators, hooks, and support code.
- `playwright-systematic-debugging` maps failed tests and hook failures into reproduce-first diagnosis.
- `playwright-receiving-code-review` maps review feedback into verified fixes rather than blind edits.
- `playwright-verification-before-completion` enforces fresh command evidence before completion claims.
- `playwright-cli` maps upstream browser automation commands into Cornerstone's plan, generate, heal, review, and evidence loop.
```

Then insert this section before `## Playwright Policy Pack`:

```md
## Runtime Dependency Rule

Project runtime must not depend on user-home skill installation.

All repository-required Copilot skills live under `.github/skills`. User-home Matt Pocock skills and Superpowers skills may inform the design process, but a fresh checkout must validate and expose the project workflow through committed repository files.

Validation command:

```powershell
npm run validate:skills
```
```

- [ ] **Step 2: Run docs-oriented validation**

Run:

```powershell
npm run validate:skills
```

Expected: `Validated 27 skills.`

- [ ] **Step 3: Commit Task 4**

Run:

```powershell
git add docs/agents/cornerstone-playwright.md
git commit -m "docs: document Cornerstone Playwright coverage"
```

Expected: commit succeeds.

---

### Task 5: Final Verification And Push

**Files:**
- No new file edits expected.

- [ ] **Step 1: Run full test suite**

Run:

```powershell
npm test
```

Expected: all Vitest files pass.

- [ ] **Step 2: Run typecheck**

Run:

```powershell
npm run typecheck
```

Expected: TypeScript exits with code 0.

- [ ] **Step 3: Run all validators**

Run:

```powershell
npm run validate:skills
npm run validate:playwright-policy
npm run validate:hooks
npm run guards
npm run annotations:validate
```

Expected:

```text
Validated 27 skills.
Validated Playwright policy pack.
```

The hook, guard, and annotation commands exit with code 0.

- [ ] **Step 4: Run targeted scans**

Run:

```powershell
rg -n "page\.waitForTimeout|waitForLoadState\(['\"\"]networkidle|waitUntil:\s*['\"\"]networkidle" .github\skills\playwright-cli\local-references .github\skills\playwright-cli\SKILL.md
rg -n "storageState|auth.json|secret" .github\skills\playwright-cli\local-references .github\skills\playwright-cli\SKILL.md
```

Expected:

- first command returns no matches
- second command returns only policy-safe auth-state guidance, not a bare unsafe `auth.json` example or literal password guidance

- [ ] **Step 5: Check git status**

Run:

```powershell
git status --short --branch
```

Expected: clean branch, ahead of `origin/main` by the new commits.

- [ ] **Step 6: Push**

Run:

```powershell
git push origin main
```

Expected: push succeeds.

---

## Self-Review

Spec coverage:

- Standards finding for unsafe auth-state guidance is covered by Tasks 1 and 2.
- Standards and Spec finding for frozen freshness validation is covered by Task 3.
- Spec finding for missing documentation coverage against `input.md` is covered by Task 4.
- Spec finding for edited vendored references is covered by Tasks 1 and 2 through upstream/local separation.

Placeholder scan:

- No `TBD`, `TODO`, `implement later`, or unspecified test steps remain.
- Each code-changing step includes exact path, content, command, and expected result.

Type consistency:

- Validator helper names match the planned call site: `validatePlaywrightCliReferences(root, errors)`.
- Test directory names match planned structure: `upstream-references` and `local-references`.
- Policy helper name and usage match: `currentUtcDate()`.
