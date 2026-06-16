import { describe, expect, it } from 'vitest';
import { validateHookConfig, validateRepoHookConfig } from '../scripts/copilot/validate-hooks.js';

const officialConfig = {
  version: 1,
  hooks: {
    sessionStart: [
      { type: 'command', bash: 'npx tsx scripts/copilot/hooks/session-start.ts', powershell: 'npx tsx scripts/copilot/hooks/session-start.ts', timeoutSec: 10 }
    ],
    userPromptSubmitted: [
      { type: 'command', bash: 'npx tsx scripts/copilot/hooks/classify-prompt.ts', powershell: 'npx tsx scripts/copilot/hooks/classify-prompt.ts', timeoutSec: 10 }
    ],
    preToolUse: [
      { type: 'command', bash: 'npx tsx scripts/copilot/hooks/pre-tool-guard.ts', powershell: 'npx tsx scripts/copilot/hooks/pre-tool-guard.ts', timeoutSec: 10 }
    ],
    postToolUse: [
      { type: 'command', bash: 'npx tsx scripts/copilot/hooks/post-tool-validate.ts', powershell: 'npx tsx scripts/copilot/hooks/post-tool-validate.ts', timeoutSec: 10 }
    ],
    errorOccurred: [
      { type: 'command', bash: 'npx tsx scripts/copilot/hooks/error-report.ts', powershell: 'npx tsx scripts/copilot/hooks/error-report.ts', timeoutSec: 10 }
    ]
  }
};

describe('validateHookConfig', () => {
  it('accepts the official Copilot hooks shape', () => {
    expect(validateHookConfig(officialConfig)).toEqual([]);
  });

  it('rejects legacy top-level event objects', () => {
    const errors = validateHookConfig({ sessionStart: { message: 'legacy' }, preToolUse: { warningOnly: true } });
    expect(errors).toContain('Missing required top-level version: 1.');
    expect(errors).toContain('Missing required top-level hooks object.');
    expect(errors).toContain('Legacy top-level hook event "sessionStart" must be moved under hooks.sessionStart.');
    expect(errors).toContain('Legacy top-level hook event "preToolUse" must be moved under hooks.preToolUse.');
  });

  it('requires each configured event value to be an array', () => {
    const errors = validateHookConfig({
      ...officialConfig,
      hooks: { ...officialConfig.hooks, preToolUse: { type: 'command', bash: 'x', powershell: 'x' } }
    });
    expect(errors).toContain('hooks.preToolUse must be an array.');
  });

  it('rejects unsupported hook entry types', () => {
    const errors = validateHookConfig({
      version: 1,
      hooks: { sessionStart: [{ type: 'prompt', prompt: 'hi' }] }
    });
    expect(errors).toContain('hooks.sessionStart[0].type must be "command".');
  });

  it('requires both bash and powershell on command entries', () => {
    const errors = validateHookConfig({
      version: 1,
      hooks: { postToolUse: [{ type: 'command', bash: 'x' }] }
    });
    expect(errors).toContain('hooks.postToolUse[0] must include both bash and powershell.');
  });

  it('allows optional events alongside the baseline', () => {
    const errors = validateHookConfig({
      version: 1,
      hooks: { sessionEnd: [{ type: 'command', bash: 'x', powershell: 'x' }] }
    });
    expect(errors).toEqual([]);
  });

  it('requires repo baseline events separately from official schema validation', () => {
    const errors = validateRepoHookConfig({
      version: 1,
      hooks: {
        sessionStart: [{ type: 'command', bash: 'x', powershell: 'x' }]
      }
    });
    expect(errors).toContain('Missing hooks.userPromptSubmitted.');
    expect(errors).toContain('Missing hooks.preToolUse.');
    expect(errors).toContain('Missing hooks.postToolUse.');
    expect(errors).toContain('Missing hooks.errorOccurred.');
  });
});
