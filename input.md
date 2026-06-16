$superpowers:brainstorming Here is the content of the chat, I want you to build this from scratch as a standalone repo so first make a full acknowledgement of the content and do the process of spec, plan and execute, creating the multi-agentic ecosystem I need (The documents you can find at ./docs):

# User:
"""
Review this document and based on that find what within it can be used to generate and heal playwright testing, find on the web for reference on trustworthy and up-to-date (June 2026) sources, specially into playwright official docs (e.g. look into https://playwright.dev/docs/test-agents) and playwright github (e.g. look into https://github.com/microsoft/playwright/tree/main/.claude/skills, https://github.com/microsoft/playwright/tree/main/packages/playwright/src/agents) and other tools like playwright-cli (e.g. https://github.com/microsoft/playwright-cli, https://github.com/microsoft/playwright-cli/tree/main/.claude/skills/dev, https://github.com/microsoft/playwright-cli/tree/main/skills/playwright-cli)
"""

# LLM Answer:
"""
## Verdict

Your `cornerstone_development.md` can become the **governance layer** around Playwright’s native AI test workflow. Playwright already provides the operational loop — **planner → generator → healer** — but your document adds the missing engineering controls: orientation, exact task packets, TDD discipline, spec review, quality review, diagnosis discipline, evidence, and human approval gates. 

As of June 2026, Playwright’s official docs describe three built-in Test Agents: **planner** explores the app and writes a Markdown test plan, **generator** converts that plan into Playwright Test files, and **healer** runs/fixes failing tests. They can be used independently, sequentially, or chained. ([Playwright][1])

---

## 1. What from your document maps directly to Playwright generation/healing

| From `cornerstone_development.md`                                                                 | Use in Playwright testing                                                                                                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Prime directive: orient → clarify → document → slice → triage → implement → review → validate** | Wraps Playwright’s planner/generator/healer so tests are not just generated, but traced to requirements and reviewed.                                                                                                                                                                        |
| **Explorer Subagent**                                                                             | Equivalent to Playwright **planner** exploration: map pages, flows, forms, edge cases, state, auth, and test seams.                                                                                                                                                                          |
| **Spec Writer / PRD / Issue Slicer**                                                              | Feed Playwright planner with PRD/context and convert requirements into `specs/*.md` plans. Playwright planner accepts an optional PRD and outputs a human-readable Markdown plan precise enough for generation. ([Playwright][1])                                                            |
| **Implementer Subagent + TDD Standard**                                                           | Use Playwright **generator** as the implementer: one scenario at a time, generate executable tests from the spec, verify selectors live, run tests. Playwright generator’s current source explicitly says it should execute each step in real time and then write a test file. ([GitHub][2]) |
| **Diagnoser Subagent**                                                                            | Use Playwright **healer** for failed tests: reproduce, inspect UI, identify locator/timing/data/assertion drift, patch, rerun. Playwright healer source follows this same loop. ([GitHub][3])                                                                                                |
| **Spec Reviewer**                                                                                 | Critical addition. After generation/healing, compare test behavior back to the Markdown spec. This prevents “green but wrong” tests.                                                                                                                                                         |
| **Code Quality Reviewer**                                                                         | Critical addition. Review locator quality, assertions, isolation, fixture use, no sleeps, no `networkidle`, no fragile CSS/XPath unless justified.                                                                                                                                           |
| **Evidence Standard**                                                                             | Every generated/healed test should report changed files, commands run, pass/fail result, spec review, quality review, risks.                                                                                                                                                                 |

---

## 2. Current Playwright-native pieces to use

### A. Playwright Test Agents

Run agent initialization per target agentic loop:

```bash
npx playwright init-agents --loop=claude
npx playwright init-agents --loop=codex
npx playwright init-agents --loop=opencode
npx playwright init-agents --loop=vscode
```

The docs say these definitions should be regenerated whenever Playwright is updated, because they pick up new tools and instructions. ([Playwright][1])

The Playwright source currently exposes `init-agents` with provider choices including `claude`, `codex`, `copilot`, `opencode`, `vscode`, and `vscode-legacy`; it also exposes test options useful for healing, such as `--debug=cli`, `--last-failed`, `--trace`, `--retries`, `--workers`, and `--update-source-method`. ([GitHub][4])

### B. Playwright CLI skills

Use:

```bash
npm install -g @playwright/cli@latest
playwright-cli install --skills
```

The official Playwright CLI docs describe `playwright-cli` as a token-efficient browser automation CLI for coding agents; they explicitly contrast it with MCP, saying CLI is better for coding agents that need skill-based workflows and limited context usage, while MCP is better for persistent agentic loops over page structure. ([Playwright][5])

The installed skills cover exactly what your workflow needs: test running/debugging, request mocking, arbitrary Playwright code, browser sessions, storage state, test generation, tracing, video, and element attribute inspection. ([Playwright][6])

### C. Spec-driven testing reference

The official `playwright-cli` skill includes a **spec-driven testing** reference with the same loop you want: **plan → generate → heal**. It says planning writes a spec file, generation turns that spec into Playwright tests, and healing diagnoses failing tests, fixes code, and reconciles the spec with reality. ([GitHub][7])

This is the strongest match with your document.

---

## 3. Best combined workflow

Use this as the final process:

```text
Controller
→ Orient repo/test setup
→ Create or verify seed.spec.ts
→ Planner creates specs/*.plan.md
→ Spec review: does plan match PRD/user flow?
→ Generator creates one test file per scenario
→ Run generated tests
→ Healer fixes failures one at a time
→ Spec review: did healed test still test intended behavior?
→ Code quality review: are locators/assertions/fixtures robust?
→ Evidence report
```

### Step 1 — Setup

Required artifacts:

```text
tests/seed.spec.ts
tests/fixtures.ts if custom setup/auth exists
specs/
playwright.config.ts
AGENTS.md or CLAUDE.md
docs/agents/playwright-testing.md
```

The Playwright docs emphasize the **seed test**: it sets up the page/environment, runs global setup, fixtures, hooks, and becomes the example starting point for generated tests. ([Playwright][1])

### Step 2 — Plan

Ask the Playwright planner:

```text
Use the Playwright planner to explore the guest checkout flow.

Inputs:
- seed: tests/seed.spec.ts
- PRD/context: docs/requirements/checkout.md
- Output: specs/guest-checkout.plan.md

Cover:
- happy path
- validation errors
- edge cases
- persistence/reload behavior
- navigation/back behavior
- payment failure state
```

Playwright planner source requires it to set up the page, explore snapshots, identify interactive elements/forms/navigation/functionality, analyze user flows, and write scenarios with titles, steps, expected outcomes, assumptions, success criteria, and failure conditions. ([GitHub][8])

### Step 3 — Generate

Generate one scenario at a time, not a whole unstable suite at once:

```text
Use the Playwright generator for scenario 1.1 in specs/guest-checkout.plan.md.
Generate exactly one test file.
Use the seed declared in the spec.
Run the scenario live.
Use generated locators and explicit assertions.
Do not add unrelated coverage.
```

The CLI spec-driven reference recommends one test per file, scenario names matching file names, step comments before generated actions, importing from fixtures when present, and restarting/closing sessions between scenarios. ([GitHub][7])

### Step 4 — Heal

For failures:

```text
Use Playwright healer on failing test:
tests/checkout/guest-checkout-valid-card.spec.ts

Rules:
- reproduce first
- debug with --debug=cli
- inspect snapshot, console, network
- fix one failure at a time
- rerun single test
- update spec only if user-visible behavior changed
- stop if app regression vs intended behavior is unclear
```

The official CLI healing guidance says to find failing tests, debug one failure with `--debug=cli`, attach with `playwright-cli`, inspect snapshot/console/network, rehearse corrected interaction, edit the test, rerun, never add sleeps, and never use `networkidle`. ([GitHub][7])

---

## 4. Quality rules for generated/healed tests

Use these as non-negotiable reviewer checks.

Generated/healed tests should verify **user-visible behavior**, not implementation details. Playwright’s best-practices doc explicitly says tests should interact with rendered output and avoid relying on details like function names, arrays, or CSS classes. ([Playwright][9])

Prefer Playwright locators such as `getByRole`, `getByText`, `getByLabel`, `getByPlaceholder`, `getByAltText`, `getByTitle`, and `getByTestId`; Playwright says locators are central to auto-waiting/retryability and recommends prioritizing user-facing attributes and explicit contracts. ([Playwright][10])

Use auto-retrying web assertions like `toBeVisible`, `toHaveText`, `toHaveValue`, `toBeChecked`, `toHaveURL`, and `toMatchAriaSnapshot`; Playwright warns that non-retrying assertions can lead to flaky tests when web pages update asynchronously. ([Playwright][11])

Use traces for hard failures, especially CI failures; Playwright’s Trace Viewer is intended for exploring recorded traces after a script runs and debugging tests when they fail in CI. ([Playwright][12])

---

## 5. The important gap your document fills

Playwright’s healer can make a test pass. Your document makes sure the fix is **legitimate**.

Without your review gates, a healer can accidentally:

```text
wrongly loosen assertion
skip real regression
replace good locator with fragile locator
update expected text to match a bug
mark fixme too early
heal away intended behavior
```

Your document prevents this with:

```text
Implementer / Healer
→ Spec Reviewer: did it still test the right requirement?
→ Code Quality Reviewer: is it robust and maintainable?
→ Final Reviewer: is the branch merge-ready?
→ Evidence Standard: what changed, what passed, what remains risky?
```

That is the best architecture: **Playwright does browser-level intelligence; Cornerstone controls engineering correctness.**

---

## 6. Recommended repo instruction snippet

Add this to `AGENTS.md`, `CLAUDE.md`, or `docs/agents/playwright-testing.md`:

```md
# Playwright AI Test Generation + Healing Standard

Use Playwright native agents and playwright-cli skills.

Core loop:
1. Plan with Playwright planner.
2. Generate with Playwright generator.
3. Heal with Playwright healer.
4. Review with Cornerstone gates.

Rules:
- Always start from `tests/seed.spec.ts`.
- Store human-readable plans in `specs/*.plan.md`.
- Generate one scenario at a time.
- One test file per scenario where feasible.
- Run generated tests before review.
- Heal one failing test at a time.
- Reproduce before patching.
- Prefer role/text/label/test-id locators.
- Prefer auto-retrying Playwright assertions.
- Never add sleeps as a fix.
- Never use `networkidle`.
- Do not silently update the spec when behavior changed.
- If spec and app disagree, stop and ask whether this is intended change or app regression.
- After generation/healing, run:
  - Spec review: right behavior?
  - Code quality review: robust test?
  - Evidence report: commands, files, result, risks.

Evidence format:
## Done Evidence
Task:
Spec:
Tests changed:
Commands:
Result:
Spec review:
Quality review:
Risks:
Follow-ups:
```

---

## 7. Caveat for Python Playwright

The current official Test Agents workflow is centered on **Playwright Test / JS/TS**. There is an open GitHub feature request asking for Python support for planner/generator/healer, and the issue text states that the current agents support only the JS/TS Playwright Test runner. ([GitHub][13])

So, for Python projects, the best June 2026 approach is:

```text
planner → still useful for specs
generator → use as reference, then adapt to Python manually/custom agent
healer → use CLI/debugging principles, but custom pytest healing loop required
```

For JS/TS Playwright Test projects, use the native agents directly.

[1]: https://playwright.dev/docs/test-agents "Agents | Playwright"
[2]: https://raw.githubusercontent.com/microsoft/playwright/main/packages/playwright/src/agents/playwright-test-generator.agent.md "raw.githubusercontent.com"
[3]: https://raw.githubusercontent.com/microsoft/playwright/main/packages/playwright/src/agents/playwright-test-healer.agent.md "raw.githubusercontent.com"
[4]: https://github.com/microsoft/playwright/blob/main/packages/playwright/src/program.ts "playwright/packages/playwright/src/program.ts at main · microsoft/playwright · GitHub"
[5]: https://playwright.dev/docs/getting-started-cli "Coding agents | Playwright"
[6]: https://playwright.dev/agent-cli/skills "Skills | Playwright"
[7]: https://raw.githubusercontent.com/microsoft/playwright-cli/main/skills/playwright-cli/references/spec-driven-testing.md "raw.githubusercontent.com"
[8]: https://raw.githubusercontent.com/microsoft/playwright/main/packages/playwright/src/agents/playwright-test-planner.agent.md "raw.githubusercontent.com"
[9]: https://playwright.dev/docs/best-practices "Best Practices | Playwright"
[10]: https://playwright.dev/docs/locators "Locators | Playwright"
[11]: https://playwright.dev/docs/test-assertions "Assertions | Playwright"
[12]: https://playwright.dev/docs/trace-viewer "Trace viewer | Playwright"
[13]: https://github.com/microsoft/playwright/issues/38610 "[Feature]: Playwright Test Agents support for Python (planner / generator / healer) · Issue #38610 · microsoft/playwright · GitHub"

"""

