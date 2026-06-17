# Vendor the official playwright-cli skill + Copilot CLI conformance re-audit

**Date:** 2026-06-16
**Status:** Approved design

## Problem

`cornerstone_playwright.md` and `.github/copilot-instructions.md` reference the
`playwright-cli` skill as a first-class capability, but the skill is **not
vendored** into `.github/skills/`. Agents are pointed at an external GitHub URL
instead of a local, Copilot-CLI-discoverable skill. This is the one real gap
found in the full re-audit.

## Re-audit result (Copilot CLI conformance)

Audited against official GitHub Copilot CLI docs (June 2026):

- Skill directories Copilot CLI searches include `.github/skills` — repo uses it. ✓
- Required SKILL.md frontmatter: `name` (lowercase-hyphen) + `description`.
  `allowed-tools` and `license` are optional. Repo's `name`+`description`-only
  convention is fully conformant. ✓
- `references/` subfolders are auto-discovered alongside SKILL.md. ✓
- Hook config schema (`type: "command"` + `bash`/`powershell`), agents
  (`.github/agents/*.agent.md`), and `copilot-instructions.md` — all already
  conformant (hook schema fixed and pushed in the prior branch). ✓

**Conclusion:** no further conformance changes needed beyond vendoring the
missing `playwright-cli` skill.

## Solution

### 1. Vendor `.github/skills/playwright-cli/`

Source: `microsoft/playwright-cli` repo, path `skills/playwright-cli/`.

- `SKILL.md` — verbatim upstream content (browser-automation command reference).
- `references/` — all 10 upstream docs, byte-faithful:
  `spec-driven-testing.md`, `test-generation.md`, `playwright-tests.md`,
  `session-management.md`, `storage-state.md`, `tracing.md`,
  `video-recording.md`, `request-mocking.md`, `running-code.md`,
  `element-attributes.md`.

**All upstream command examples and code blocks are kept verbatim** to preserve
command-reference accuracy.

### 2. Minimal adaptation

- **Frontmatter:** strip to `name: playwright-cli` + `description:` only (keep the
  upstream description text). Drop the upstream `allowed-tools` key. Rationale: it
  is optional, a known Copilot validator gap
  (microsoft/vscode-copilot-release issue #14131) does not yet recognize it, and
  the repo convention/parser reads only `name`+`description`.
- **Source adaptation note:** append one short section to the vendored `SKILL.md`
  that (a) contains the literal marker `Source adaptation:` required by the
  validator, and (b) links this skill into the planner → generator → healer loop
  and the spec review / quality review gates so it is not an orphan tool. This is
  the only added (non-upstream) prose and does not alter any upstream command
  docs. The marker/section lives in `SKILL.md` **only**; the 10 reference files
  stay byte-faithful with no marker and no edits.

### 3. Integration (three coupled edits, append-at-end, TDD order)

The skill list is asserted in three coupled places. `playwright-cli` is appended
at the end of each (it is a vendored capability, not part of the original
Cornerstone role sequence):

1. `scripts/copilot/validate-skills.ts` → `REQUIRED_SKILLS`
2. `scripts/copilot/validate-skills.ts` → `SOURCE_ADAPTED_SKILLS`
   (it is genuinely adapted: frontmatter stripped + note appended)
3. `tests/skills.test.ts` → the hardcoded `REQUIRED_SKILLS` literal at the
   `toEqual([...])` assertion

TDD order: update the test literal (red) → update both validator arrays (green) →
add the skill files so the real-filesystem validation test passes.

### 4. Documentation surfaces

- `.github/copilot-instructions.md` — add one workflow line referencing the
  vendored `playwright-cli` skill for browser exploration / generation /
  debug-attach (fits the generate/heal steps).
- `docs/cornerstone_playwright.md` — add a short note near §5.2
  ("Install playwright-cli skills") that the skill is now **vendored locally** at
  `.github/skills/playwright-cli/`. Leave the existing "Source URLs" block
  (lines 18–19) pointed at upstream as provenance; do not rewrite citations into
  local paths.

## Verification

- `npm run validate:skills` passes (new skill recognized, frontmatter valid,
  `Source adaptation:` marker present).
- `npm test` (including the `skills.test.ts` literal and the real-FS validation
  test) and `npm run typecheck` green.
- Manual diff: vendored `SKILL.md` body and the 10 references match upstream
  (only frontmatter changed + the single appended Source adaptation section in
  SKILL.md). References fetched from upstream raw URLs at implementation time.

## Out of scope (YAGNI)

- No rewrite or condensation of upstream command docs.
- No new hooks, no agent changes.
- No `allowed-tools` wiring.
- No changes to other existing skills.
- No rewriting of the cornerstone-doc "Source URLs" provenance citations.
