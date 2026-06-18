import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const CANONICAL_POLICY_FILES = [
  'skills/playwright/SKILL.md',
  'skills/playwright-review/SKILL.md',
  'CORE_RULES.md',
  'TEAM_PRACTICES.md',
  'EXCEPTIONS.md',
  'SCHEMA.md',
  'PROJECTION_CONTRACT.md',
  'VERSIONING.md'
];

export type PolicySnapshot = {
  sourcePackageVersion: string;
  sourceChecksums: Record<string, string>;
  generatedAt: string;
  projectionTool: string;
};

export type PolicyValidationOptions = {
  policyRoot?: string;
  generatedRoot?: string;
  generatedAt?: string;
  currentDate?: string;
};

export type PolicyValidationResult = {
  errors: string[];
  warnings: string[];
};

function currentUtcDate() {
  return new Date().toISOString().slice(0, 10);
}

export function buildPolicySnapshot(
  policyRoot = 'skills/playwright-policy',
  generatedAt = new Date().toISOString()
): PolicySnapshot {
  const packageJson = JSON.parse(readFileSync(join(policyRoot, 'package.json'), 'utf8')) as { version?: string };
  const sourceChecksums: Record<string, string> = {};

  for (const file of CANONICAL_POLICY_FILES) {
    const content = readFileSync(join(policyRoot, file), 'utf8');
    sourceChecksums[file] = sha256(content);
  }

  return {
    sourcePackageVersion: packageJson.version ?? '0.0.0',
    sourceChecksums,
    generatedAt,
    projectionTool: 'scripts/copilot/playwright-policy/project-policy.ts'
  };
}

export function buildAdapterSnapshot(snapshot: PolicySnapshot, targetHost: 'agents' | 'github-copilot'): string {
  const metadata = [
    '---',
    `sourcePackageVersion: ${snapshot.sourcePackageVersion}`,
    `generatedAt: ${snapshot.generatedAt}`,
    `targetHost: ${targetHost}`,
    `projectionTool: ${snapshot.projectionTool}`,
    'sourceChecksums:'
  ];

  for (const file of CANONICAL_POLICY_FILES) {
    metadata.push(`  ${file}: ${snapshot.sourceChecksums[file]}`);
  }

  metadata.push('---');

  return [
    ...metadata,
    '',
    '# Playwright Policy Adapter Snapshot',
    '',
    'Generated from `skills/playwright-policy`. Do not hand edit; update canonical files and regenerate.',
    '',
    '## Playwright Policy Authoring Rules',
    '',
    '- Test user-observable behavior and meaningful system boundaries.',
    '- Keep tests isolated and independently runnable.',
    '- Prefer resilient Playwright locators in this order: role, label/text/placeholder/alt/title, configured test id, scoped CSS, XPath by exception only.',
    '- Use web-first locator assertions for UI state.',
    '- Treat authentication state and artifacts as security-sensitive. Do not commit session-bearing storage state or sensitive auth artifacts.',
    '- Prefer local locators and minimal helpers over POM or POM-equivalent indirection.',
    '',
    '## Official Core Rules',
    '',
    '- `CORE_RULES.md` contains checksum-tracked `PW-CORE-*` records for official Playwright guidance.',
    '- Consumer validation warns when official-doc freshness metadata is older than 90 days.',
    '',
    '## Playwright Policy Review Rules',
    '',
    '- Review changed tests, fixtures, helpers, auth setup, Playwright config, and CI-relevant settings.',
    '- Emit structured findings with severity, source, location, problem, replacement, and exceptionRule.',
    '- Fail PR review only on blockers.',
    '- Convert legacy non-diff findings into audit or debt candidates.',
    '',
    '## Drift Contract',
    '',
    '- Adapter drift is a blocker.',
    '- Missing source package version, target host, checksum metadata, or mandatory policy sections is a blocker.',
    '- Canonical policy files are authoritative over generated adapters.',
    ''
  ].join('\n');
}