# User:
"""
The skills of cornerstone-development.md is based on the skills of https://github.com/mattpocock/skills/tree/main/skills , make sure to read it and be aware of the skills and what their scope.
"""

# LLM Answer:
"""
Understood. I checked the current `mattpocock/skills` repo, not just your derived `cornerstone_development.md`.

Important correction / framing:

Your document is **not a generic subagent framework only**. It is a **controller-layer synthesis** built from Matt Pocock’s skill set plus Obra-style subagent-driven development. The uploaded file itself states that it was built from Matt Pocock skill files plus Obra SDD raw files, and that Matt’s plugin exposes 15 core skills. 

## Current Matt Pocock skills scope

The repo’s `skills/` directory currently has broad folders such as `engineering`, `productivity`, `personal`, `misc`, `in-progress`, and `deprecated`, but the plugin manifest exposes this active set of 15 skills: `diagnose`, `grill-with-docs`, `triage`, `improve-codebase-architecture`, `setup-matt-pocock-skills`, `tdd`, `to-issues`, `to-prd`, `zoom-out`, `prototype`, `caveman`, `grill-me`, `handoff`, `teach`, and `write-a-skill`. ([GitHub][1])

## Scope map I’ll use going forward

| Skill                           | Scope                                                                                                                                                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `setup-matt-pocock-skills`      | Repo setup for issue tracker, triage labels, domain docs, `AGENTS.md` / `CLAUDE.md`, and `docs/agents/*`. Run before engineering skills if context is missing. ([GitHub][2])                           |
| `zoom-out`                      | Codebase orientation. Produces higher-level map of modules, callers, and context before editing unfamiliar areas. ([GitHub][3])                                                                        |
| `grill-with-docs`               | Requirements/design clarification against domain glossary, code reality, and ADRs. Updates `CONTEXT.md`; offers ADRs only for hard-to-reverse, surprising trade-offs. ([GitHub][4])                    |
| `to-prd`                        | Converts known conversation/codebase context into a PRD. Does not re-interview. Includes problem, solution, user stories, implementation decisions, testing decisions, and out of scope. ([GitHub][5]) |
| `to-issues`                     | Breaks PRD/plan into vertical tracer-bullet issues, preferably AFK-ready, not horizontal layer tickets. ([GitHub][6])                                                                                  |
| `triage`                        | Issue state machine: `bug` / `enhancement` plus `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. Includes reproduction before grilling bugs. ([GitHub][7])               |
| `tdd`                           | Red-green-refactor, one behavior at a time, tests through public interfaces, no internal implementation tests, no horizontal “write all tests first” batch. ([GitHub][8])                              |
| `diagnose`                      | Hard bug/perf/flaky loop: build deterministic feedback loop, reproduce, ranked hypotheses, instrument one variable, regression test, fix, cleanup/postmortem. ([GitHub][9])                            |
| `improve-codebase-architecture` | Finds deepening opportunities: shallow modules, weak seams, poor locality, leaked internals, testability/AI-navigability issues. Produces candidates, not immediate refactors. ([GitHub][10])          |
| `prototype`                     | Throwaway prototype to answer a design question: logic/state terminal app or UI variants. Must be clearly marked, runnable by one command, deleted or absorbed after learning. ([GitHub][11])          |
| `caveman`                       | Persistent ultra-compressed communication mode. Technical accuracy kept; filler removed. ([GitHub][12])                                                                                                |
| `grill-me`                      | General plan/design interrogation without the repo-doc integration of `grill-with-docs`. ([GitHub][13])                                                                                                |
| `handoff`                       | Compact handoff document for another agent/session, saved to temp dir, with suggested skills and no duplicate content. ([GitHub][14])                                                                  |
| `teach`                         | Stateful teaching workspace with mission, lessons, reference docs, resources, learning records, and retrieval-practice style pedagogy. ([GitHub][15])                                                  |
| `write-a-skill`                 | Creates new skills with proper `SKILL.md`, optional references/examples/scripts, tight trigger description, and progressive disclosure. ([GitHub][16])                                                 |

## How this changes the Playwright answer

For Playwright generation/healing, I will treat Matt Pocock skills as **workflow capabilities**, not just labels:

```text
setup-matt-pocock-skills
→ configure repo skill context

zoom-out
→ map existing Playwright setup, fixtures, auth, seed tests, app routes

grill-with-docs
→ clarify test intent against domain glossary and app behavior

to-prd / to-issues
→ turn desired test coverage into PRD + vertical test slices

tdd
→ generate tests one behavior at a time, through public user-facing seams

diagnose
→ handle flaky/failing Playwright tests with repro-first discipline

improve-codebase-architecture
→ identify bad test seams, shallow page objects, brittle helpers, poor fixture boundaries

handoff
→ save context for next agent/session

write-a-skill
→ create a dedicated Playwright generation/healing skill if this workflow repeats
```

So the right framing is:

**Playwright native agents/CLI skills** provide the browser/test automation mechanics.
**Matt Pocock skills** provide the engineering workflow discipline.
**Your `cornerstone_development.md`** composes those into a controller + subagent review system.

[1]: https://github.com/mattpocock/skills/tree/main/skills "skills/skills at main · mattpocock/skills · GitHub"
[2]: https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/setup-matt-pocock-skills/SKILL.md "raw.githubusercontent.com"
[3]: https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/zoom-out/SKILL.md "raw.githubusercontent.com"
[4]: https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/grill-with-docs/SKILL.md "raw.githubusercontent.com"
[5]: https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/to-prd/SKILL.md "raw.githubusercontent.com"
[6]: https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/to-issues/SKILL.md "raw.githubusercontent.com"
[7]: https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/triage/SKILL.md "raw.githubusercontent.com"
[8]: https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/tdd/SKILL.md "raw.githubusercontent.com"
[9]: https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/diagnose/SKILL.md "raw.githubusercontent.com"
[10]: https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/improve-codebase-architecture/SKILL.md "raw.githubusercontent.com"
[11]: https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/prototype/SKILL.md "raw.githubusercontent.com"
[12]: https://raw.githubusercontent.com/mattpocock/skills/main/skills/productivity/caveman/SKILL.md "raw.githubusercontent.com"
[13]: https://raw.githubusercontent.com/mattpocock/skills/main/skills/productivity/grill-me/SKILL.md "raw.githubusercontent.com"
[14]: https://raw.githubusercontent.com/mattpocock/skills/main/skills/productivity/handoff/SKILL.md "raw.githubusercontent.com"
[15]: https://raw.githubusercontent.com/mattpocock/skills/main/skills/productivity/teach/SKILL.md "raw.githubusercontent.com"
[16]: https://raw.githubusercontent.com/mattpocock/skills/main/skills/productivity/write-a-skill/SKILL.md "raw.githubusercontent.com"

"""

# User:
"""
The skills of cornerstone-development.md is based also on the skills of https://github.com/obra/superpowers/tree/main/skills , make sure to read it and be aware of the skills and what their scope.
"""

