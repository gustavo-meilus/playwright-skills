import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = '.github/skills';
const required = [
  'cornerstone-startup',
  'playwright-setup-map',
  'playwright-plan-from-prd',
  'playwright-generate-scenario',
  'playwright-heal-failure',
  'playwright-spec-review',
  'playwright-quality-review',
  'annotate-pw-tests',
  'update-pw-annotations',
  'analyse-pw-coverage',
  'playwright-verification-before-completion'
];

const missing = required.filter((skill) => !existsSync(join(root, skill, 'SKILL.md')));
const extra = existsSync(root) ? readdirSync(root).filter((entry) => !required.includes(entry)) : [];

if (missing.length > 0) {
  console.error(`Missing skills: ${missing.join(', ')}`);
  process.exitCode = 1;
} else {
  console.log(`Validated ${required.length} skills.`);
}

if (extra.length > 0) {
  console.warn(`Extra skill directories: ${extra.join(', ')}`);
}
