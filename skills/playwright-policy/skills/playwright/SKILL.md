---
name: playwright
description: Always-on authoring guidance for Playwright TypeScript tests, fixtures, helpers, auth state, and support code.
---

# Playwright Authoring Policy

Source grounding: Official Playwright best-practice, authentication, and ElementHandle guidance, projected through the repo's Ponytail-style policy package.

## Purpose

Keep Playwright tests close to user-observable behavior. Prevent implementation bias, oversized abstractions, brittle selectors, weak assertions, hidden shared state, and POM-style indirection.

## Operating Ladder

Apply rules in this order. Higher rules override lower rules.

1. User-observable behavior: validate behavior visible to the user or observable at a meaningful system boundary. Do not test implementation structure, page-object concepts, or internal component names.
2. Isolation and state safety: tests must be independently runnable. Shared mutable state and serial mode are prohibited.
3. Locator resilience: prefer role, then label/text/placeholder/alt/title, then configured test id, then scoped CSS. XPath requires an approved exception.
4. Web-first assertion clarity: UI state must use Playwright locator assertions such as `toBeVisible`, `toHaveText`, `toHaveURL`, `toHaveAttribute`, `toBeEnabled`, `toBeChecked`, and `toHaveCount`.
5. Fixture and configuration discipline: fixtures may provide explicit setup or dependency injection, but must not hide user journeys, broad page behavior, assertions, or POMs.
6. No-POM simplification: classes or helpers owning page state, locators, navigation, and assertions are POM-equivalent unless centrally approved.
7. Team best practices: enforce `PW-BP-*` rules only when marked enforceable.
8. Optional cleanup: style-only simplifications are notes unless promoted by team policy.

## Structure Rules

Each spec file should represent one coherent user-facing feature or flow slice. One top-level `test.describe` per spec file is the default. Multiple top-level describes are a `PW-PIT-*` pitfall unless covered by an approved exception.

Tests should be short, single-purpose, and shallowly grouped. Large continuity tests are allowed only when continuity is the behavior under test, a centralized exception exists, `test.step` organizes user-observable phases, and assertions checkpoint meaningful state transitions.

## Navigation and Setup

Default to direct navigation to the narrowest user-relevant entry point. API setup is allowed only for preconditions outside the behavior under test. Mocks and network intercepts are restricted to external dependencies, rare error states, third-party services, and deterministic boundary conditions.

## Test Data and Artifacts

Use test-owned isolated data by default: disposable environment, namespaced test data, then explicit cleanup. Cleanup must not mask the original failure.

Traces, screenshots, and videos are captured on failure or retry by default. Auth, payment, personal data, secrets, and session-bearing screens require safeguards because Playwright authentication state can contain sensitive cookies and headers.

## TypeScript Support-Code Standards

These standards apply strictly to fixtures, helpers, factories, data builders, auth utilities, API adapters, test data transforms, reusable assertions, and support modules. They apply lightly to direct test bodies.

- Prefer O(1), O(N), or O(N log N) algorithms.
- Document Big-O only for exported or reusable non-trivial support functions.
- Keep conditional nesting depth at 1.
- Use guard clauses and early returns.
- Do not mutate input parameters.
- Return new data structures.
- Isolate side effects from pure logic.
- Inject dependencies through parameters or higher-order functions.
- Do not hardcode external services, data sources, or configuration inside core logic.
- Depend on function signatures or interfaces, not concrete implementations.
- Use structured JSDoc for exported or reusable support interfaces.
- Avoid inline operational comments.
