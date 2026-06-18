import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const REQUIRED_SKILLS = [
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
  'playwright-verification-before-completion',
  'playwright-zoom-out',
  'playwright-systematic-debugging',
  'playwright-tdd',
  'playwright-test-architecture-review',
  'playwright-handoff',
  'playwright-prd',
  'playwright-issue-slicing',
  'playwright-brainstorming',
  'playwright-writing-plans',
  'playwright-subagent-driven-development',
  'playwright-test-driven-development',
  'playwright-requesting-code-review',
  'playwright-receiving-code-review',
  'playwright-executing-plans',
  'playwright-annotation-quality-review',
  'playwright-cli'
];

export const SOURCE_ADAPTED_SKILLS = [
  'playwright-zoom-out',
  'playwright-systematic-debugging',
  'playwright-tdd',
  'playwright-test-architecture-review',
  'playwright-handoff',
  'playwright-prd',
  'playwright-issue-slicing',
  'playwright-brainstorming',
  'playwright-writing-plans',
  'playwright-subagent-driven-development',
  'playwright-test-driven-development',
  'playwright-requesting-code-review',
  'playwright-receiving-code-review',
  'playwright-executing-plans',
  'playwright-verification-before-completion',
  'playwright-cli'
];

const PLAYWRIGHT_CLI_UPSTREAM_REFERENCES = [
  'element-attributes.md',
  'playwright-tests.md',
  'request-mocking.md',
  'running-code.md',
  'session-management.md',
  'spec-driven-testing.md',
  'storage-state.md',
  'test-generation.md',
  'tracing.md',
  'video-recording.md'
];

const PLAYWRIGHT_CLI_LOCAL_REFERENCES = ['README.md', 'running-code.md', 'video-recording.md'];

type Frontmatter = {
  name?: string;
  description?: string;
};

export type SkillMarkdown = {
  frontmatter: Frontmatter;
  body: string;
};

export type SkillInventoryResult = {
  errors: string[];
  warnings: string[];
  validatedCount: number;
};

