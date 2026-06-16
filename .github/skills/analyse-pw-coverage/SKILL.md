---
name: analyse-pw-coverage
description: Analyze annotated Playwright test corpus for gaps, duplicates, width, distribution, and unannotated tests.
---

# Analyse Playwright Coverage

Use after generation batches or when user asks for coverage audit.

Run:

```bash
npm run annotations:validate
npx tsx scripts/copilot/pw-test-index/index.ts tests
```

Report:

- unannotated tests
- duplicate coverage
- over-wide tests
- page/component distribution
- follow-up scenario candidates
