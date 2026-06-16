import { describe, expect, it } from 'vitest';
import { validateHookConfig } from '../scripts/copilot/validate-hooks.js';

const officialConfig = {
  version: 1,
  hooks: {
    sessionStart: [
      {
        type: 'prompt',
        prompt: 'Local Cornerstone Playwright Copilot ecosystem active. Use .github/agents and .github/skills.'
      }
    ],
    userPromptSubmitted: [
      {
        type: 'command',
        command: 'node scripts/copilot/hooks/classify-prompt.mjs',
        timeoutSec: 10
      }
    ],
    preToolUse: [
      {
        type: 'command',
        command: 'node scripts/copilot/hooks/pre-tool-guard.mjs',
        timeoutSec: 10
      }
    ],
    postToolUse: [
      {
        type: 'command',
        command: 'node scripts/copilot/hooks/post-tool-validate.mjs',
        timeoutSec: 10
      }
    ],
    errorOccurred: [
      {
        type: 'command',
        command: 'node scripts/copilot/hooks/error-report.mjs',
        timeoutSec: 10
      }
    ]
  }
};

describe('validateHookConfig', () => {
  it('accepts the official Copilot hooks shape', () => {
    expect(validateHookConfig(officialConfig)).toEqual([]);
  });

  it('rejects legacy top-level event objects', () => {
    const errors = validateHookConfig({
      sessionStart: { message: 'legacy' },
      preToolUse: { warningOnly: true }
    });

    expect(errors).toContain('Missing required top-level version: 1.');
    expect(errors).toContain('Missing required top-level hooks object.');
    expect(errors).toContain('Legacy top-level hook event "sessionStart" must be moved under hooks.sessionStart.');
    expect(errors).toContain('Legacy top-level hook event "preToolUse" must be moved under hooks.preToolUse.');
  });

  it('requires each configured event value to be an array', () => {
    const errors = validateHookConfig({
      ...officialConfig,
      hooks: {
        ...officialConfig.hooks,
        preToolUse: { type: 'command', command: 'node scripts/copilot/hooks/pre-tool-guard.mjs' }
      }
    });

    expect(errors).toContain('hooks.preToolUse must be an array.');
  });

  it('requires every hook entry to have a type', () => {
    const errors = validateHookConfig({
      ...officialConfig,
      hooks: {
        ...officialConfig.hooks,
        postToolUse: [{ command: 'node scripts/copilot/hooks/post-tool-validate.mjs' }]
      }
    });

    expect(errors).toContain('hooks.postToolUse[0] must include type.');
  });

  it('requires prompt entries to include prompt text', () => {
    const errors = validateHookConfig({
      ...officialConfig,
      hooks: {
        ...officialConfig.hooks,
        sessionStart: [{ type: 'prompt' }]
      }
    });

    expect(errors).toContain('hooks.sessionStart[0] with type "prompt" must include prompt.');
  });

  it('requires command entries to include command, bash, or powershell', () => {
    const errors = validateHookConfig({
      ...officialConfig,
      hooks: {
        ...officialConfig.hooks,
        errorOccurred: [{ type: 'command', timeoutSec: 10 }]
      }
    });

    expect(errors).toContain('hooks.errorOccurred[0] with type "command" must include command, bash, or powershell.');
  });
});