# LLM Answer:
"""
Understood. I checked the current `obra/superpowers/skills` tree and will treat it as a second foundation of `cornerstone_development.md`, alongside Matt Pocock’s skills.

Your uploaded document already says it was built from **Matt Pocock skill files + Obra subagent-driven-development raw files**, and it explicitly carries Obra-style rules such as **fresh subagent per task**, **no inherited context**, **implementer → spec review → quality review**, **no skipped review loops**, and **model tier by task complexity**. 

## Current Obra Superpowers skill set

The current `obra/superpowers/skills` tree includes these active skills: `brainstorming`, `dispatching-parallel-agents`, `executing-plans`, `finishing-a-development-branch`, `receiving-code-review`, `requesting-code-review`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `writing-plans`, and `writing-skills`. ([GitHub][1])

## Scope map I’ll use

| Obra skill                       | Scope                                                                                                                                                                    |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `using-superpowers`              | Meta-skill. Check for applicable skills before acting; user instructions still override skills. ([GitHub][2])                                                            |
| `brainstorming`                  | Design before code. Explore context, ask one question at a time, propose 2–3 approaches, get approval, write design doc, then move to `writing-plans`. ([GitHub][3])     |
| `writing-plans`                  | Turn approved specs into exact, bite-sized implementation plans with paths, code, commands, expected outputs, TDD steps, and no placeholders. ([GitHub][4])              |
| `using-git-worktrees`            | Ensure isolated workspace, prefer native worktree tools, verify clean baseline before work. ([GitHub][5])                                                                |
| `subagent-driven-development`    | Execute plans with a **fresh implementer per task**, then **spec compliance review first**, then **code quality review**. No inherited session context. ([GitHub][6])    |
| `executing-plans`                | Fallback execution mode when subagents are unavailable; load/review plan, execute exactly, stop on blockers, then finish branch. ([GitHub][7])                           |
| `test-driven-development`        | Rigid RED-GREEN-REFACTOR. No production code without first watching a failing test. ([GitHub][8])                                                                        |
| `systematic-debugging`           | Root cause before fixes. Reproduce, inspect recent changes, gather evidence, compare working patterns, test one hypothesis, then fix with regression test. ([GitHub][9]) |
| `dispatching-parallel-agents`    | Use only for independent problem domains; one focused agent per domain, self-contained context, then integrate and verify full suite. ([GitHub][10])                     |
| `requesting-code-review`         | Review early and often; mandatory after tasks/major features/before merge; fix Critical and Important issues before proceeding. ([GitHub][11])                           |
| `receiving-code-review`          | Treat review feedback as technical claims to verify, not orders to blindly implement; clarify unclear items before fixing. ([GitHub][12])                                |
| `verification-before-completion` | No completion/success claim without fresh verification evidence. Identify command, run it, read output, then claim only what evidence proves. ([GitHub][13])             |
| `finishing-a-development-branch` | After implementation and passing tests, present structured options: merge locally, create PR, keep branch, or discard with confirmation. ([GitHub][14])                  |
| `writing-skills`                 | Create/edit skills using TDD for process docs: failing pressure scenario first, then minimal skill, then refactor loopholes. ([GitHub][15])                              |

## How this affects the Playwright reconstruction

For `cornerstone_playwright.md`, I should not only adapt Matt Pocock’s PRD/issues/triage/diagnose/TDD architecture. I should also preserve Obra’s stricter workflow spine:

```text
using-superpowers
→ brainstorming / design approval
→ writing-plans
→ using-git-worktrees
→ subagent-driven-development
→ test-driven-development
→ requesting-code-review
→ receiving-code-review
→ verification-before-completion
→ finishing-a-development-branch
```

For Playwright, that becomes:

```text
Design test intent
→ write Playwright test plan/spec
→ isolate branch/worktree
→ generate one scenario at a time
→ run test and verify red/green when applicable
→ heal failures via root-cause debugging
→ spec review: right behavior?
→ quality review: robust Playwright code?
→ fresh verification before claiming complete
→ branch finish / PR / handoff
```

The main difference from the Matt Pocock side is that **Obra is more rigid about sequence and discipline**: design before implementation, TDD before production code, root cause before fixes, fresh verification before completion, and review gates after each task. That should become a core part of the Playwright-focused framework.

[1]: https://github.com/obra/superpowers/tree/main/skills "superpowers/skills at main · obra/superpowers · GitHub"
[2]: https://raw.githubusercontent.com/obra/superpowers/main/skills/using-superpowers/SKILL.md "raw.githubusercontent.com"
[3]: https://raw.githubusercontent.com/obra/superpowers/main/skills/brainstorming/SKILL.md "raw.githubusercontent.com"
[4]: https://raw.githubusercontent.com/obra/superpowers/main/skills/writing-plans/SKILL.md "raw.githubusercontent.com"
[5]: https://raw.githubusercontent.com/obra/superpowers/main/skills/using-git-worktrees/SKILL.md "raw.githubusercontent.com"
[6]: https://raw.githubusercontent.com/obra/superpowers/main/skills/subagent-driven-development/SKILL.md "raw.githubusercontent.com"
[7]: https://raw.githubusercontent.com/obra/superpowers/main/skills/executing-plans/SKILL.md "raw.githubusercontent.com"
[8]: https://raw.githubusercontent.com/obra/superpowers/main/skills/test-driven-development/SKILL.md "raw.githubusercontent.com"
[9]: https://raw.githubusercontent.com/obra/superpowers/main/skills/systematic-debugging/SKILL.md "raw.githubusercontent.com"
[10]: https://raw.githubusercontent.com/obra/superpowers/main/skills/dispatching-parallel-agents/SKILL.md "raw.githubusercontent.com"
[11]: https://raw.githubusercontent.com/obra/superpowers/main/skills/requesting-code-review/SKILL.md "raw.githubusercontent.com"
[12]: https://raw.githubusercontent.com/obra/superpowers/main/skills/receiving-code-review/SKILL.md "raw.githubusercontent.com"
[13]: https://raw.githubusercontent.com/obra/superpowers/main/skills/verification-before-completion/SKILL.md "raw.githubusercontent.com"
[14]: https://raw.githubusercontent.com/obra/superpowers/main/skills/finishing-a-development-branch/SKILL.md "\" --body \"$(cat <<'EOF'
\## Summary
<2-3 bullets of what changed>

\## Test Plan
\- [ ] <verification steps>
EOF
)\"
\```

\**Do NOT clean up worktree** — user needs it alive to iterate on PR feedback.

\#### Option 3: Keep As-Is

Report: \"Keeping branch <name>. Worktree preserved at <path>.\"

\**Don't cleanup worktree.**

\#### Option 4: Discard

\**Confirm first:**
\```
This will permanently delete:
\- Branch <name>
\- All commits: <commit-list>
\- Worktree at <path>

Type 'discard' to confirm.
\```

Wait for exact confirmation.

If confirmed:
\```bash
MAIN_ROOT=$(git -C \"$(git rev-parse --git-common-dir)/..\" rev-parse --show-toplevel)
cd \"$MAIN_ROOT\"
\```

Then: Cleanup worktree (Step 6), then force-delete branch:
\```bash
git branch -D <feature-branch>
\```

\### Step 6: Cleanup Workspace

\**Only runs for Options 1 and 4.** Options 2 and 3 always preserve the worktree.

\```bash
GIT_DIR=$(cd \"$(git rev-parse --git-dir)\" 2>/dev/null && pwd -P)
GIT_COMMON=$(cd \"$(git rev-parse --git-common-dir)\" 2>/dev/null && pwd -P)
WORKTREE_PATH=$(git rev-parse --show-toplevel)
\```

\**If `GIT_DIR == GIT_COMMON`:** Normal repo, no worktree to clean up. Done.

\**If worktree path is under `.worktrees/`, `worktrees/`, or `~/.config/superpowers/worktrees/`:** Superpowers created this worktree — we own cleanup.

\```bash
MAIN_ROOT=$(git -C \"$(git rev-parse --git-common-dir)/..\" rev-parse --show-toplevel)
cd \"$MAIN_ROOT\"
git worktree remove \"$WORKTREE_PATH\"
git worktree prune  # Self-healing: clean up any stale registrations
\```

\**Otherwise:** The host environment (harness) owns this workspace. Do NOT remove it. If your platform provides a workspace-exit tool, use it. Otherwise, leave the workspace in place.

\## Quick Reference

\| Option | Merge | Push | Keep Worktree | Cleanup Branch |
\|--------|-------|------|---------------|----------------|
\| 1. Merge locally | yes | - | - | yes |
\| 2. Create PR | - | yes | yes | - |
\| 3. Keep as-is | - | - | yes | - |
\| 4. Discard | - | - | - | yes (force) |

\## Common Mistakes

\**Skipping test verification**
\- **Problem:** Merge broken code, create failing PR
\- **Fix:** Always verify tests before offering options

\**Open-ended questions**
\- **Problem:** \"What should I do next?\" is ambiguous
\- **Fix:** Present exactly 4 structured options (or 3 for detached HEAD)

\**Cleaning up worktree for Option 2**
\- **Problem:** Remove worktree user needs for PR iteration
\- **Fix:** Only cleanup for Options 1 and 4

\**Deleting branch before removing worktree**
\- **Problem:** `git branch -d` fails because worktree still references the branch
\- **Fix:** Merge first, remove worktree, then delete branch

\**Running git worktree remove from inside the worktree**
\- **Problem:** Command fails silently when CWD is inside the worktree being removed
\- **Fix:** Always `cd` to main repo root before `git worktree remove`

\**Cleaning up harness-owned worktrees**
\- **Problem:** Removing a worktree the harness created causes phantom state
\- **Fix:** Only clean up worktrees under `.worktrees/`, `worktrees/`, or `~/.config/superpowers/worktrees/`

\**No confirmation for discard**
\- **Problem:** Accidentally delete work
\- **Fix:** Require typed \"discard\" confirmation

\## Red Flags

\**Never:**
\- Proceed with failing tests
\- Merge without verifying tests on result
\- Delete work without confirmation
\- Force-push without explicit request
\- Remove a worktree before confirming merge success
\- Clean up worktrees you didn't create (provenance check)
\- Run `git worktree remove` from inside the worktree

\**Always:**
\- Verify tests before offering options
\- Detect environment before presenting menu
\- Present exactly 4 options (or 3 for detached HEAD)
\- Get typed confirmation for Option 4
\- Clean up worktree for Options 1 & 4 only
\- `cd` to main repo root before worktree removal
\- Run `git worktree prune` after removal
"
[15]: https://raw.githubusercontent.com/obra/superpowers/main/skills/writing-skills/SKILL.md "raw.githubusercontent.com"

"""

# User:
"""
Reconstruct entirely the cornerstone_development.md into cornerstone_playwright.md with all the details having the introduction of all that you stated merged with all that is needed from cornerstone_development.md for it, make sure to focus on skills and if needed adapt their work for a complete playwright framework agentic work
"""

# LLM Answer:
"""
Reconstructed into a full Markdown artifact: [cornerstone_playwright.md](sandbox:/mnt/data/cornerstone_playwright.md)

It preserves the original `cornerstone_development.md` controller/subagent discipline—fresh context per task, exact packets, implementer → spec reviewer → quality reviewer, and evidence gates—then adapts it specifically for Playwright generation/healing. 

I merged in current Playwright-native concepts: official `planner`, `generator`, and `healer` agents; `playwright-cli` skill workflows; seed tests; `plan → generate → heal`; `--debug=cli`; spec reconciliation; and Playwright quality rules. ([Playwright][1])

I also folded in the relevant Matt Pocock and Obra skill scopes, especially `zoom-out`, `grill-with-docs`, `to-prd`, `to-issues`, `triage`, `tdd`, `diagnose`, `improve-codebase-architecture`, `subagent-driven-development`, `systematic-debugging`, and `verification-before-completion`. ([GitHub][2])

[1]: https://playwright.dev/docs/test-agents "Agents | Playwright"
[2]: https://raw.githubusercontent.com/mattpocock/skills/main/.claude-plugin/plugin.json "raw.githubusercontent.com"

"""

# User:
"""
List all the skills that this cornerstone_playwright.md will have to use, and check if they need to be adapted correctly or changed to work seemlessly, if that's the case indicate what needs to be changed.
"""

