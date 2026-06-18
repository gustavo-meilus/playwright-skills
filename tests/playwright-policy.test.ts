import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  CANONICAL_POLICY_FILES,
  buildAdapterSnapshot,
  buildPolicySnapshot,
  validatePolicyPack
} from '../scripts/copilot/playwright-policy/project-policy.js';

describe('Playwright policy pack validation', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('tracks the finalized canonical policy file set', () => {
    expect(CANONICAL_POLICY_FILES).toEqual([
      'skills/playwright/SKILL.md',
      'skills/playwright-review/SKILL.md',
      'CORE_RULES.md',
      'TEAM_PRACTICES.md',
      'EXCEPTIONS.md',
      'SCHEMA.md',
      'PROJECTION_CONTRACT.md',
      'VERSIONING.md'
    ]);
  });

  it('builds deterministic source checksums and adapter metadata', () => {
    const root = createMinimalPolicyPack('2026-06-18');
    const snapshot = buildPolicySnapshot(root, '2026-06-18T00:00:00.000Z');
    const adapter = buildAdapterSnapshot(snapshot, 'github-copilot');

    expect(snapshot.sourcePackageVersion).toBe('0.1.0');
    expect(Object.keys(snapshot.sourceChecksums)).toEqual(CANONICAL_POLICY_FILES);
    expect(adapter).toContain('sourcePackageVersion: 0.1.0');
    expect(adapter).toContain('generatedAt: 2026-06-18T00:00:00.000Z');
    expect(adapter).toContain('targetHost: github-copilot');
    expect(adapter).toContain('sourceChecksums:');
    expect(adapter).toContain('## Playwright Policy Authoring Rules');
    expect(adapter).toContain('## Official Core Rules');
    expect(adapter).toContain('## Playwright Policy Review Rules');
    expect(adapter).toContain('## Drift Contract');
    expect(adapter).toContain('Do not commit session-bearing storage state or sensitive auth artifacts.');
  });

  it('accepts the repository policy pack after implementation', () => {
    const result = validatePolicyPack();

    expect(result.errors).toEqual([]);
  });

  it('warns when official core rule freshness metadata is stale', () => {
    const root = createMinimalPolicyPack('2026-01-01');
    const result = validatePolicyPack({
      policyRoot: root,
      generatedRoot: join(root, 'generated'),
      currentDate: '2026-06-18'
    });

    expect(result.warnings).toContain('CORE_RULES.md has stale PW-CORE-* freshness metadata.');
  });

  it('uses the current UTC date for freshness validation by default', () => {
    const root = createMinimalPolicyPack('2026-06-18');

    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-10-01T00:00:00.000Z'));

    const result = validatePolicyPack({
      policyRoot: root,
      generatedRoot: join(root, 'generated')
    });

    expect(result.warnings).toContain('CORE_RULES.md has stale PW-CORE-* freshness metadata.');
  });

  it('blocks adapter drift', () => {
    const root = createMinimalPolicyPack('2026-06-18');
    writeFileSync(join(root, 'generated', 'AGENTS.md'), 'hand edited\n');

    const result = validatePolicyPack({
      policyRoot: root,
      generatedRoot: join(root, 'generated')
    });

    expect(result.errors).toContain(`${join(root, 'generated', 'AGENTS.md').replace(/\\/g, '/')} has adapter drift.`);
  });

  it('blocks concrete exception references that are not active records', () => {
    const root = createMinimalPolicyPack('2026-06-18');
    writeFileSync(join(root, 'TEAM_PRACTICES.md'), 'This references PW-EX-123 without an active exception.\n');

    const result = validatePolicyPack({
      policyRoot: root,
      generatedRoot: join(root, 'generated')
    });

    expect(result.errors).toContain('EXCEPTIONS.md must define active records for referenced PW-EX-* ids: PW-EX-123.');
  });

  it('ignores exception IDs inside four-backtick examples', () => {
    const root = createMinimalPolicyPack('2026-06-18');
    writeFileSync(join(root, 'TEAM_PRACTICES.md'), 'This references PW-EX-999 but the only record is fenced.\n');

    const result = validatePolicyPack({
      policyRoot: root,
      generatedRoot: join(root, 'generated')
    });

    expect(result.errors).toContain('EXCEPTIONS.md must define active records for referenced PW-EX-* ids: PW-EX-999.');
  });

  it('requires referenced exception records to be active', () => {
    const root = createMinimalPolicyPack('2026-06-18', [
      '## PW-EX-001 - Expired record',
      '',
      '```yaml',
      'id: PW-EX-001',
      'rule: PW-PIT-POM-001',
      'status: expired',
      '```',
      ''
    ].join('\n'));
    writeFileSync(join(root, 'TEAM_PRACTICES.md'), 'This references expired exception PW-EX-001.\n');

    const result = validatePolicyPack({
      policyRoot: root,
      generatedRoot: join(root, 'generated')
    });

    expect(result.errors).toContain('EXCEPTIONS.md must define active records for referenced PW-EX-* ids: PW-EX-001.');
  });

  it('allows active exception records with fenced YAML metadata', () => {
    const root = createMinimalPolicyPack('2026-06-18', [
      '## PW-EX-001 - Active record',
      '',
      '```yaml',
      'id: PW-EX-001',
      'rule: PW-PIT-POM-001',
      'status: active',
      '```',
      ''
    ].join('\n'));
    writeFileSync(join(root, 'TEAM_PRACTICES.md'), 'This references active exception PW-EX-001.\n');

    const result = validatePolicyPack({
      policyRoot: root,
      generatedRoot: join(root, 'generated')
    });

    expect(result.errors).not.toContain('EXCEPTIONS.md must define active records for referenced PW-EX-* ids: PW-EX-001.');
  });
});

