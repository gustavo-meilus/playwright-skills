import { existsSync, readFileSync, readdirSync } from 'node:fs';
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

  return {
    errors,
    warnings,
    validatedCount: required.length - missing.length
  };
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