# LLM Answer:
"""
I audited the current `cornerstone_playwright.md` artifact: [cornerstone_playwright.md](sandbox:/mnt/data/cornerstone_playwright.md)

## Bottom line

The skill set is mostly correct, but it needs **normalization** before it works seamlessly.

Main fixes:

1. **Separate “skills” from “agents/tools.”**
   `playwright-test-planner`, `playwright-test-generator`, and `playwright-test-healer` are Playwright agent definitions, not Matt/Obra-style skills. Playwright officially ships them as the three Test Agents: planner, generator, healer. ([Playwright][1])

2. **Rename `playwright-cli generate/heal/debug` references.**
   These are not separate skills or literal commands. They should be described as **playwright-cli workflows**, especially the official spec-driven workflow: `plan → generate → heal`. ([GitHub][2])

3. **Resolve overlapping skills.**
   Matt `tdd` and Obra `test-driven-development` overlap. Matt `diagnose` and Obra `systematic-debugging` overlap. Matt `write-a-skill` and Obra `writing-skills` overlap. They should be merged into Playwright-specific composite rules.

4. **Add two explicit local wrapper skills/roles:**
   `playwright-spec-review` and `playwright-quality-review`. Obra provides the review loop, but Cornerstone Playwright needs Playwright-specific reviewer checklists.

---

# 1. Playwright-native capabilities

| Capability                                  | Current use | Adaptation status             | Change needed                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------- | ----------: | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `playwright-test-planner`                   |    Required | Correct                       | Keep, but label as **agent**, not skill. It should always start from `tests/seed.spec.ts`, explore app flows, and save Markdown plans in `specs/`. Playwright planner source requires setup, exploration, user-flow analysis, scenarios, expected outcomes, assumptions, and saved Markdown output. ([GitHub][3])                  |
| `playwright-test-generator`                 |    Required | Correct but needs guardrails  | Keep as **agent**. Add rule: generate **one scenario per task**, through seed, with scenario id, spec header, step comments, explicit assertions, and post-generation review. Playwright generator source already expects one test file, scenario-matching naming, real-time execution, and comments from step text. ([GitHub][4]) |
| `playwright-test-healer`                    |    Required | Needs Cornerstone override    | Keep as **agent**, but override unsafe default behavior. The official healer may mark `test.fixme()` and says it is not interactive; Cornerstone should stop when app-vs-spec intent is unclear, ask human, and never silently weaken coverage. ([GitHub][5])                                                                      |
| `playwright-cli`                            |    Required | Correct but wording needs fix | Keep as one installed skill/tool. Do **not** call `playwright-cli generate` or `playwright-cli heal` as if those are commands. Use `playwright-cli` actions, `--debug=cli`, attach, snapshots, console, requests, traces, and emitted TypeScript. ([Playwright][6])                                                                |
| `playwright-cli` installed skill references |    Required | Correct                       | Keep. The installed skill covers test debugging, request mocking, arbitrary Playwright code, sessions, storage state, test generation, tracing, video, and element attributes. ([Playwright][7])                                                                                                                                   |
| Playwright MCP                              |    Optional | Correct                       | Keep as optional. It is not a skill; it is a persistent browser-automation interface. Use when long-running page-state reasoning is better than token-efficient CLI commands. Playwright’s CLI docs distinguish CLI as better for coding agents and MCP as better for persistent state/iterative page reasoning. ([Playwright][6]) |
| Playwright Test CLI                         |    Required | Correct                       | Keep as command layer: `npx playwright test`, `--debug=cli`, `--trace`, `--last-failed`, project selectors, CI commands.                                                                                                                                                                                                           |

---

# 2. Matt Pocock skills

Matt’s plugin currently exposes 15 active skills: `diagnose`, `grill-with-docs`, `triage`, `improve-codebase-architecture`, `setup-matt-pocock-skills`, `tdd`, `to-issues`, `to-prd`, `zoom-out`, `prototype`, `caveman`, `grill-me`, `handoff`, `teach`, and `write-a-skill`. ([GitHub][8])

| Skill                           |  Use in Cornerstone Playwright | Adaptation status              | Change needed                                                                                                                                                                                                               |
| ------------------------------- | -----------------------------: | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `setup-matt-pocock-skills`      |                       Required | Needs Playwright wrapper       | Adapt to create/check `docs/agents/playwright-testing.md`, seed/spec conventions, test commands, triage labels, auth/storage policy, trace policy.                                                                          |
| `caveman`                       | Optional/default communication | Correct                        | No change. Use for compact failure reports and evidence summaries.                                                                                                                                                          |
| `zoom-out`                      |                       Required | Correct                        | Adapt prompt to map `playwright.config`, projects, fixtures, global setup, auth, storage state, test data, helpers, page objects, CI, reports, traces.                                                                      |
| `grill-with-docs`               |                       Required | Correct but should be stricter | Add Playwright-specific questions: intended behavior vs observed behavior, auth role, browser/project scope, data setup, network mocking, visual/a11y needs, what must never be auto-healed.                                |
| `to-prd`                        |                    Conditional | Correct                        | Adapt output to **Playwright coverage PRD**, not product PRD only.                                                                                                                                                          |
| `to-issues`                     |                    Conditional | Correct                        | Adapt issue slicing to **vertical scenario slices**, not “fixture-only / selector-only” slices unless infrastructure is truly blocking.                                                                                     |
| `triage`                        |            Required for issues | Already adapted                | Keep extended categories: `flaky-test`, `coverage-gap`, `maintenance`, `infra`, plus normal `bug/enhancement`.                                                                                                              |
| `tdd`                           |       Required but needs merge | Needs consolidation            | Merge with Obra `test-driven-development`. Rule: strict TDD for app/test-framework/helper changes; for generated E2E tests, require live verification and, when practical, prove failure against absent/incorrect behavior. |
| `diagnose`                      |          Required for failures | Needs merge                    | Merge with Obra `systematic-debugging` into `playwright-diagnose/heal`: reproduce, trace, hypothesis, one fix, rerun, spec reconciliation.                                                                                  |
| `improve-codebase-architecture` |                    Conditional | Correct                        | Adapt to test architecture: fixture depth, auth setup, data builders, page object boundaries, selector contracts, CI reliability.                                                                                           |
| `prototype`                     |                    Conditional | Correct                        | Adapt to throwaway auth/session/data/fixture/page-object prototypes. Require deletion or absorption after decision.                                                                                                         |
| `handoff`                       |         Required for long work | Correct                        | Add Playwright-specific redaction: storage state, cookies, tokens, trace screenshots, videos, private URLs.                                                                                                                 |
| `write-a-skill`                 |                    Conditional | Needs merge                    | Merge with Obra `writing-skills`. Use for project-specific Playwright skills only after repeated workflows appear.                                                                                                          |
| `teach`                         |            Currently underused | Needs decision                 | Either add an explicit **Teaching Workflow** section using `teach`, or remove “Teaching Workflow” from the selector. Right now the document mentions teaching but does not wire the skill clearly.                          |
| `grill-me`                      |                     Not needed | Remove or mark fallback        | Since `grill-with-docs` is better for repo-aware Playwright work, mark `grill-me` as a non-repo fallback only.                                                                                                              |

---

# 3. Obra Superpowers skills

The Obra skills tree currently includes `brainstorming`, `dispatching-parallel-agents`, `executing-plans`, `finishing-a-development-branch`, `receiving-code-review`, `requesting-code-review`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `writing-plans`, and `writing-skills`. ([GitHub][9])

| Skill                            | Use in Cornerstone Playwright | Adaptation status                           | Change needed                                                                                                                                                                                                                                                             |
| -------------------------------- | ----------------------------: | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `using-superpowers`              |           Required meta-skill | Correct                                     | Adapt wording to “check Playwright, Matt, and Obra skills/capabilities before acting.”                                                                                                                                                                                    |
| `brainstorming`                  |                   Conditional | Correct                                     | Use before broad coverage design, not for simple single-test healing.                                                                                                                                                                                                     |
| `writing-plans`                  |       Required for large work | Correct                                     | Adapt to Playwright plan packets: files, seed, commands, expected assertions, test data, auth state, browser/project scope.                                                                                                                                               |
| `using-git-worktrees`            |      Required for branch work | Correct                                     | Add Playwright-specific cleanup: avoid shared `test-results`, `.playwright-cli`, storage state collisions, and persistent profile leaks.                                                                                                                                  |
| `subagent-driven-development`    |                 Core required | Correct but needs Playwright specialization | Use fresh generator/healer per scenario or failure cluster; spec review first, quality review second. This directly matches Obra’s “fresh subagent per task + spec then quality review” rule. ([GitHub][10])                                                              |
| `executing-plans`                |                      Fallback | Correct                                     | Use when subagents are unavailable. Must still preserve spec/quality review manually.                                                                                                                                                                                     |
| `test-driven-development`        |      Required but overlapping | Needs merge                                 | Merge with Matt `tdd`; define one Playwright TDD policy. Obra’s strict rule is “no production code without a failing test first,” but generated E2E tests need a practical exception/interpretation. ([GitHub][11])                                                       |
| `systematic-debugging`           |  Required for failures/flakes | Correct and important                       | Make this the backbone of healing: no locator/assertion patch before root cause. Obra explicitly says no fixes without root-cause investigation first. ([GitHub][12])                                                                                                     |
| `dispatching-parallel-agents`    |                   Conditional | Needs stronger Playwright guardrails        | Allow only when scenarios have isolated worktrees/sessions/test data and no shared files. For healing, default to serial. The `playwright-cli` spec-driven reference says failing tests should be processed one at a time and warns against parallel fixes. ([GitHub][2]) |
| `requesting-code-review`         |                      Required | Needs Playwright split                      | Split into two concrete local review roles: `playwright-spec-review` and `playwright-quality-review`.                                                                                                                                                                     |
| `receiving-code-review`          |                      Required | Correct                                     | Keep: review comments are claims to verify, not commands to blindly follow.                                                                                                                                                                                               |
| `verification-before-completion` |                      Required | Correct                                     | Add exact command-output requirement: do not claim “healed” or “passing” without fresh test run evidence.                                                                                                                                                                 |
| `finishing-a-development-branch` |      Required for branch work | Correct                                     | Adapt final options: PR, keep branch, merge, discard; include reports/traces/videos cleanup.                                                                                                                                                                              |
| `writing-skills`                 |                   Conditional | Needs merge                                 | Merge with Matt `write-a-skill`; require pressure scenario first, then reusable Playwright skill.                                                                                                                                                                         |

---

# 4. Skills that should be added as local Cornerstone Playwright wrappers

These are not external upstream skills. They should be created inside the project or embedded in `cornerstone_playwright.md` as role/skill sections.

| Proposed local skill                  | Why needed                                                                                                                     |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `playwright-setup-map`                | Normalizes setup across Playwright config, projects, fixtures, auth, seed, specs, CI, reports.                                 |
| `playwright-plan-from-prd`            | Bridges Matt `to-prd` / Playwright planner / `playwright-cli` spec-driven planning.                                            |
| `playwright-generate-scenario`        | Wraps Playwright generator with Cornerstone rules: one scenario, exact packet, seed, fixture import, assertions, run evidence. |
| `playwright-heal-failure`             | Wraps Playwright healer with Obra systematic debugging and Cornerstone app-vs-spec stop rule.                                  |
| `playwright-spec-review`              | Ensures generated/healed test still matches the human-readable spec. Prevents “green but wrong.”                               |
| `playwright-quality-review`           | Checks locator quality, assertions, isolation, fixture use, no sleeps, no `networkidle`, no overbroad selectors.               |
| `playwright-artifact-handoff`         | Captures specs, failing tests, traces, screenshots/videos, commands, unresolved app-vs-spec questions.                         |
| `playwright-test-architecture-review` | Specializes architecture review for fixtures, data builders, auth state, page object seams, and CI flake resistance.           |

---

# 5. Concrete changes I would make in `cornerstone_playwright.md`

## Change 1 — Rename misleading `playwright-cli` entries

Replace:

```text
playwright-cli generate
playwright-cli heal/debug
playwright-cli spec-driven planning
```

With:

```text
playwright-cli spec-driven workflow: plan → generate → heal
playwright-cli debug/attach workflow: npx playwright test --debug=cli → playwright-cli attach
playwright-cli browser-control commands: snapshot, click, fill, console, requests, tracing
```

Reason: `playwright-cli` provides one installed skill and command set; generation/healing are workflows described in its reference, not separate CLI commands. ([GitHub][13])

## Change 2 — Add “Skill Type” labels

Use:

```text
Playwright agent:
- playwright-test-planner
- playwright-test-generator
- playwright-test-healer

Playwright CLI skill/tool:
- playwright-cli

Matt skill:
- zoom-out
- grill-with-docs
...

Obra skill:
- subagent-driven-development
- systematic-debugging
...
```

This avoids confusing agents, command tools, and workflow skills.

## Change 3 — Merge overlapping skill pairs

Use these composite rules:

```text
Playwright TDD = Matt tdd + Obra test-driven-development
Playwright diagnosis/healing = Matt diagnose + Obra systematic-debugging + Playwright healer
Playwright skill creation = Matt write-a-skill + Obra writing-skills
Playwright review = Obra requesting/receiving-code-review + local spec/quality reviewer roles
```

## Change 4 — Strengthen the healer override

Add this rule near the healer section:

```text
Playwright healer may repair tests, but Cornerstone decides whether the repair is legitimate.

Never silently:
- weaken an assertion
- delete a step
- skip a test
- mark fixme
- update expected behavior
- update a spec when app-vs-spec intent is unclear

If app behavior and spec disagree, stop and report:
- scenario id
- spec expectation
- observed behavior
- command/snapshot/trace evidence
- recommended classification: intentional change or app regression
```

Reason: official healer is designed to proceed non-interactively and may mark `test.fixme()` when confident; Cornerstone needs human-intent protection. ([GitHub][5])

## Change 5 — Add `teach` or remove Teaching Workflow

Current issue: the document references teaching/learning as a workflow but does not map Matt’s `teach` skill.

Either add:

```text
Teaching Workflow -> teach
Use for explaining Playwright concepts, reviewing generated tests with a human, or training QA/devs on this framework.
```

Or remove Teaching Workflow from the selector.

## Change 6 — Mark `grill-me` as non-core

Add:

```text
grill-me is optional fallback when there are no repo docs, no codebase access, and no Playwright app context. Prefer grill-with-docs for real project work.
```

---

# 6. Final canonical skill inventory

## Required core

```text
playwright-test-planner
playwright-test-generator
playwright-test-healer
playwright-cli
setup-matt-pocock-skills
zoom-out
grill-with-docs
to-prd
to-issues
triage
tdd
diagnose
improve-codebase-architecture
handoff
using-superpowers
writing-plans
using-git-worktrees
subagent-driven-development
test-driven-development
systematic-debugging
requesting-code-review
receiving-code-review
verification-before-completion
finishing-a-development-branch
```

## Conditional / situational

```text
Playwright MCP
caveman
prototype
brainstorming
executing-plans
dispatching-parallel-agents
write-a-skill
writing-skills
teach
grill-me
```

## Should be created/adapted locally

```text
playwright-setup-map
playwright-plan-from-prd
playwright-generate-scenario
playwright-heal-failure
playwright-spec-review
playwright-quality-review
playwright-artifact-handoff
playwright-test-architecture-review
```

The current document is structurally strong. The main improvement is not adding more process; it is **disambiguating skill types, merging overlaps, and adding Playwright-specific wrappers so the controller knows exactly which behavior to invoke at each step.**

[1]: https://playwright.dev/docs/test-agents "Agents | Playwright"
[2]: https://raw.githubusercontent.com/microsoft/playwright-cli/main/skills/playwright-cli/references/spec-driven-testing.md "raw.githubusercontent.com"
[3]: https://raw.githubusercontent.com/microsoft/playwright/main/packages/playwright/src/agents/playwright-test-planner.agent.md "raw.githubusercontent.com"
[4]: https://raw.githubusercontent.com/microsoft/playwright/main/packages/playwright/src/agents/playwright-test-generator.agent.md "raw.githubusercontent.com"
[5]: https://raw.githubusercontent.com/microsoft/playwright/main/packages/playwright/src/agents/playwright-test-healer.agent.md "raw.githubusercontent.com"
[6]: https://playwright.dev/docs/getting-started-cli "Coding agents | Playwright"
[7]: https://playwright.dev/agent-cli/skills "Skills | Playwright"
[8]: https://raw.githubusercontent.com/mattpocock/skills/main/.claude-plugin/plugin.json "raw.githubusercontent.com"
[9]: https://github.com/obra/superpowers/tree/main/skills "superpowers/skills at main · obra/superpowers · GitHub"
[10]: https://raw.githubusercontent.com/obra/superpowers/main/skills/subagent-driven-development/SKILL.md "raw.githubusercontent.com"
[11]: https://raw.githubusercontent.com/obra/superpowers/main/skills/test-driven-development/SKILL.md "raw.githubusercontent.com"
[12]: https://raw.githubusercontent.com/obra/superpowers/main/skills/systematic-debugging/SKILL.md "raw.githubusercontent.com"
[13]: https://raw.githubusercontent.com/microsoft/playwright-cli/main/skills/playwright-cli/SKILL.md "raw.githubusercontent.com"

"""

