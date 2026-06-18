# Playwright Core Rules

`PW-CORE-*` rules are manually curated from official Playwright documentation. They are not scraped or automatically generated. Freshness expires after 90 days.

## PW-CORE-001 - Test User-Visible Behavior

```yaml
id: PW-CORE-001
type: core
severity: blocker
sourceUrl: https://playwright.dev/docs/best-practices
sourceSection: Testing philosophy - Test user-visible behavior
lastReviewed: 2026-06-18
docVersionOrDateObserved: 2026-06-18
rationale: Playwright tests should verify what users can see or interact with instead of implementation details.
```

Tests must validate user-observable behavior or a meaningful system boundary.

## PW-CORE-002 - Keep Tests Isolated

```yaml
id: PW-CORE-002
type: core
severity: blocker
sourceUrl: https://playwright.dev/docs/best-practices
sourceSection: Testing philosophy - Make tests as isolated as possible
lastReviewed: 2026-06-18
docVersionOrDateObserved: 2026-06-18
rationale: Independent tests improve reproducibility, debugging, and failure containment.
```

Tests must be independently runnable and must not rely on prior tests or shared mutable state.

## PW-CORE-003 - Prefer Resilient Locators

```yaml
id: PW-CORE-003
type: core
severity: blocker
sourceUrl: https://playwright.dev/docs/best-practices
sourceSection: Best Practices - Use locators
lastReviewed: 2026-06-18
docVersionOrDateObserved: 2026-06-18
rationale: Locator APIs provide auto-waiting and resilient user-facing selection.
```

Prefer Playwright locators based on role, label, text, placeholder, alt text, title, or configured test id.

## PW-CORE-004 - Use Web-First Assertions

```yaml
id: PW-CORE-004
type: core
severity: blocker
sourceUrl: https://playwright.dev/docs/best-practices
sourceSection: Best Practices - Use web first assertions
lastReviewed: 2026-06-18
docVersionOrDateObserved: 2026-06-18
rationale: Web-first assertions wait for expected UI conditions and avoid immediate one-shot checks.
```

UI state assertions must use Playwright's web-first locator assertion APIs where possible.

## PW-CORE-005 - Treat Authentication State as Sensitive

```yaml
id: PW-CORE-005
type: core
severity: blocker
sourceUrl: https://playwright.dev/docs/auth
sourceSection: Introduction
lastReviewed: 2026-06-18
docVersionOrDateObserved: 2026-06-18
rationale: Browser state files may contain cookies and headers that allow impersonation.
```

Storage state, session-bearing artifacts, credentials, and auth setup must be handled as security-sensitive.

## PW-CORE-006 - Prefer Locators Over ElementHandle

```yaml
id: PW-CORE-006
type: core
severity: blocker
sourceUrl: https://playwright.dev/docs/api/class-elementhandle
sourceSection: ElementHandle
lastReviewed: 2026-06-18
docVersionOrDateObserved: 2026-06-18
rationale: Playwright discourages ElementHandle in favor of Locator objects and web-first assertions.
```

Use locator-based APIs for UI interactions and assertions instead of `ElementHandle` unless an approved boundary case exists.
