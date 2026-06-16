import { readFileSync } from 'node:fs';

const hookPath = '.github/hooks/cornerstone-playwright-guardrails.json';
const config = JSON.parse(readFileSync(hookPath, 'utf8')) as Record<string, unknown>;
const requiredHooks = ['sessionStart', 'userPromptSubmitted', 'preToolUse', 'postToolUse', 'errorOccurred'];
const missing = requiredHooks.filter((hook) => !(hook in config));

if (missing.length > 0) {
  console.error(`Missing hooks: ${missing.join(', ')}`);
  process.exitCode = 1;
} else {
  console.log(`Validated hooks: ${requiredHooks.join(', ')}.`);
}
