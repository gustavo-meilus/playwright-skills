---
name: playwright-review
description: Structured review policy for Playwright TypeScript tests, support code, auth state, generated adapters, and policy drift.
---

# Playwright Review Policy

Source grounding: Official Playwright best-practice, authentication, and ElementHandle guidance, plus the Ponytail pattern of canonical skills projected into host adapters.

## Purpose

Detect violations of official Playwright-derived rules, strict common pitfalls, enforceable team rules, security-sensitive auth and state mistakes, schema defects, adapter drift, and invalid exceptions.

## Review Modes

PR Review Mode is the default for changed code. Scope includes changed spec files, fixtures, Playwright helpers, auth setup, Playwright config, and CI-relevant Playwright settings. Use diff-first review with dependency-context expansion through imports, fixtures, auth setup, storage-state policy, helper modules, and CI settings.

Only blocker findings fail PR Review Mode.

Audit Mode is broader repo analysis. It is non-blocking and may produce consumer-side debt records:

- P0: security or severe flakiness risk
- P1: recurring reliability risk
- P2: maintainability drag
- P3: optional simplification

## Finding Contract

Every blocker and warning must use this YAML-like shape:

```yaml
severity: blocker | warning | note
source: PW-CORE-* | PW-PIT-* | PW-BP-* | PW-EX-* | schema | adapter-drift | security-auth-state
location: path:line or stable context
problem: concise statement of the violation
replacement: concrete design-level replacement
exceptionRule: required | allowed | not-allowed | existing PW-EX-*
```

Notes may be concise Markdown when no blocking decision depends on them.

## Severity Model

Blockers include violations of `PW-CORE-*`, strict `PW-PIT-*`, enforceable `PW-BP-*`, security-sensitive auth or state policy, schema validity, adapter drift, and exception validity.

Warnings include non-enforceable best-practice deviations, maintainability risks, deeper-than-preferred nesting in test bodies, and unclear but non-blocking helper boundaries.

Notes include optional simplification, readability suggestions, and style cleanup.

## Strict Common Pitfalls

- Brittle CSS or XPath selectors when user-facing locators are viable.
- `ElementHandle` usage instead of locators.
- Manual sleeps or timeouts instead of Playwright auto-waiting or web-first assertions.
- Non-retrying assertions for UI state.
- Ambiguous generic assertions for UI-facing checks.
- Serial or order-dependent tests.
- Shared mutable state across tests.
- Unsafe checked-in auth state.
- Hidden POM indirection without approved exception.
- Broad helpers owning locators and flows.
- Fixtures that hide user journeys or broad page behavior.
- Config changes that reduce CI trace or debugging value.

## POM-Equivalent Detection

Flag modules that own locators, navigation, page state, assertions, broad user flows, or hidden user-observable behavior from the spec, even when no class is named page object.
