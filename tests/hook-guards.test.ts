import { describe, expect, it } from 'vitest';
import { decidePreToolUse } from '../scripts/copilot/hooks/pre-tool-guard.js';
import { collectGuardFindings, extractSpecPath } from '../scripts/copilot/hooks/post-tool-validate.js';

describe('decidePreToolUse', () => {
  it('allows tool calls that do not touch spec files', () => {
    const decision = decidePreToolUse({ toolName: 'bash', toolArgs: { command: 'ls' } });
    expect(decision.permissionDecision).toBe('allow');
  });

  it('allows clean spec-file writes', () => {
    const decision = decidePreToolUse({
      toolName: 'write',
      toolArgs: { path: 'tests/login.spec.ts', content: "await expect(page.getByRole('button')).toBeVisible();" }
    });
    expect(decision.permissionDecision).toBe('allow');
  });

  it('denies spec writes containing waitForTimeout', () => {
    const decision = decidePreToolUse({
      toolName: 'write',
      toolArgs: { path: 'tests/login.spec.ts', content: 'await page.waitForTimeout(1000);' }
    });
    expect(decision.permissionDecision).toBe('deny');
    expect(decision.permissionDecisionReason).toContain('waitForTimeout');
  });

  it('denies spec writes containing networkidle', () => {
    const decision = decidePreToolUse({
      toolName: 'edit',
      toolArgs: { path: 'tests/login.spec.ts', content: "await page.goto(url, { waitUntil: 'networkidle' });" }
    });
    expect(decision.permissionDecision).toBe('deny');
    expect(decision.permissionDecisionReason).toContain('networkidle');
  });

  it('denies spec writes that skip or fixme tests', () => {
    const decision = decidePreToolUse({
      toolName: 'write',
      toolArgs: { path: 'tests/login.spec.ts', content: "test.fixme('broken', async () => {});" }
    });
    expect(decision.permissionDecision).toBe('deny');
    expect(decision.permissionDecisionReason).toContain('test.fixme');
  });

  it('defaults to allow on unparseable input', () => {
    const decision = decidePreToolUse(undefined);
    expect(decision.permissionDecision).toBe('allow');
  });
});

describe('collectGuardFindings', () => {
  it('returns no findings for clean source', () => {
    const findings = collectGuardFindings('tests/x.spec.ts', "await expect(page.getByRole('button')).toBeVisible();");
    expect(findings).toEqual([]);
  });

  it('reports unsafe waits as strings', () => {
    const findings = collectGuardFindings('tests/x.spec.ts', 'await page.waitForTimeout(1000);');
    expect(findings.join(' ')).toContain('waitForTimeout');
  });
});

describe('extractSpecPath', () => {
  it('finds a spec path inside toolArgs', () => {
    expect(extractSpecPath({ toolArgs: { path: 'tests/login.spec.ts' } })).toBe('tests/login.spec.ts');
  });

  it('returns undefined when no spec path is present', () => {
    expect(extractSpecPath({ toolArgs: { command: 'ls' } })).toBeUndefined();
  });
});
