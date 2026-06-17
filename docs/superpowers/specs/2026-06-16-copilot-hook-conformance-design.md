# Design: Copilot CLI Hook Conformance + Guard Wiring

Date: 2026-06-16
Status: Approved

## Problem

The repo's Copilot CLI hook configuration does not match the official GitHub Copilot
CLI hook schema, so the hooks will not load/run under Copilot CLI. The invalid schema
is encoded in three coupled places, and the hook scripts are no-op stubs that perform
no guarding.

Verified against official docs (June 2026):
- Hooks reference: https://docs.github.com/en/copilot/reference/hooks-reference
- Using hooks (CLI): https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-hooks
- Hooks concept: https://docs.github.com/en/copilot/concepts/agents/hooks

Confirmed-correct, no change needed: `.github/agents/*.agent.md`, `.github/skills/<name>/SKILL.md`,
and `.github/copilot-instructions.md` all already match official conventions.

### Official hook entry schema (authoritative)

- The only valid entry `type` is `"command"`. There is **no** `prompt` or `http` type.
- The script lives in `bash` (Unix) and/or `powershell` (Windows) keys — there is **no**
  `command` key.
- Valid events: `sessionStart`, `sessionEnd`, `userPromptSubmitted`, `preToolUse`,
  `postToolUse`, `agentStop`, `subagentStop`, `errorOccurred`.

### Official hook I/O contract (authoritative)

- `sessionStart`: stdin `{sessionId,timestamp,cwd,source,initialPrompt}`; may emit
  `{"additionalContext": string}` on stdout to inject session context.
- `userPromptSubmitted`: stdin `{sessionId,timestamp,cwd,prompt}`; output is ignored
  (notification-only).
- `preToolUse`: stdin `{sessionId,timestamp,cwd,toolName,toolArgs}`; emits
  `{"permissionDecision":"allow"|"deny"|"ask","permissionDecisionReason":string,"modifiedArgs":object}`.
  Exit `0` = parse stdout; exit `2` = deny; any other non-zero/timeout = **fail-closed deny**.
- `postToolUse`: stdin includes `toolResult`; may emit `{"additionalContext":string,"modifiedResult":...}`.
  Advisory; `{}`/empty keeps the original result.

### Current invalid artifacts

1. `.github/hooks/cornerstone-playwright-guardrails.json` — uses `type:"prompt"` for
   `sessionStart` and a `command` field for the rest.
2. `scripts/copilot/validate-hooks.ts` — accepts `prompt`/`command`/`http` and a `command` field.
3. `tests/hooks.test.ts` — its `officialConfig` fixture and cases assert the fictional schema.
4. `scripts/copilot/hooks/*.mjs` (5 files) — all `process.exit(0)` no-op stubs.

## Solution

### 1. Rewrite hook config to the real schema

`.github/hooks/cornerstone-playwright-guardrails.json`:
- top-level `{"version":1,"hooks":{…}}` (unchanged).
- Every entry: `type:"command"`, both `bash` and `powershell` keys (identical command),
  and `timeoutSec`.
- `sessionStart` becomes a command that prints
  `{"additionalContext":"Local Cornerstone Playwright Copilot ecosystem active. Use .github/agents and .github/skills."}`.
- Drop all `prompt`/`http` usage.
- Baseline events kept: `sessionStart`, `userPromptSubmitted`, `preToolUse`,
  `postToolUse`, `errorOccurred`.

### 2. Hook runtime: `.mjs` stubs → `.ts` via tsx

There is no compiled JS (tsconfig is `noEmit`; all npm scripts use `tsx`). So:
- Delete the five `scripts/copilot/hooks/*.mjs` stubs.
- Add `scripts/copilot/hooks/<name>.ts` for each event, importing the existing guard
  functions directly.
- Hook commands invoke `npx tsx scripts/copilot/hooks/<name>.ts` in both `bash` and
  `powershell` keys.

### 3. Wire the guards

- `pre-tool-guard.ts` (`preToolUse`): parse stdin. If `toolName` is a file write/edit
  and the target path matches `*.spec|*.test` and the stringified `toolArgs` content
  contains `page.waitForTimeout(`, `waitUntil: 'networkidle'`, `test.skip(`, or
  `test.fixme(`, emit `{"permissionDecision":"deny","permissionDecisionReason":…}` and
  exit 2. Otherwise emit `{"permissionDecision":"allow"}` and exit 0.
  **Robustness:** wrap everything in try/catch; on any internal error or unparseable
  stdin, default to allow (exit 0) so a hook bug cannot fail-closed every tool call.
  Reuse the regexes from `detect-networkidle-sleeps.ts` and `detect-fixme-only-healing.ts`.
- `post-tool-validate.ts` (`postToolUse`): parse stdin; if a `*.spec|*.test` file was
  written, scan that file from disk with `scanForUnsafeWaits`, `scanForFixmeOnlyHealing`,
  and `validatePlaywrightAnnotations`; if findings exist, emit
  `{"additionalContext":"<findings summary>"}`. Always exit 0. Non-blocking/advisory.
- `session-start.ts` (`sessionStart`): emit the `additionalContext` banner. Exit 0.
- `classify-prompt.ts` (`userPromptSubmitted`) and `error-report.ts` (`errorOccurred`):
  minimal notification scripts. Output is ignored by Copilot for `userPromptSubmitted`;
  documented as notification-only, no gating behavior claimed.

### 4. Fix the validator

`scripts/copilot/validate-hooks.ts`:
- `hookTypes` → `['command']` only.
- Each entry must have `type` `"command"` (default when omitted) and must include **both**
  `bash` and `powershell` (drop acceptance of `command`/`prompt`/`http`).
- Allow optional events `sessionEnd`, `agentStop`, `subagentStop`; keep the required
  baseline set in `validateRepoHookConfig`.

**Decision:** require both `bash` and `powershell` (stricter than Copilot, which needs
only the current OS's key) so the repo runs identically on any contributor's machine.

### 5. Fix the tests

`tests/hooks.test.ts`: rewrite the `officialConfig` fixture to the real schema; replace
the `prompt`/`http` cases with `bash`/`powershell`-requirement cases; keep the
legacy-top-level and array-shape cases.

### 6. Docs sweep

Grep `docs/` for documentation of the old hook schema (e.g.
`docs/cornerstone_playwright.md`, `docs/agents/playwright-testing.md`) and correct any
schema/example that shows `prompt`/`http`/`command`-field hooks.

## Out of scope

- Changing agents, skills, or `copilot-instructions.md` (already conformant).
- Adding new guard rules beyond the existing four patterns.
- Making `userPromptSubmitted`/`errorOccurred` do gating work (contract does not allow it).

## Verification

- `npm run validate:hooks` passes against the rewritten config.
- `npm test` passes with the rewritten `hooks.test.ts`.
- `npm run typecheck` passes for the new `.ts` hooks.
- Manual: feed a sample `preToolUse` stdin payload containing `networkidle` to
  `pre-tool-guard.ts` and confirm a `deny` decision + exit 2; feed a clean payload and
  confirm `allow` + exit 0.