export function validatePolicyPack(options: PolicyValidationOptions = {}): PolicyValidationResult {
  const policyRoot = options.policyRoot ?? 'skills/playwright-policy';
  const generatedRoot = options.generatedRoot ?? 'generated/playwright-policy';
  const generatedAt = options.generatedAt ?? '2026-06-18T00:00:00.000Z';
  const currentDate = options.currentDate ?? currentUtcDate();
  const errors: string[] = [];
  const warnings: string[] = [];

  for (const file of CANONICAL_POLICY_FILES) {
    if (!existsSync(join(policyRoot, file))) {
      errors.push(`Missing canonical policy file: ${file}`);
    }
  }

  if (!existsSync(join(policyRoot, 'package.json'))) {
    errors.push('Missing policy package metadata: package.json');
  }

  if (errors.length > 0) {
    return { errors, warnings };
  }

  const exceptionsContent = readFileSync(join(policyRoot, 'EXCEPTIONS.md'), 'utf8');
  const activeExceptions = parseActiveExceptionIds(exceptionsContent);
  const allContent = readPolicyTree(policyRoot).replace(exceptionsContent, '');
  const referencedExceptions = extractIds(stripFencedCodeBlocks(allContent), /PW-EX-\d{3}/g);
  const undefinedExceptions = [...referencedExceptions].filter((id) => !activeExceptions.has(id));

  if (undefinedExceptions.length > 0) {
    errors.push(
      `EXCEPTIONS.md must define active records for referenced PW-EX-* ids: ${undefinedExceptions.sort().join(', ')}.`
    );
  }

  const coreRulesContent = readFileSync(join(policyRoot, 'CORE_RULES.md'), 'utf8');
  const coreRuleMetadataErrors = validateCoreRuleMetadata(coreRulesContent);

  for (const error of coreRuleMetadataErrors) {
    errors.push(error);
  }

  if (hasStaleCoreRules(coreRulesContent, currentDate)) {
    warnings.push('CORE_RULES.md has stale PW-CORE-* freshness metadata.');
  }

  const schemaContent = readFileSync(join(policyRoot, 'SCHEMA.md'), 'utf8');

  for (const required of ['PW-CORE-*', 'PW-BP-*', 'PW-PIT-*', 'PW-EX-*']) {
    if (!schemaContent.includes(required)) {
      errors.push(`SCHEMA.md must document ${required}.`);
    }
  }

  const snapshot = buildPolicySnapshot(policyRoot, generatedAt);
  const adapterChecks = [
    { path: join(generatedRoot, 'AGENTS.md'), expected: buildAdapterSnapshot(snapshot, 'agents') },
    {
      path: join(generatedRoot, 'github-copilot-instructions.md'),
      expected: buildAdapterSnapshot(snapshot, 'github-copilot')
    }
  ];

  for (const adapter of adapterChecks) {
    if (!existsSync(adapter.path)) {
      errors.push(`Missing generated adapter: ${normalizePath(adapter.path)}`);
      continue;
    }

    const actual = readFileSync(adapter.path, 'utf8').replace(/\r\n/g, '\n');

    if (actual !== adapter.expected) {
      errors.push(`${normalizePath(adapter.path)} has adapter drift.`);
    }
  }

  return { errors, warnings };
}

function sha256(content: string) {
  return createHash('sha256').update(content.replace(/\r\n/g, '\n')).digest('hex');
}

function extractIds(content: string, pattern: RegExp) {
  return new Set(content.match(pattern) ?? []);
}

function readPolicyTree(policyRoot: string) {
  return CANONICAL_POLICY_FILES.map((file) => readFileSync(join(policyRoot, file), 'utf8')).join('\n');
}

function stripFencedCodeBlocks(content: string) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const kept: string[] = [];
  let closingFence: string | null = null;

  for (const line of lines) {
    const fence = line.match(/^(\s*)(`{3,}|~{3,})/);

    if (closingFence) {
      if (line.trimStart().startsWith(closingFence)) {
        closingFence = null;
      }

      continue;
    }

    if (fence) {
      closingFence = fence[2];
      continue;
    }

    kept.push(line);
  }

  return kept.join('\n');
}

function parseActiveExceptionIds(content: string) {
  const visible = stripContainerFencedBlocks(content);
  const records = visible.split(/^##\s+(PW-EX-\d{3})\b/gm);
  const active = new Set<string>();

  for (let index = 1; index < records.length; index += 2) {
    const id = records[index];
    const body = records[index + 1] ?? '';

    if (/^\s*status:\s*active\s*$/m.test(body)) {
      active.add(id);
    }
  }

  return active;
}

function stripContainerFencedBlocks(content: string) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const kept: string[] = [];
  let closingFence: string | null = null;

  for (const line of lines) {
    const fence = line.match(/^(`{4,}|~{4,})/);

    if (closingFence) {
      if (line.startsWith(closingFence)) {
        closingFence = null;
      }

      continue;
    }

    if (fence) {
      closingFence = fence[1];
      continue;
    }

    kept.push(line);
  }

  return kept.join('\n');
}

function validateCoreRuleMetadata(content: string) {
  const errors: string[] = [];
  const records = content.split(/^## PW-CORE-/gm).slice(1);
  const requiredFields = [
    'id:',
    'type: core',
    'severity: blocker',
    'sourceUrl:',
    'sourceSection:',
    'lastReviewed:',
    'docVersionOrDateObserved:',
    'rationale:'
  ];

  for (const record of records) {
    const id = `PW-CORE-${record.split(/\s/)[0]}`;

    for (const field of requiredFields) {
      if (!record.includes(field)) {
        errors.push(`CORE_RULES.md ${id} missing ${field}`);
      }
    }
  }

  if (records.length === 0) {
    errors.push('CORE_RULES.md must define at least one PW-CORE-* record.');
  }

  return errors;
}

function hasStaleCoreRules(content: string, currentDate: string) {
  const current = new Date(`${currentDate}T00:00:00.000Z`).getTime();
  const reviewedDates = [...content.matchAll(/lastReviewed:\s*(\d{4}-\d{2}-\d{2})/g)].map((match) => match[1]);

  return reviewedDates.some((date) => {
    const reviewed = new Date(`${date}T00:00:00.000Z`).getTime();
    const ageInDays = Math.floor((current - reviewed) / 86_400_000);

    return ageInDays > 90;
  });
}

function normalizePath(path: string) {
  return path.replace(/\\/g, '/');
}