# User:
"""
Since this will be a tool currently focused on Copilot CLI and I want to not use skills and so on as a plugin or bundle from github, I would like to create a plan to migrate all and make a fully Copilot CLI multi-agentic skill ecosystem. Look into the Copilot CLI docs to create it, e.g.:
- https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills
- https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/create-custom-agents-for-cli
- https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-hooks
- https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference

Also with this skills already present:
```
Playwight Annotation Skills — Handoff

This repo uses three project-level Copilot CLI skills (in .github/skills/) to add and maintain structured metadata on Playwright tests, plus analyze coverage across the suite.

l. annotate-pw-tests — add annotations

Adds a structured annotation array to each test(title, { annotation: [...] }, async fn) call.

Format:

test( 'title', {
  annotation: [
  { type: 'type', description: 'UI' }, // UI | API | E2E
  { type: 'category', description: 'Regression | Smoke' },
  { type: 'pages',  description: 'Accounts Summary' },
  { type: 'components', description: 'All Accounts Button | Open Account Button' },
  { type: 'info',   description: 'Brief description of what  the test does' },
  { type: 'coverage', description: 'Key elements/endpoints/behaviours exercised' },
},
  ],
}, async ({ ... }) => {

- Array values use | as separator.
- Inference is from the test body code only — it ignores the title string, comments, and other tests in the file.
- Field sources: type from file path (tests/ui/→UI, tests/api/→API, both→E2E); category from existing { tag: [ ... ] } tags (stripped of @) plus assertion count (few→Smoke, many→Regression); pages from *Page fixture params and goto() URLs; components from page-object locator fields and getBy* locators; info one concise sentence; coverage the key behaviours exercised.

Use when: adding metadata to specs that have none.

2. update-pw-annotations — maintain existing annotations

Same format and inference rules, but patches existing blocks instead of replacing blindly. Modes:

- Full re-infer ("update/refresh annotations") — re-infer all 6 fields, replace block. (default)
- Patch missing ("add missing fields", "fill gaps") — keep existing, append only absent fields.
- Field-targeted ("update pages", "fix coverage for X") — re-infer only named fields.
- Stale check ("check/validate annotations") — report mismatches without writing.

Use when: test code changed and annotations need to stay in sync.

3. analyse-pw-coverage — analyze the annotated suite

Builds an annotated test corpus via pw-test-index (npx tsx ~/.copilot/scripts/pw-test-index/index.ts), then reports insights in four modes (default = all four):

- similar — duplicate/overlapping tests scored by weighted coverage overlap.
- width — per-test narrow/medium/wide scope classification.
- distribution — counts by type, category, and page.
- unannotated — files with raw test() blocks missing an annotation object.

Use when: auditing overlap, gaps, category spread, or test scope. See
docs/reports/how-to-build-test-analysis.md for the full walkthrough.

Typical workflow

annotate-pw-tests (new specs) → update-pw-annotations (keep in sync as code evolves) → analyse-pw-coverage (audit coverage, find gaps/duplicates).
```
"""

