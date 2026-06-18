# Exceptions

Centralized exception registry. Exceptions are waivers, not alternative standards.

No active exceptions.

## Required Fields

Each exception must include `id`, `rule`, `scope`, `reason`, `owner`, `expiry` or `reviewTrigger`, `status`, `created`, and `lastReviewed`.

Code may reference an exception only by stable ID. The full justification must live here, not inline.

## Non-Waivable Rules

Serial mode is prohibited and not waivable. A large single E2E test may be approved instead when continuity is the behavior under test.

## Example Format

````markdown
## PW-EX-999 - Checkout continuity journey

```yaml
id: PW-EX-999
rule: PW-PIT-LARGE-TEST
scope:
  files:
    - tests/checkout/checkout-full-flow.spec.ts
reason: Continuity across cart, payment, and confirmation is the behavior under test.
owner: qa-platform
status: active
created: 2026-06-18
lastReviewed: 2026-06-18
reviewTrigger: Review when checkout flow is split into independent checkpoints.
expires: null
```

This example would allow one large continuity test. It would not allow serial mode.
````