export function parseSkillMarkdown(content: string): SkillMarkdown {
  const normalized = content.replace(/\r\n/g, '\n');

  if (!normalized.startsWith('---\n')) {
    return { frontmatter: {}, body: normalized };
  }

  const end = normalized.indexOf('\n---\n', 4);

  if (end === -1) {
    return { frontmatter: {}, body: normalized };
  }

  const frontmatterBlock = normalized.slice(4, end);
  const body = normalized.slice(end + '\n---\n'.length);
  const frontmatter: Frontmatter = {};

  for (const line of frontmatterBlock.split('\n')) {
    const separator = line.indexOf(':');

    if (separator === -1) {
      continue;
    }

    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim().replace(/^['"]|['"]$/g, '');

    if (key === 'name' || key === 'description') {
      frontmatter[key] = value;
    }
  }

  return { frontmatter, body };
}

export function validateSkillInventory(
  root = '.github/skills',
  required = REQUIRED_SKILLS,
  sourceAdapted = SOURCE_ADAPTED_SKILLS
): SkillInventoryResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const missing = required.filter((skill) => !existsSync(join(root, skill, 'SKILL.md')));
  const extra = existsSync(root) ? readdirSync(root).filter((entry) => !required.includes(entry)) : [];

  for (const skill of missing) {
    errors.push(`Missing skill: ${skill}`);
  }

  for (const skill of extra) {
    warnings.push(`Extra skill directory: ${skill}`);
  }

  for (const skill of required.filter((entry) => !missing.includes(entry))) {
    const skillPath = join(root, skill, 'SKILL.md');
    const parsed = parseSkillMarkdown(readFileSync(skillPath, 'utf8'));

    if (parsed.frontmatter.name !== skill) {
      errors.push(`${skill}: frontmatter name must match directory.`);
    }

    if (!parsed.frontmatter.description) {
      errors.push(`${skill}: frontmatter description is required.`);
    }

    if (sourceAdapted.includes(skill) && !parsed.body.includes('Source adaptation:')) {
      errors.push(`${skill}: source-adapted skills must include a Source adaptation note.`);
    }
  }

  if (required.includes('playwright-cli') && !missing.includes('playwright-cli')) {
    validatePlaywrightCliReferences(root, errors);
  }

  return {
    errors,
    warnings,
    validatedCount: required.length - missing.length
  };
}

function validatePlaywrightCliReferences(root: string, errors: string[]) {
  const skillRoot = join(root, 'playwright-cli');
  const upstreamRoot = join(skillRoot, 'upstream-references');
  const localRoot = join(skillRoot, 'local-references');

  if (!existsSync(upstreamRoot)) {
    errors.push('playwright-cli: missing upstream-references directory.');
    return;
  }

  if (!statSync(upstreamRoot).isDirectory()) {
    errors.push('playwright-cli: upstream-references must be a directory.');
    return;
  }

  if (!existsSync(localRoot)) {
    errors.push('playwright-cli: missing local-references directory.');
    return;
  }

  if (!statSync(localRoot).isDirectory()) {
    errors.push('playwright-cli: local-references must be a directory.');
    return;
  }

  const upstreamFiles = readdirSync(upstreamRoot).sort();
  const localFiles = readdirSync(localRoot).sort();

  if (JSON.stringify(upstreamFiles) !== JSON.stringify(PLAYWRIGHT_CLI_UPSTREAM_REFERENCES)) {
    errors.push('playwright-cli: upstream-references must contain the exact 10 upstream files.');
  }

  for (const file of PLAYWRIGHT_CLI_UPSTREAM_REFERENCES) {
    const path = join(upstreamRoot, file);

    if (existsSync(path) && !statSync(path).isFile()) {
      errors.push(`playwright-cli: upstream reference must be a file: ${file}.`);
    }
  }

  if (JSON.stringify(localFiles) !== JSON.stringify(PLAYWRIGHT_CLI_LOCAL_REFERENCES)) {
    errors.push('playwright-cli: local-references must contain README.md, running-code.md, and video-recording.md.');
  }

  const readableLocalFiles = PLAYWRIGHT_CLI_LOCAL_REFERENCES.filter((file) => {
    const path = join(localRoot, file);

    if (!existsSync(path)) {
      return false;
    }

    if (!statSync(path).isFile()) {
      errors.push(`playwright-cli: local reference must be a file: ${file}.`);
      return false;
    }

    return true;
  });

  const localContent = readableLocalFiles.map((file) => readFileSync(join(localRoot, file), 'utf8')).join('\n');

  for (const prohibited of [
    "waitForLoadState('networkidle')",
    'waitForLoadState("networkidle")',
    'page.waitForTimeout'
  ]) {
    if (localContent.includes(prohibited)) {
      errors.push(`playwright-cli: local-references must not contain ${prohibited}.`);
    }
  }

  const runningCode = readableLocalFiles.includes('running-code.md')
    ? readFileSync(join(localRoot, 'running-code.md'), 'utf8')
    : '';

  for (const required of [
    'Auth State Safety',
    'Do not commit session-bearing storage state',
    'safe fixture account',
    'tmp/playwright-auth'
  ]) {
    if (!runningCode.includes(required)) {
      errors.push(`playwright-cli: local running-code.md must include auth safety text: ${required}.`);
    }
  }
}

function runCli() {
  const result = validateSkillInventory();

  for (const error of result.errors) {
    console.error(error);
  }

  for (const warning of result.warnings) {
    console.warn(warning);
  }

  if (result.errors.length > 0) {
    process.exitCode = 1;
    return;
  }

  console.log(`Validated ${result.validatedCount} skills.`);
}

const currentFile = fileURLToPath(import.meta.url);

if (basename(process.argv[1] ?? '') === basename(currentFile)) {
  runCli();
}