function createMinimalPolicyPack(lastReviewed: string, activeExceptionRecords = '') {
  const root = mkdtempSync(join(tmpdir(), 'playwright-policy-'));
  mkdirSync(join(root, 'skills', 'playwright'), { recursive: true });
  mkdirSync(join(root, 'skills', 'playwright-review'), { recursive: true });
  mkdirSync(join(root, 'generated'), { recursive: true });

  writeFileSync(
    join(root, 'package.json'),
    JSON.stringify({
      name: '@cornerstone/playwright-policy',
      version: '0.1.0',
      private: true
    })
  );
  writeFileSync(join(root, 'skills', 'playwright', 'SKILL.md'), '# Playwright Authoring\n');
  writeFileSync(join(root, 'skills', 'playwright-review', 'SKILL.md'), '# Playwright Review\n');
  writeFileSync(
    join(root, 'CORE_RULES.md'),
    [
      '## PW-CORE-001 - User-visible behavior',
      '',
      '```yaml',
      'id: PW-CORE-001',
      'type: core',
      'severity: blocker',
      'sourceUrl: https://playwright.dev/docs/best-practices',
      'sourceSection: Best Practices',
      `lastReviewed: ${lastReviewed}`,
      'docVersionOrDateObserved: 2026-06-18',
      'rationale: Tests should verify user-visible behavior.',
      '```',
      ''
    ].join('\n')
  );
  writeFileSync(join(root, 'TEAM_PRACTICES.md'), 'PW-BP-* and PW-PIT-* default team practices.\n');
  writeFileSync(
    join(root, 'EXCEPTIONS.md'),
    [
      '# Exceptions',
      '',
      'No active exceptions.',
      activeExceptionRecords,
      '',
      '````markdown',
      '## PW-EX-999 - Example only',
      '```yaml',
      'id: PW-EX-999',
      'status: active',
      '```',
      '````',
      ''
    ].join('\n')
  );
  writeFileSync(join(root, 'SCHEMA.md'), 'PW-CORE-* PW-BP-* PW-PIT-* PW-EX-*\n');
  writeFileSync(join(root, 'PROJECTION_CONTRACT.md'), 'Adapter snapshots require checksum metadata.\n');
  writeFileSync(join(root, 'VERSIONING.md'), 'MAJOR MINOR PATCH\n');

  const snapshot = buildPolicySnapshot(root, '2026-06-18T00:00:00.000Z');
  writeFileSync(join(root, 'generated', 'AGENTS.md'), buildAdapterSnapshot(snapshot, 'agents'));
  writeFileSync(join(root, 'generated', 'github-copilot-instructions.md'), buildAdapterSnapshot(snapshot, 'github-copilot'));

  return root;
}
