# Foundation Copilot Playwright Design

## Summary

Bring the current standalone Cornerstone Playwright repo into alignment with official GitHub Copilot CLI hook/skill/agent docs, while closing the biggest requirement gap from `input.md`: the missing `playwright-plan-from-prd` skill and packet templates.

This phase is intentionally foundation-only. It fixes runtime correctness and creates reusable workflow artifacts so later phases can deepen CI, reporting, coverage analysis, and richer automation without changing the basic shape again.

## Goals

- Replace the current non-standard hook JSON with official Copilot hook schema.
- Strengthen hook validation so invalid official schema fails locally.
- Add `playwright-plan-from-prd` as the missing planning bridge.
- Add reusable templates for planning, scenario generation, healing, spec review, quality review, and evidence.
- Update skill validation to require all foundation skills.
- Keep existing guard and annotation behavior green.

## Non-Goals

- Implement full CI/reporting phase.
- Build complete prompt-classification or report-generation engines.
- Generate real Playwright tests against an application.
- Add dual Codex/Copilot runtime support.

## Architecture

The foundation has four layers:

1. **Copilot runtime layer**
   - `.github/hooks/*.json`
   - `.github/agents/*.agent.md`
   - `.github/skills/*/SKILL.md`
   - Must follow official Copilot structure.

2. **Workflow layer**
   - `playwright-plan-from-prd` converts PRD/manual QA/feature notes into planner-ready Playwright test plans.
   - Generation and healing skills consume exact packets instead of vague context.

3. **Template layer**
   - Templates live beside the skill that owns them, under `references/`.
   - Templates standardize packets and review output without bloating skill front matter.

4. **Validation layer**
   - `validate-hooks.ts` validates official hook shape.
   - `validate-skills.ts` enforces the required foundation skill set.

## Hook Schema

`cornerstone-playwright-guardrails.json` must use this official shape:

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

Hook command scripts may be conservative no-op stubs in this phase, as long as they are valid targets and do not block normal Copilot operation. Existing guard scripts remain directly testable through `npm run guards`.

## Validation Rules

`validate-hooks.ts` must:

- require top-level `version: 1`
- require top-level `hooks`
- require each configured hook event value to be an array
- reject legacy top-level event objects such as `{ "sessionStart": { ... } }`
- require every hook entry to have `type`
- for `type: "prompt"`, require `prompt`
- for `type: "command"`, require one of `command`, `bash`, or `powershell`
- accept the required events: `sessionStart`, `userPromptSubmitted`, `preToolUse`, `postToolUse`, `errorOccurred`

`validate-skills.ts` must require 11 foundation skills, including `playwright-plan-from-prd`.

## Skills And Templates

Add:

```text
.github/skills/playwright-plan-from-prd/SKILL.md
.github/skills/playwright-plan-from-prd/references/plan-template.md
.github/skills/playwright-generate-scenario/references/scenario-packet-template.md
.github/skills/playwright-heal-failure/references/healing-packet-template.md
.github/skills/playwright-spec-review/references/spec-review-template.md
.github/skills/playwright-quality-review/references/quality-review-template.md
.github/skills/playwright-verification-before-completion/references/evidence-template.md
```

Update existing skills to reference their templates explicitly.

`playwright-plan-from-prd` responsibilities:

- accept PRD/manual QA/feature notes
- require seed test or setup-map context
- produce `specs/*.plan.md`
- slice broad coverage into scenario packets
- route approved scenarios to `playwright-generate-scenario`

## Tests

Add or update tests so:

- legacy hook shape fails validation
- official hook shape passes validation
- hook entries missing `type` fail
- prompt entries missing `prompt` fail
- command entries missing `command`, `bash`, or `powershell` fail
- skill validator requires `playwright-plan-from-prd`
- existing guard and annotation tests stay green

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

- tests pass
- typecheck passes
- skill validator reports 11 skills
- hook validator reports official schema valid
- guard scripts pass on fixture files
- annotation validator passes on fixture file
- changes committed and pushed to public repo

## Assumptions

- Target runtime remains GitHub Copilot CLI.
- This phase fixes foundation correctness, not full CI/reporting.
- Official Copilot hooks are JSON files under `.github/hooks/` with `version` and `hooks`.
- Playwright Test Agents remain external Playwright capabilities; this repo governs how Copilot should plan, generate, heal, annotate, review, and report around them.
