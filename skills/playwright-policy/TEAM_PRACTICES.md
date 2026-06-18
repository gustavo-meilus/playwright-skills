# Team Practices

Repository-specific policy may tighten or fill gaps around Playwright guidance. It must not contradict the `PW-CORE-*` official-rule baseline.

## Test ID Attribute Policy

```yaml
testIdAttribute: data-testid
```

Each consuming repository must declare exactly one canonical test-id attribute. This package defaults to `data-testid` unless an existing project convention is already established.

## PW-BP-ENG-001 - Support Functions Must Be Pure by Default

```yaml
id: PW-BP-ENG-001
type: best-practice
category: engineering-standards
severity: blocker
scope:
  appliesTo:
    - support-code
  excludes:
    - direct-test-body
enforcement: enforceable
source: team
exceptionPolicy: PW-EX required
```

Reusable support functions must not mutate input parameters. Return new data structures and isolate I/O at explicit boundaries.

## PW-BP-LOC-001 - Prefer Local Locators

```yaml
id: PW-BP-LOC-001
type: best-practice
category: locator-resilience
severity: warning
scope:
  appliesTo:
    - tests
enforcement: advisory
source: hybrid
exceptionPolicy: allowed
```

Keep locators inside the spec or narrow local helper unless repetition across a shared component is real and constrained.

## PW-PIT-POM-001 - Hidden POM Indirection

```yaml
id: PW-PIT-POM-001
type: common-pitfall
category: no-pom
severity: blocker
scope:
  appliesTo:
    - tests
    - fixtures
    - helpers
source: team
exceptionPolicy: PW-EX required
```

Helpers or fixtures that own page state, locators, navigation, broad flows, and assertions recreate a page object and are blocked by default.

## Tag and Annotation Standards

If no consuming project standard exists, tags must use a controlled vocabulary limited to routing, ownership, risk, environment, and test type. Ad hoc tags in specs are forbidden.