# LLM Answer:
"""
Source-backed plan below. GitHub’s current Copilot CLI docs support repo-local skills in `.github/skills`, each with its own lowercase hyphenated directory and required `SKILL.md` with YAML frontmatter; skills may include scripts/resources, but `allowed-tools: shell/bash` should be used carefully because it removes command confirmation. ([GitHub Docs][1]) Custom agents live as `.agent.md` files under `.github/agents`, run as subagents with their own context window, can be invoked explicitly, and may restrict tool access through `tools`. ([GitHub Docs][2]) Hooks live under `.github/hooks/` and can run commands at `sessionStart`, `sessionEnd`, `userPromptSubmitted`, `preToolUse`, `postToolUse`, and `errorOccurred`. ([GitHub Docs][3]) Copilot CLI also includes built-in MCP servers including `github-mcp-server` and `playwright`, which matters for browser automation and GitHub issue/PR/Actions integration. ([GitHub Docs][4])

# Migration Plan: Cornerstone Playwright → Copilot CLI Multi-Agent Skill Ecosystem

## 0. Migration goal

Convert `cornerstone_playwright.md` from one large instruction document into a fully repo-local Copilot CLI ecosystem.

Target runtime:

```text
GitHub Copilot CLI
├── .github/agents/      # role-specific subagents
├── .github/skills/      # reusable workflow skills
├── .github/hooks/       # automatic guardrails
├── .github/copilot-instructions.md or AGENTS.md
├── scripts/copilot/     # deterministic helper scripts
├── docs/agents/         # long references and policies
├── specs/               # Playwright test plans/specs
└── docs/reports/        # analysis and handoff reports
```

Constraints:

```text
- No external skill plugins.
- No GitHub skill bundle dependency.
- All skills are project-local.
- All agents are project-local.
- All scripts are reviewed and stored in repo.
- Existing Playwright annotation skills remain first-class.
- Cornerstone behavior becomes explicit Copilot CLI agents + skills + hooks.
```

Core migration idea:

```text
cornerstone_playwright.md
→ split into small SKILL.md files
→ split role prompts into .agent.md files
→ enforce process with hooks
→ use scripts for deterministic AST/index/report work
→ preserve one controller workflow
```

---

## 1. Recommended repo layout

```text
.github/
  copilot-instructions.md

  agents/
    playwright-controller.agent.md
    playwright-explorer.agent.md
    playwright-planner.agent.md
    playwright-generator.agent.md
    playwright-healer.agent.md
    playwright-spec-reviewer.agent.md
    playwright-quality-reviewer.agent.md
    playwright-annotation-agent.agent.md
    playwright-coverage-analyst.agent.md
    playwright-architecture-reviewer.agent.md
    playwright-handoff-writer.agent.md
    playwright-task-runner.agent.md

  skills/
    cornerstone-startup/
      SKILL.md

    playwright-setup-map/
      SKILL.md

    playwright-plan-from-prd/
      SKILL.md
      references/plan-template.md

    playwright-generate-scenario/
      SKILL.md
      references/generated-test-rules.md

    playwright-heal-failure/
      SKILL.md
      references/healing-stop-rules.md

    playwright-spec-review/
      SKILL.md
      references/spec-review-checklist.md

    playwright-quality-review/
      SKILL.md
      references/quality-review-checklist.md

    playwright-tdd/
      SKILL.md

    playwright-systematic-debugging/
      SKILL.md

    playwright-test-architecture-review/
      SKILL.md

    playwright-worktree-isolation/
      SKILL.md

    playwright-verification-before-completion/
      SKILL.md

    playwright-branch-finish/
      SKILL.md

    playwright-handoff/
      SKILL.md
      references/handoff-template.md

    annotate-pw-tests/
      SKILL.md
      references/annotation-schema.md

    update-pw-annotations/
      SKILL.md
      references/annotation-inference-rules.md

    analyse-pw-coverage/
      SKILL.md
      references/coverage-analysis-modes.md

    playwright-annotation-quality-review/
      SKILL.md

    playwright-skill-authoring/
      SKILL.md

.github/hooks/
  cornerstone-playwright-guardrails.json

scripts/
  copilot/
    pw-test-index/
      index.ts
    annotation/
      annotate-pw-tests.ts
      update-pw-annotations.ts
      validate-pw-annotations.ts
    coverage/
      analyse-pw-coverage.ts
    guards/
      prevent-unsafe-test-healing.ts
      require-playwright-evidence.ts
      detect-unannotated-tests.ts
      detect-fixme-only-healing.ts
      detect-networkidle-sleeps.ts
    reports/
      write-handoff.ts
      write-evidence-report.ts

docs/
  agents/
    cornerstone-playwright.md
    copilot-cli-playwright-ecosystem.md
    annotation-policy.md
    healing-policy.md
    review-policy.md
    coverage-analysis-policy.md
    commands.md
  reports/
    how-to-build-test-analysis.md

specs/
  README.md
```

---

## 2. Instruction split strategy

Do not keep `cornerstone_playwright.md` as the only operating document.

Use it as the reference source, then split it like this:

```text
Global rules
→ .github/copilot-instructions.md

Reusable procedures
→ .github/skills/*/SKILL.md

Agent role prompts
→ .github/agents/*.agent.md

Long checklists/templates
→ .github/skills/*/references/*.md or docs/agents/*.md

Deterministic operations
→ scripts/copilot/*
```

`cornerstone_playwright.md` should remain as a human-readable standard in `docs/agents/cornerstone-playwright.md`, but Copilot CLI should operate from small, triggerable skills and agents.

---

## 3. Global Copilot instructions

Create:

```text
.github/copilot-instructions.md
```

Purpose:

```text
Always steer Copilot CLI toward the Cornerstone Playwright process.
```

Content outline:

```md
# Repository Copilot Instructions

This repository uses a local Copilot CLI multi-agent Playwright ecosystem.

Default rules:
- Use project-local skills in `.github/skills/`.
- Use project-local agents in `.github/agents/`.
- Do not depend on external skill bundles.
- Do not generate Playwright tests without a plan/spec unless the task is trivial.
- Do not heal failing Playwright tests by weakening assertions, deleting steps, adding sleeps, using `networkidle`, or marking tests `fixme` without explicit human approval.
- Prefer user-visible Playwright locators and web-first assertions.
- Preserve structured Playwright annotations.
- Every completed test-generation/healing task must include evidence:
  - files changed
  - command run
  - result
  - spec review
  - quality review
  - annotation status
  - risks/follow-ups
```

---

## 4. Custom agents to create

### 4.1 `playwright-controller.agent.md`

Role:

```text
Main coordinator. Does not implement large changes directly.
```

Responsibilities:

```text
- classify request
- select skills
- dispatch subagents
- prepare exact packets
- enforce review order
- stop on app-vs-spec ambiguity
- require evidence before completion
```

Tools:

```yaml
tools: ["*"]
```

Use when:

```text
Any multi-step Playwright generation, healing, annotation, coverage, or architecture task.
```

---

### 4.2 `playwright-explorer.agent.md`

Maps repo and app test surface.

Responsibilities:

```text
- inspect playwright.config
- map projects/browsers
- map fixtures/global setup/storage state
- map page objects/helpers
- map test directories
- identify annotation coverage
- identify seed tests
- identify commands
- no edits
```

Use skills:

```text
playwright-setup-map
cornerstone-startup
```

Output:

```md
## Test Framework Map
## Fixtures/Auth/State
## Existing Annotation State
## Commands
## Risks
## Unknowns
```

---

### 4.3 `playwright-planner.agent.md`

Creates human-readable test plans.

Responsibilities:

```text
- read PRD/user goal
- inspect relevant existing tests
- use browser only if needed
- produce `specs/*.plan.md`
- define scenarios, setup, expected outcomes, assumptions
```

Use skills:

```text
playwright-plan-from-prd
playwright-setup-map
```

---

### 4.4 `playwright-generator.agent.md`

Generates tests from one scenario.

Responsibilities:

```text
- implement exactly one scenario/task packet
- use seed test/context
- write one test file when feasible
- add structured annotation
- run focused test
- report evidence
```

Use skills:

```text
playwright-generate-scenario
annotate-pw-tests
playwright-verification-before-completion
```

Stop conditions:

```text
- unclear intended behavior
- missing auth/data setup
- app unreachable
- scenario contradicts existing spec
```

---

### 4.5 `playwright-healer.agent.md`

Heals one failing test or one failure cluster.

Responsibilities:

```text
- reproduce first
- inspect trace/snapshot/console/network
- classify root cause
- fix one variable at a time
- preserve or update annotations
- run focused test
- stop on app-vs-spec ambiguity
```

Use skills:

```text
playwright-heal-failure
playwright-systematic-debugging
update-pw-annotations
playwright-verification-before-completion
```

Forbidden by default:

```text
- weaken assertion
- delete assertion
- remove step
- add arbitrary timeout/sleep
- use networkidle
- mark fixme/skip
- change expected behavior without spec decision
```

---

### 4.6 `playwright-spec-reviewer.agent.md`

Checks “built the right thing.”

Responsibilities:

```text
- compare generated/healed test against plan/spec
- detect missing steps
- detect extra behavior
- detect weakened assertions
- detect changed user intent
- verify annotations match test body
```

Use skills:

```text
playwright-spec-review
playwright-annotation-quality-review
```

Output:

```md
✅ Spec compliant
```

or:

```md
❌ Spec issues
- Missing:
- Extra:
- Wrong:
- Annotation mismatch:
```

---

### 4.7 `playwright-quality-reviewer.agent.md`

Checks “built well.”

Responsibilities:

```text
- locator quality
- assertions
- fixture boundaries
- test isolation
- no sleeps/networkidle
- no brittle CSS/XPath unless justified
- no broad unrelated refactor
- no secret/session leaks
```

Use skills:

```text
playwright-quality-review
playwright-test-architecture-review
```

---

### 4.8 `playwright-annotation-agent.agent.md`

Owns structured metadata.

Responsibilities:

```text
- add annotations to new tests
- update existing annotations
- validate stale annotations
- preserve schema
- use code-body inference only
```

Use skills:

```text
annotate-pw-tests
update-pw-annotations
playwright-annotation-quality-review
```

---

### 4.9 `playwright-coverage-analyst.agent.md`

Owns suite analysis.

Responsibilities:

```text
- build annotated corpus
- run duplicate/overlap analysis
- classify narrow/medium/wide tests
- report distribution by type/category/page
- find unannotated raw tests
- propose gaps/duplicates
```

Use skills:

```text
analyse-pw-coverage
```

---

### 4.10 `playwright-architecture-reviewer.agent.md`

Reviews framework architecture.

Responsibilities:

```text
- fixture depth
- page object seams
- auth/session setup
- data builders
- annotation quality
- CI reliability
- test speed/flake sources
```

Use skills:

```text
playwright-test-architecture-review
```

---

### 4.11 `playwright-handoff-writer.agent.md`

Writes handoff reports.

Responsibilities:

```text
- summarize specs, tests, failures, commands
- list unresolved app-vs-spec decisions
- list annotation/coverage status
- redact tokens/cookies/storage state
```

Use skills:

```text
playwright-handoff
```

---

### 4.12 `playwright-task-runner.agent.md`

Runs commands and reports output.

Responsibilities:

```text
- run exact command
- summarize success briefly
- include full failure output
- no code edits
```

Use skills:

```text
playwright-verification-before-completion
```

---

## 5. Skills to migrate from Cornerstone/Matt/Obra

### 5.1 `cornerstone-startup`

Migrates:

```text
controller startup
using-superpowers
setup-matt-pocock-skills
```

Trigger:

```text
Use at the start of any Playwright framework session or before broad test work.
```

Responsibilities:

```text
- read repo instructions
- inspect Playwright commands
- inspect git branch
- inspect uncommitted changes
- identify test directories
- identify current skills/agents/hooks
- decide workflow
```

---

### 5.2 `playwright-setup-map`

Migrates:

```text
zoom-out
repo orientation
Playwright-specific mapping
```

Trigger:

```text
Use when asked to work on unknown Playwright tests, fixtures, auth, page objects, CI, or coverage.
```

Output:

```md
## Playwright Config
## Projects/Browsers
## Fixtures/Auth
## Test Data
## Page Objects/Helpers
## Annotation State
## CI/Reports
## Commands
## Risks
```

---

### 5.3 `playwright-plan-from-prd`

Migrates:

```text
to-prd
to-issues
brainstorming
writing-plans
Playwright planner behavior
```

Trigger:

```text
Use when converting feature/coverage goals into Playwright test plans.
```

Responsibilities:

```text
- produce `specs/*.plan.md`
- define scenario IDs
- define setup/auth/data needs
- define expected outcomes
- define annotation expectations
- define out-of-scope
```

---

### 5.4 `playwright-generate-scenario`

Migrates:

```text
Playwright generator
implementer subagent
TDD
vertical issue execution
```

Trigger:

```text
Use when generating a Playwright test from an approved scenario.
```

Rules:

```text
- one scenario per task
- exact packet in
- no unrelated coverage
- use existing fixtures
- add annotations immediately
- run focused test
- report evidence
```

---

### 5.5 `playwright-heal-failure`

Migrates:

```text
Playwright healer
diagnose
systematic-debugging
verification-before-completion
```

Trigger:

```text
Use when a Playwright test fails, flakes, or appears stale.
```

Rules:

```text
- reproduce first
- root cause before fix
- one hypothesis at a time
- do not weaken behavior
- update annotations if code meaning changed
- rerun exact failing test
```

---

### 5.6 `playwright-spec-review`

Migrates:

```text
spec reviewer subagent
requesting-code-review
receiving-code-review
```

Trigger:

```text
Use after any generated or healed test before quality review.
```

Checklist:

```text
- title/scenario matches spec
- steps cover requested behavior
- assertions prove expected outcomes
- no extra unrequested behavior
- annotation metadata matches test body
- spec was not silently rewritten
```

---

### 5.7 `playwright-quality-review`

Migrates:

```text
code quality reviewer
Playwright best practices
```

Trigger:

```text
Use after spec review passes.
```

Checklist:

```text
- stable locators
- user-facing assertions
- fixture reuse
- isolated state
- no sleeps
- no networkidle
- no brittle selectors unless justified
- no debug leftovers
- no token/storage leaks
```

---

### 5.8 `playwright-tdd`

Migrates:

```text
Matt tdd
Obra test-driven-development
```

Trigger:

```text
Use for test framework code, helpers, fixtures, data builders, annotation scripts, and app changes made to satisfy tests.
```

Policy:

```text
For production/helper changes:
- failing test first
- minimal fix
- refactor only green

For generated E2E tests:
- generate from spec
- prove through browser run
- when practical, confirm the test fails if intended behavior is absent
```

---

### 5.9 `playwright-systematic-debugging`

Migrates:

```text
diagnose
systematic-debugging
```

Trigger:

```text
Use for failing/flaky tests, CI-only failures, trace-only failures, or agent confusion.
```

Process:

```text
reproduce
→ capture exact failure
→ inspect trace/snapshot/console/network
→ rank hypotheses
→ test one hypothesis
→ fix
→ rerun
→ remove debug artifacts
→ write root cause
```

---

### 5.10 `playwright-test-architecture-review`

Migrates:

```text
improve-codebase-architecture
architecture reviewer
```

Trigger:

```text
Use after large generation/healing batches, repeated flakes, poor fixtures, duplicated tests, or annotation/coverage drift.
```

Output:

```md
## Candidate: Deepen fixture/page object/data builder
Problem:
Solution:
Benefits:
Risks:
Recommendation:
```

---

### 5.11 `playwright-verification-before-completion`

Migrates:

```text
verification-before-completion
evidence standard
```

Trigger:

```text
Use before any “done”, “healed”, “generated”, or “passing” claim.
```

Required evidence:

```text
- command
- output/result
- files changed
- tests affected
- annotations updated/validated
- spec review result
- quality review result
```

---

### 5.12 `playwright-worktree-isolation`

Migrates:

```text
using-git-worktrees
parallel-agent safety
```

Trigger:

```text
Use before parallel generation/healing or risky branch work.
```

Rules:

```text
- no parallel implementers on same branch
- isolated worktree per independent task
- no shared storage state
- no shared test data collisions
- final integration review required
```

---

### 5.13 `playwright-branch-finish`

Migrates:

```text
finishing-a-development-branch
```

Trigger:

```text
Use after implementation, review, and verification pass.
```

Options:

```text
- create PR
- keep branch
- merge locally
- discard branch/worktree only with confirmation
```

---

### 5.14 `playwright-handoff`

Migrates:

```text
handoff
```

Trigger:

```text
Use when session is long, batch is incomplete, failure remains unresolved, or a fresh agent needs context.
```

Must include:

```text
- current goal
- specs
- files changed
- commands/results
- failing traces/screenshots/videos
- app-vs-spec questions
- annotation/coverage state
- next recommended skill/agent
```

---

### 5.15 `playwright-skill-authoring`

Migrates:

```text
write-a-skill
writing-skills
```

Trigger:

```text
Use when a repeated Playwright workflow should become a new project skill.
```

Rules:

```text
- define pressure scenario first
- write minimal SKILL.md
- add references/scripts only when needed
- test the skill with a realistic prompt
```

---

## 6. Existing annotation skills: keep and integrate

You already have three project-level Copilot CLI skills.

They should remain under:

```text
.github/skills/annotate-pw-tests/
.github/skills/update-pw-annotations/
.github/skills/analyse-pw-coverage/
```

### 6.1 `annotate-pw-tests`

Purpose:

```text
Add structured metadata to Playwright tests that have none.
```

Keep rules:

```text
- add annotation array to test(title, { annotation: [...] }, async fn)
- infer only from test body code
- ignore title, comments, and other tests
- use | separator for array-like values
```

Fields:

```text
type
category
pages
components
info
coverage
```

Needed adaptation:

```text
Make this skill part of generation, not only cleanup.

Every generated scenario must pass:
playwright-generate-scenario
→ annotate-pw-tests
→ playwright-spec-review
→ playwright-quality-review
```

Add references:

```text
.github/skills/annotate-pw-tests/references/annotation-schema.md
.github/skills/annotate-pw-tests/references/inference-examples.md
```

Add deterministic script:

```text
scripts/copilot/annotation/annotate-pw-tests.ts
```

---

### 6.2 `update-pw-annotations`

Purpose:

```text
Maintain annotations after test code changes.
```

Keep modes:

```text
- full re-infer
- patch missing
- field-targeted
- stale check
```

Needed adaptation:

```text
Run automatically after healing, generation, or refactor of any Playwright test file.
```

Workflow integration:

```text
playwright-heal-failure
→ update-pw-annotations
→ stale check
→ spec review
→ quality review
```

Add deterministic script:

```text
scripts/copilot/annotation/update-pw-annotations.ts
scripts/copilot/annotation/validate-pw-annotations.ts
```

---

### 6.3 `analyse-pw-coverage`

Purpose:

```text
Analyze annotated test corpus.
```

Keep modes:

```text
similar
width
distribution
unannotated
```

Needed adaptation:

```text
Promote to required QA step after large test generation batches.
```

Workflow integration:

```text
batch generation/healing
→ analyse-pw-coverage
→ report duplicates/gaps/unannotated
→ create follow-up issues/specs
```

Keep current command pattern:

```text
npx tsx ~/.copilot/scripts/pw-test-index/index.ts
```

Recommended repo-local replacement:

```text
npx tsx scripts/copilot/pw-test-index/index.ts
```

Reason:

```text
Project-local tool should not depend on a user-home path.
```

---

## 7. New annotation-specific skill to add

### `playwright-annotation-quality-review`

Purpose:

```text
Review annotation correctness after generation, healing, or metadata updates.
```

Trigger:

```text
Use when annotations are added, updated, validated, or used for coverage analysis.
```

Checks:

```text
- annotation object exists
- all six required fields exist
- type matches path/body
- category matches tags/assertion density
- pages inferred from fixture params/goto
- components inferred from locators/page objects
- info is one concise sentence
- coverage names actual behaviours exercised
- no title/comment-only inference
- no hallucinated pages/components
```

---

## 8. Hook plan

Create:

```text
.github/hooks/cornerstone-playwright-guardrails.json
```

### 8.1 `sessionStart`

Purpose:

```text
Log session and remind Copilot of local ecosystem.
```

Runs:

```text
scripts/copilot/guards/session-start-summary.ts
```

Output:

```text
Local Playwright Copilot ecosystem active.
Use .github/skills and .github/agents.
```

---

### 8.2 `userPromptSubmitted`

Purpose:

```text
Classify Playwright prompts and suggest correct skill/agent.
```

Examples:

```text
"generate tests" → playwright-controller + playwright-plan-from-prd
"fix failing test" → playwright-healer + playwright-systematic-debugging
"annotations" → playwright-annotation-agent
"coverage gaps" → playwright-coverage-analyst
```

---

### 8.3 `preToolUse`

Purpose:

```text
Prevent risky edits before they happen.
```

Guards:

```text
- block or warn on test.fixme/test.skip insertion
- warn on page.waitForTimeout
- warn on waitUntil: 'networkidle'
- warn on deletion of assertions
- warn on edits to storage state/token files
- warn on broad snapshot update
- warn on direct secrets in traces/reports
```

Scripts:

```text
scripts/copilot/guards/prevent-unsafe-test-healing.ts
scripts/copilot/guards/detect-networkidle-sleeps.ts
scripts/copilot/guards/detect-fixme-only-healing.ts
```

---

### 8.4 `postToolUse`

Purpose:

```text
Validate after edits.
```

Checks:

```text
If a Playwright test file changed:
- annotation exists
- no forbidden waits
- no fixme-only healing
- run annotation stale check if possible
- remind to run focused Playwright test
```

Scripts:

```text
scripts/copilot/guards/detect-unannotated-tests.ts
scripts/copilot/annotation/validate-pw-annotations.ts
scripts/copilot/guards/require-playwright-evidence.ts
```

---

### 8.5 `errorOccurred`

Purpose:

```text
Capture failed agent/tool runs for debugging.
```

Output:

```text
docs/reports/copilot-errors/YYYY-MM-DD-*.md
```

---

## 9. Multi-agent workflows

### 9.1 Generate new Playwright tests

```text
User request
→ playwright-controller
→ cornerstone-startup
→ playwright-explorer
→ playwright-planner
→ human/spec approval if needed
→ playwright-generator, one scenario
→ annotate-pw-tests
→ run focused test
→ playwright-spec-reviewer
→ playwright-quality-reviewer
→ update-pw-annotations stale check
→ evidence report
```

No batch generation without scenario slicing.

---

### 9.2 Heal failing Playwright tests

```text
Failure report / CI failure / local failure
→ playwright-controller
→ playwright-healer
→ reproduce exact failure
→ inspect trace/snapshot/console/network
→ classify root cause
→ patch one issue
→ update-pw-annotations
→ run focused test
→ playwright-spec-reviewer
→ playwright-quality-reviewer
→ evidence report
```

Stop if:

```text
- app behavior changed but intent unclear
- fix requires weakening coverage
- failure suggests app regression
- auth/test data is unsafe or unavailable
```

---

### 9.3 Add annotations to existing suite

```text
User asks for annotation
→ playwright-annotation-agent
→ annotate-pw-tests for files missing metadata
→ update-pw-annotations stale check
→ playwright-annotation-quality-review
→ focused typecheck/lint if AST changed
→ evidence report
```

---

### 9.4 Refresh annotations after test edits

```text
Playwright test changed
→ update-pw-annotations
→ mode:
   - full re-infer
   - patch missing
   - field-targeted
   - stale check
→ annotation quality review
→ evidence report
```

---

### 9.5 Analyze coverage

```text
User asks for suite audit
→ playwright-coverage-analyst
→ build corpus with pw-test-index
→ analyse-pw-coverage
→ report:
   - similar
   - width
   - distribution
   - unannotated
→ propose follow-up specs/issues
```

---

### 9.6 Architecture review

```text
Repeated flakes / slow suite / duplicated helpers / bad annotations
→ playwright-architecture-reviewer
→ map fixtures/page objects/data builders/auth
→ analyze test seams
→ propose candidates only
→ no refactor until selected
```

---

## 10. Migration phases

## Phase 1 — Inventory and freeze

Deliverables:

```text
- list current skills
- list current scripts
- list Playwright commands
- list annotation schema variants
- list current specs/tests/report paths
```

Actions:

```text
- move current cornerstone_playwright.md to docs/agents/cornerstone-playwright.md
- preserve existing three annotation skills
- identify any user-home script dependencies
- identify unsafe allowed-tools usage
```

Exit criteria:

```text
- no missing current workflow
- no external skill dependency required
```

---

## Phase 2 — Create Copilot CLI skeleton

Deliverables:

```text
.github/copilot-instructions.md
.github/agents/*.agent.md
.github/skills/*/SKILL.md
.github/hooks/cornerstone-playwright-guardrails.json
scripts/copilot/*
docs/agents/*
```

Actions:

```text
- create minimal agent files first
- create minimal SKILL.md files second
- move long details into references
- keep descriptions trigger-focused
```

Exit criteria:

```text
- Copilot CLI can load agents
- Copilot CLI can load skills
- hooks JSON validates
- scripts are project-local
```

---

## Phase 3 — Migrate annotation ecosystem

Deliverables:

```text
annotate-pw-tests skill finalized
update-pw-annotations skill finalized
analyse-pw-coverage skill finalized
playwright-annotation-quality-review skill added
repo-local pw-test-index script
```

Actions:

```text
- copy current annotation handoff into skill references
- normalize annotation schema
- replace ~/.copilot script paths with scripts/copilot paths
- add validation script
- add hook checks for changed test files
```

Exit criteria:

```text
- new test gets annotations
- edited test refreshes annotations
- coverage analysis works from repo-local script
- unannotated tests are reported
```

---

## Phase 4 — Migrate generation/healing framework

Deliverables:

```text
playwright-plan-from-prd
playwright-generate-scenario
playwright-heal-failure
playwright-spec-review
playwright-quality-review
```

Actions:

```text
- split planner/generator/healer behavior out of cornerstone_playwright.md
- add scenario packet template
- add healing packet template
- add spec review checklist
- add quality review checklist
- wire annotation skills into generation/healing flows
```

Exit criteria:

```text
- one scenario can be planned, generated, annotated, run, reviewed
- one failing test can be reproduced, healed, annotations updated, reviewed
```

---

## Phase 5 — Add hooks and guardrails

Deliverables:

```text
sessionStart hook
userPromptSubmitted hook
preToolUse guard scripts
postToolUse validation scripts
errorOccurred report script
```

Actions:

```text
- start with warning-only hooks
- test on safe branches
- promote only stable guards to blocking behavior
```

Exit criteria:

```text
- unsafe healing attempts are detected
- changed tests trigger annotation reminders/checks
- completion without evidence is flagged
```

---

## Phase 6 — Add multi-agent review discipline

Deliverables:

```text
playwright-controller agent
playwright-spec-reviewer agent
playwright-quality-reviewer agent
playwright-task-runner agent
review handoff template
```

Actions:

```text
- require spec review before quality review
- require quality review before done
- use task runner for command evidence
- ensure agents receive exact packets
```

Exit criteria:

```text
- generated test cannot be marked done without reviews
- healed test cannot be marked done without focused run
- annotation changes cannot be marked done without validation
```

---

## Phase 7 — CI and report integration

Deliverables:

```text
docs/reports/playwright-coverage-*.md
docs/reports/playwright-handoff-*.md
docs/reports/playwright-evidence-*.md
optional GitHub Action for annotation validation
optional GitHub Action for coverage corpus generation
```

Actions:

```text
- add package scripts
- add report commands
- optionally add CI check for missing annotations
```

Suggested package scripts:

```json
{
  "scripts": {
    "pw:test": "playwright test",
    "pw:test:last": "playwright test --last-failed",
    "pw:index": "tsx scripts/copilot/pw-test-index/index.ts",
    "pw:annotations:validate": "tsx scripts/copilot/annotation/validate-pw-annotations.ts",
    "pw:coverage:analyse": "tsx scripts/copilot/coverage/analyse-pw-coverage.ts",
    "pw:guards": "tsx scripts/copilot/guards/detect-networkidle-sleeps.ts && tsx scripts/copilot/guards/detect-unannotated-tests.ts"
  }
}
```

Exit criteria:

```text
- coverage report can be regenerated
- annotation validation can run locally
- CI can fail on missing metadata if desired
```

---

## 11. Skill dependency graph

```text
cornerstone-startup
→ playwright-setup-map
→ playwright-plan-from-prd
→ playwright-generate-scenario
   → annotate-pw-tests
   → playwright-spec-review
   → playwright-quality-review
   → playwright-verification-before-completion

playwright-heal-failure
→ playwright-systematic-debugging
→ update-pw-annotations
→ playwright-spec-review
→ playwright-quality-review
→ playwright-verification-before-completion

analyse-pw-coverage
→ pw-test-index
→ coverage report
→ follow-up plan/issues

playwright-test-architecture-review
→ coverage report
→ flake/failure history
→ candidate improvements
```

---

## 12. Required changes to existing annotation skills

### `annotate-pw-tests`

Change:

```text
From: standalone metadata backfill skill.
To: mandatory post-generation skill.
```

Add:

```text
- scenario-aware mode
- generated-test mode
- validation after write
- examples for UI/API/E2E files
```

---

### `update-pw-annotations`

Change:

```text
From: manual maintenance skill.
To: mandatory post-edit/post-heal skill.
```

Add:

```text
- healing-aware mode
- stale check mode as default for reviews
- fail/warn when annotation contradicts body
```

---

### `analyse-pw-coverage`

Change:

```text
From: audit/report skill.
To: batch QA gate after generation/healing campaigns.
```

Add:

```text
- suggested follow-up issue output
- gap report output
- duplicate test merge recommendation
- trend-friendly report format
```

---

## 13. What not to migrate directly

Do not copy external skills verbatim from Matt Pocock or Obra.

Instead:

```text
extract behavior
→ rewrite into repo-local Playwright-specific SKILL.md
→ cite source in docs/agents/cornerstone-playwright.md if needed
→ keep runtime independent from external repos
```

Do not keep generic skills that are not useful for Playwright:

```text
teach
grill-me
generic prototype
generic handoff
generic architecture review
```

Replace them with Playwright-specific variants:

```text
playwright-handoff
playwright-plan-from-prd
playwright-test-architecture-review
playwright-systematic-debugging
```

---

## 14. Minimum viable ecosystem

Build this first:

```text
.github/copilot-instructions.md

.github/agents/
  playwright-controller.agent.md
  playwright-explorer.agent.md
  playwright-generator.agent.md
  playwright-healer.agent.md
  playwright-spec-reviewer.agent.md
  playwright-quality-reviewer.agent.md
  playwright-annotation-agent.agent.md
  playwright-coverage-analyst.agent.md

.github/skills/
  cornerstone-startup/
  playwright-setup-map/
  playwright-generate-scenario/
  playwright-heal-failure/
  playwright-spec-review/
  playwright-quality-review/
  annotate-pw-tests/
  update-pw-annotations/
  analyse-pw-coverage/
  playwright-verification-before-completion/

.github/hooks/
  cornerstone-playwright-guardrails.json

scripts/copilot/
  pw-test-index/index.ts
  annotation/validate-pw-annotations.ts
  guards/detect-networkidle-sleeps.ts
  guards/detect-unannotated-tests.ts
  guards/detect-fixme-only-healing.ts
```

This is enough for:

```text
generate
→ annotate
→ run
→ heal
→ review
→ analyse coverage
→ report evidence
```

---

## 15. Final target workflow

```text
User:
“Generate Playwright tests for account summary filters.”

Copilot CLI:
1. Loads .github/copilot-instructions.md.
2. Controller invokes playwright-explorer.
3. Explorer maps tests/fixtures/pages.
4. Controller invokes playwright-planner.
5. Planner writes specs/account-summary-filters.plan.md.
6. Controller dispatches playwright-generator for scenario 1.
7. Generator writes test and invokes annotate-pw-tests.
8. Task runner runs focused Playwright command.
9. Spec reviewer checks generated test vs plan.
10. Quality reviewer checks Playwright code quality.
11. Annotation agent validates metadata.
12. Coverage analyst optionally updates corpus/report.
13. Controller returns evidence.
```

Expected final evidence:

```md
## Done Evidence

Task:
Generated account summary filter scenario 1.

Files changed:
- specs/account-summary-filters.plan.md
- tests/ui/accounts/account-summary-filters.spec.ts

Commands:
- npm run pw:test -- tests/ui/accounts/account-summary-filters.spec.ts

Result:
- passed

Reviews:
- spec review: pass
- quality review: pass
- annotation review: pass

Coverage:
- page: Accounts Summary
- category: Regression
- scope: medium

Risks:
- none

Follow-ups:
- scenario 2 pending
```

---

## 16. Success criteria

Migration is complete when:

```text
- no external skill bundle is required
- all required skills live under .github/skills
- all subagent roles live under .github/agents
- hooks detect unsafe Playwright edits
- existing annotation skills are integrated into generation/healing
- coverage analysis runs from repo-local scripts
- every generated/healed test has annotations
- every generated/healed test passes spec review and quality review
- every completion claim includes command evidence
- docs explain how to invoke the ecosystem from Copilot CLI
```

The key architectural decision: keep your current three annotation skills, but promote them into **mandatory gates** inside generation/healing. That makes the ecosystem more than “generate Playwright tests”; it becomes “generate, heal, annotate, analyze, and govern Playwright coverage” inside Copilot CLI.

[1]: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills "Adding agent skills for GitHub Copilot CLI - GitHub Docs"
[2]: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/create-custom-agents-for-cli "Creating and using custom agents for GitHub Copilot CLI - GitHub Docs"
[3]: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-hooks "Using hooks with GitHub Copilot CLI - GitHub Docs"
[4]: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference "GitHub Copilot CLI command reference - GitHub Docs"

"""

