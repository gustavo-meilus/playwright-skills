import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const hookPath = '.github/hooks/cornerstone-playwright-guardrails.json';
const requiredHooks = ['sessionStart', 'userPromptSubmitted', 'preToolUse', 'postToolUse', 'errorOccurred'] as const;
const hookTypes = ['prompt', 'command', 'http'] as const;

type HookType = (typeof hookTypes)[number];
type JsonObject = Record<string, unknown>;

function isObject(value: unknown): value is JsonObject {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function hasText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function validateHookEntry(eventName: string, index: number, entry: unknown): string[] {
  const path = `hooks.${eventName}[${index}]`;

  if (!isObject(entry)) {
    return [`${path} must be an object.`];
  }

  const errors: string[] = [];
  const type = hasText(entry.type) ? entry.type : 'command';

  if (!hookTypes.includes(type as HookType)) {
    errors.push(`${path}.type must be one of: ${hookTypes.join(', ')}.`);
    return errors;
  }

  if (type === 'prompt' && !hasText(entry.prompt)) {
    errors.push(`${path} with type "prompt" must include prompt.`);
  }

  if (type === 'command' && !hasText(entry.command) && !hasText(entry.bash) && !hasText(entry.powershell)) {
    errors.push(`${path} with type "command" must include command, bash, or powershell.`);
  }

  if (type === 'http' && !hasText(entry.url)) {
    errors.push(`${path} with type "http" must include url.`);
  }

  return errors;
}

export function validateHookConfig(config: unknown): string[] {
  const errors: string[] = [];

  if (!isObject(config)) {
    return ['Hook config must be a JSON object.'];
  }

  if (config.version !== 1) {
    errors.push('Missing required top-level version: 1.');
  }

  if (!isObject(config.hooks)) {
    errors.push('Missing required top-level hooks object.');
  }

  for (const eventName of requiredHooks) {
    if (eventName in config) {
      errors.push(`Legacy top-level hook event "${eventName}" must be moved under hooks.${eventName}.`);
    }
  }

  if (!isObject(config.hooks)) {
    return errors;
  }

  for (const [eventName, entries] of Object.entries(config.hooks)) {

    if (!Array.isArray(entries)) {
      errors.push(`hooks.${eventName} must be an array.`);
      continue;
    }

    entries.forEach((entry, index) => {
      errors.push(...validateHookEntry(eventName, index, entry));
    });
  }

  return errors;
}

export function validateRepoHookConfig(config: unknown): string[] {
  const errors = validateHookConfig(config);

  if (!isObject(config) || !isObject(config.hooks)) {
    return errors;
  }

  for (const eventName of requiredHooks) {
    if (!(eventName in config.hooks)) {
      errors.push(`Missing hooks.${eventName}.`);
    }
  }

  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const config = JSON.parse(readFileSync(hookPath, 'utf8')) as unknown;
  const errors = validateRepoHookConfig(config);

  if (errors.length > 0) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else {
    console.log(`Validated official hook schema and repo baseline hooks: ${requiredHooks.join(', ')}.`);
  }
}
