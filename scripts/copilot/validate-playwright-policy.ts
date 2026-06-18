import { validatePolicyPack } from './playwright-policy/project-policy.js';

const result = validatePolicyPack();

for (const warning of result.warnings) {
  console.warn(warning);
}

for (const error of result.errors) {
  console.error(error);
}

if (result.errors.length > 0) {
  process.exitCode = 1;
} else {
  console.log('Validated Playwright policy pack.');
}
