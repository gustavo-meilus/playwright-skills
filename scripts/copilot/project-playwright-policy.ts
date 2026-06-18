import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildAdapterSnapshot, buildPolicySnapshot } from './playwright-policy/project-policy.js';

const generatedRoot = 'generated/playwright-policy';
const snapshot = buildPolicySnapshot('skills/playwright-policy', '2026-06-18T00:00:00.000Z');

mkdirSync(generatedRoot, { recursive: true });
writeFileSync(join(generatedRoot, 'AGENTS.md'), buildAdapterSnapshot(snapshot, 'agents'));
writeFileSync(join(generatedRoot, 'github-copilot-instructions.md'), buildAdapterSnapshot(snapshot, 'github-copilot'));

console.log('Projected Playwright policy adapters.');
