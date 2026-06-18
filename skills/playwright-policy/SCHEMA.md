# Schema

Defines human-readable and machine-validation requirements for canonical records, exceptions, generated adapters, and optional baselines.

## Rule ID Namespaces

- `PW-CORE-*`: official Playwright-derived canonical rules
- `PW-BP-*`: team best practices
- `PW-PIT-*`: common pitfalls
- `PW-EX-*`: approved exceptions

## PW-CORE-* Required Metadata

```yaml
id: string
type: core
severity: blocker
sourceUrl: string
sourceSection: string
lastReviewed: YYYY-MM-DD
docVersionOrDateObserved: string
rationale: string
```

`PW-CORE-*` rules are manually curated from official Playwright docs. They are not scraped or automatically generated. Freshness expires after 90 days.

Freshness behavior:

- consumer CI: warning
- upstream package release: blocker
- major policy release: immediate re-review required

## PW-BP-* Required Metadata

```yaml
id: string
type: best-practice
category: string
severity: blocker | warning | note
scope: object
enforcement: advisory | enforceable
source: official | team | hybrid
exceptionPolicy: not-allowed | allowed | PW-EX required
```

## PW-PIT-* Required Metadata

```yaml
id: string
type: common-pitfall
category: string
severity: blocker
scope: object
source: official | team | hybrid
exceptionPolicy: not-allowed | allowed | PW-EX required
```

## PW-EX-* Required Metadata

```yaml
id: string
rule: string
scope: object
reason: string
owner: string
status: active | expired | superseded
created: YYYY-MM-DD
lastReviewed: YYYY-MM-DD
reviewTrigger: string
expires: YYYY-MM-DD | null
```

## Optional Legacy Baseline

Baseline entries are allowed but not required. They must use rule-specific stable context, not whole-file exemptions.

```yaml
ruleId: string
file: string
stableContext: string
reason: string
owner: string
reviewBy: YYYY-MM-DD
```
