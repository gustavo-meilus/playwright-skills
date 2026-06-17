# Vendor the playwright-cli Skill Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Vendor the official `microsoft/playwright-cli` skill into `.github/skills/playwright-cli/` (verbatim upstream + a `Source adaptation:` note), register it in the validator and tests, and reference it from the two documentation surfaces.

**Architecture:** Copy upstream `SKILL.md` + 10 `references/*.md` byte-faithfully. Strip frontmatter to `name`+`description`, append one `Source adaptation:` section to `SKILL.md` only. Register the skill in the three coupled list locations (two validator arrays + one hardcoded test literal). Add one workflow line to `copilot-instructions.md` and one "vendored locally" note to the cornerstone doc.

**Tech Stack:** TypeScript (NodeNext ESM, `.ts` imported via `.js`), `tsx`, `vitest`, Markdown skills under `.github/skills/`. Shell: Git Bash on Windows (`curl` available).

**Spec:** `docs/superpowers/specs/2026-06-16-vendor-playwright-cli-skill-design.md`

---

## File Structure

- Create: `.github/skills/playwright-cli/SKILL.md` — vendored command reference + Source adaptation note.
- Create: `.github/skills/playwright-cli/references/*.md` — 10 verbatim upstream reference docs.
- Modify: `scripts/copilot/validate-skills.ts` — append `playwright-cli` to `REQUIRED_SKILLS` and `SOURCE_ADAPTED_SKILLS`.
- Modify: `tests/skills.test.ts` — append `playwright-cli` to the hardcoded `REQUIRED_SKILLS` literal at the `toEqual([...])` assertion.
- Modify: `.github/copilot-instructions.md` — one workflow line referencing the vendored skill.
- Modify: `docs/cornerstone_playwright.md` — "vendored locally" note near §5.2.

Upstream raw base URL (used in Tasks 2–3):
`https://raw.githubusercontent.com/microsoft/playwright-cli/main/skills/playwright-cli/`

---

### Task 1: Register the skill in the validator and test (TDD red → green for the unit list)

**Files:**
- Modify: `tests/skills.test.ts:14-41` (the `toEqual([...])` literal)
- Modify: `scripts/copilot/validate-skills.ts:5-32` (`REQUIRED_SKILLS`) and `:34-50` (`SOURCE_ADAPTED_SKILLS`)

- [ ] **Step 1: Update the test literal to expect the new skill (this is the failing test)**

In `tests/skills.test.ts`, the assertion `expect(REQUIRED_SKILLS).toEqual([...])` ends with `'playwright-annotation-quality-review'`. Add the new entry as the last element:

```ts
      'playwright-executing-plans',
      'playwright-annotation-quality-review',
      'playwright-cli'
    ]);
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- tests/skills.test.ts`
Expected: FAIL — the `tracks the full required Playwright skill inventory` test reports the arrays differ (literal has `playwright-cli`, `REQUIRED_SKILLS` does not).

- [ ] **Step 3: Append the skill to both validator arrays**

In `scripts/copilot/validate-skills.ts`, append `'playwright-cli'` as the last element of `REQUIRED_SKILLS`:

```ts
  'playwright-executing-plans',
  'playwright-annotation-quality-review',
  'playwright-cli'
];
```

And append it as the last element of `SOURCE_ADAPTED_SKILLS`:

```ts
  'playwright-executing-plans',
  'playwright-verification-before-completion',
  'playwright-cli'
];
```

- [ ] **Step 4: Run the inventory test — the literal test now passes, the real-FS test now fails**

Run: `npm test -- tests/skills.test.ts`
Expected: the `tracks the full required Playwright skill inventory` test PASSES; the `accepts the repository skill inventory after implementation` test FAILS with `Missing skill: playwright-cli` (files do not exist yet). This failure is expected and is fixed in Task 2–3.

- [ ] **Step 5: Commit**

```bash
git add tests/skills.test.ts scripts/copilot/validate-skills.ts
git commit -m "test: register playwright-cli in skill inventory"
```

---

### Task 2: Vendor SKILL.md (frontmatter stripped + Source adaptation note)

**Files:**
- Create: `.github/skills/playwright-cli/SKILL.md`

- [ ] **Step 1: Fetch the upstream SKILL.md verbatim**

