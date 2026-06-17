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

- **Frontmatter:** strip to `name: playwright-cli` + `description:` only. Drop the
  upstream `allowed-tools` key. Rationale: it is optional, and a known Copilot
  validator gap (microsoft/vscode-copilot-release issue #14131) does not yet
  recognize it; the repo convention is `name`+`description` only.
- **Cornerstone wiring:** append one short section to the vendored `SKILL.md`
  that links this skill into the planner → generator → healer loop and the spec
  review / quality review gates, so the skill is not an orphan tool. This is the
  only added (non-upstream) prose; it does not alter any upstream command docs.

### 3. Integration

- Register `playwright-cli` in `scripts/copilot/validate-skills.ts`
  `REQUIRED_SKILLS`. Mark it in the appropriate source-adapted/vendored grouping.
- Update `.github/copilot-instructions.md` and the `cornerstone_playwright.md`
  capability table to point at the local vendored skill instead of the external
  GitHub URL.

## Verification

- `npm run validate:skills` passes (new skill recognized, frontmatter valid).
- `npm test` and `npm run typecheck` green.
- Manual diff: vendored `SKILL.md` body and the 10 references match upstream
  (only frontmatter changed + the single appended wiring section in SKILL.md).

## Out of scope (YAGNI)

- No rewrite or condensation of upstream command docs.
- No new hooks, no agent changes.
- No `allowed-tools` wiring.
- No changes to other existing skills.