```bash
mkdir -p .github/skills/playwright-cli/references
curl -fsSL \
  https://raw.githubusercontent.com/microsoft/playwright-cli/main/skills/playwright-cli/SKILL.md \
  -o .github/skills/playwright-cli/SKILL.md
```

Expected: file created, ~12KB, starts with a `---` frontmatter block containing `name: playwright-cli`, `description:`, and `allowed-tools:`.

- [ ] **Step 2: Strip the frontmatter to name + description**

Open `.github/skills/playwright-cli/SKILL.md`. In the top `---` … `---` block, delete the `allowed-tools:` line so the frontmatter is exactly:

```yaml
---
name: playwright-cli
description: Automate browser interactions, test web pages and work with Playwright tests.
---
```

Leave the entire body (all command tables and code examples) unchanged.

- [ ] **Step 3: Append the Source adaptation note at the end of the file**

Append this section to the very end of `.github/skills/playwright-cli/SKILL.md` (after the last upstream line). It MUST contain the literal `Source adaptation:` marker (the validator at `scripts/copilot/validate-skills.ts:133` requires it):

```md

## Cornerstone integration

Source adaptation: Vendored verbatim from `microsoft/playwright-cli`
(`skills/playwright-cli`). Frontmatter reduced to `name` + `description`;
upstream command docs and the 10 `references/*.md` files are unchanged.

Use this skill for token-efficient browser control inside the Cornerstone loop:

- Planning/generation/healing: drive `playwright-cli` per
  `references/spec-driven-testing.md` (plan → generate → heal), starting from
  `tests/seed.spec.ts`.
- After any generated or healed test, run the spec review then the quality
  review gates before claiming completion.
- Never add arbitrary sleeps and never use `networkidle`.
```

- [ ] **Step 4: Verify frontmatter parses and the marker is present**

Run: `npm run validate:skills`
Expected: PASSES with `Validated 27 skills.`. `validate:skills` checks only each skill's `SKILL.md` (references are not validated), and the `playwright-cli` directory now has a valid one. Output must NOT contain any of: `playwright-cli: frontmatter name must match directory.`, `playwright-cli: frontmatter description is required.`, `playwright-cli: source-adapted skills must include a Source adaptation note.`.

- [ ] **Step 5: Commit**

```bash
git add .github/skills/playwright-cli/SKILL.md
git commit -m "feat: vendor playwright-cli SKILL.md with source adaptation note"
```

---

### Task 3: Vendor the 10 reference docs verbatim

**Files:**
- Create: `.github/skills/playwright-cli/references/element-attributes.md`
- Create: `.github/skills/playwright-cli/references/playwright-tests.md`
- Create: `.github/skills/playwright-cli/references/request-mocking.md`
- Create: `.github/skills/playwright-cli/references/running-code.md`
- Create: `.github/skills/playwright-cli/references/session-management.md`
- Create: `.github/skills/playwright-cli/references/spec-driven-testing.md`
- Create: `.github/skills/playwright-cli/references/storage-state.md`
- Create: `.github/skills/playwright-cli/references/test-generation.md`
- Create: `.github/skills/playwright-cli/references/tracing.md`
- Create: `.github/skills/playwright-cli/references/video-recording.md`

- [ ] **Step 1: Write the failing pinned-references test**

In `tests/skills.test.ts`, add `existsSync` and `readdirSync` to the `node:fs` import if not already present, then add this test inside the `describe('Copilot skill inventory validation', ...)` block:

```ts
  it('vendors the exact 10 playwright-cli reference files', () => {
    const dir = '.github/skills/playwright-cli/references';
    expect(existsSync(dir)).toBe(true);
    expect(readdirSync(dir).sort()).toEqual([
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
  });
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- tests/skills.test.ts`
Expected: FAIL — `vendors the exact 10 playwright-cli reference files` fails because the directory has no files yet.

- [ ] **Step 3: Fetch all 10 references byte-faithfully**

```bash
base=https://raw.githubusercontent.com/microsoft/playwright-cli/main/skills/playwright-cli/references
for f in element-attributes playwright-tests request-mocking running-code \
         session-management spec-driven-testing storage-state test-generation \
         tracing video-recording; do
  curl -fsSL "$base/$f.md" -o ".github/skills/playwright-cli/references/$f.md"
done
```

Expected: 10 files created, no curl errors (exit 0).

- [ ] **Step 4: Confirm no empty files and do NOT edit the references**

Run: `find .github/skills/playwright-cli/references -name '*.md' -empty`
Expected: no output (no empty files).

The references stay byte-faithful — no frontmatter, no `Source adaptation:` marker, no edits. The validator never inspects them.

- [ ] **Step 5: Run the full inventory test — now green**

Run: `npm test -- tests/skills.test.ts`
Expected: ALL tests PASS, including `vendors the exact 10 playwright-cli reference files` and `accepts the repository skill inventory after implementation`.

- [ ] **Step 6: Commit**

```bash
git add tests/skills.test.ts .github/skills/playwright-cli/references
git commit -m "feat: vendor playwright-cli reference docs"
```

---

### Task 4: Reference the vendored skill from the documentation surfaces

**Files:**
- Modify: `.github/copilot-instructions.md:12-13` (workflow steps)
- Modify: `docs/cornerstone_playwright.md` (near the `### 5.2 Install playwright-cli skills` heading)

- [ ] **Step 1: Add a workflow line to copilot-instructions.md**

In `.github/copilot-instructions.md`, the numbered "Primary workflow" list currently ends step 7 with healing and step 8 with reviews. Insert a new step after the current step 7 ("Heal one failing test at a time with `playwright-heal-failure`.") and renumber the final step to 9:

```md
7. Heal one failing test at a time with `playwright-heal-failure`.
8. Use the vendored `playwright-cli` skill for token-efficient browser exploration, generation, and debug-attach during planning, generation, and healing.
9. Run annotation validation, annotation quality review, spec review, quality review, and evidence reporting before completion.
```

- [ ] **Step 2: Add a "vendored locally" note to the cornerstone doc**

In `docs/cornerstone_playwright.md`, find the line `### 5.2 Install playwright-cli skills`. Immediately below that heading (before the existing install commands), add:

```md
This skill is also vendored locally at `.github/skills/playwright-cli/` so Copilot CLI discovers it without a separate install. The commands below remain valid for standalone CLI use.
```

Leave the "Source URLs" block (lines 18–19) unchanged — it is provenance.

- [ ] **Step 3: Verify nothing else broke**

Run: `npm run validate:skills && npm test && npm run typecheck`
Expected: validate prints `Validated 27 skills.`; all vitest tests PASS; typecheck exits 0 with no output.

- [ ] **Step 4: Commit**

```bash
git add .github/copilot-instructions.md docs/cornerstone_playwright.md
git commit -m "docs: reference vendored playwright-cli skill"
```

---

### Task 5: Final verification

**Files:** none (verification only)

- [ ] **Step 1: Run the full gate**

Run: `npm run validate:skills && npm run validate:hooks && npm test && npm run typecheck`
Expected: skills validate to `Validated 27 skills.`; hooks validation passes; all tests PASS; typecheck clean.

- [ ] **Step 2: Confirm the vendored tree shape**

Run: `find .github/skills/playwright-cli -type f | sort`
Expected: exactly `SKILL.md` plus 10 files under `references/`.

- [ ] **Step 3: Confirm the Source adaptation marker**

Run: `grep -c "Source adaptation:" .github/skills/playwright-cli/SKILL.md`
Expected: `1`

---

## Self-Review

**Spec coverage:**
- §1 vendor SKILL.md + 10 refs → Tasks 2, 3. ✓
- §2 frontmatter strip + `Source adaptation:` marker in SKILL.md only → Task 2 Steps 2–3; refs untouched Task 3 Step 3. ✓
- §3 three coupled edits, append-at-end, TDD order → Task 1. ✓
- §4 copilot-instructions line + cornerstone §5.2 note, Source URLs kept → Task 4. ✓
- Verification (validate:skills, test, typecheck, byte-faithful) → Tasks 3–5. ✓

**Placeholder scan:** No TBD/TODO/"handle edge cases". All commands and file content are concrete.

**Type consistency:** Skill name `playwright-cli` is identical across the test literal, both validator arrays, the frontmatter `name`, and the directory path. Validator marker string `Source adaptation:` matches the appended text exactly.

**Note on expected-count:** `validate:skills` prints `Validated 27 skills.` (26 existing + 1 new). If the engineer sees `26`, the array edit in Task 1 Step 3 was missed.
