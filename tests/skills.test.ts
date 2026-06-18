import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { describe, expect, it } from 'vitest';
import {
  REQUIRED_SKILLS,
  SOURCE_ADAPTED_SKILLS,
  parseSkillMarkdown,
  validateSkillInventory
} from '../scripts/copilot/validate-skills.js';

describe('Copilot skill inventory validation', () => {
  it('tracks the full required Playwright skill inventory', () => {
    expect(REQUIRED_SKILLS).toEqual([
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
    ]);
  });

  it('keeps the exact 10 upstream playwright-cli reference snapshots separate from local guidance', () => {
    const upstreamDir = '.github/skills/playwright-cli/upstream-references';
    const localDir = '.github/skills/playwright-cli/local-references';

    expect(existsSync(upstreamDir)).toBe(true);
    expect(readdirSync(upstreamDir).sort()).toEqual([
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
    ]);

    expect(existsSync(localDir)).toBe(true);
    expect(readdirSync(localDir).sort()).toEqual(['README.md', 'running-code.md', 'video-recording.md']);
  });

  it('does not teach prohibited waits in local Playwright CLI guidance', () => {
    const referencesRoot = '.github/skills/playwright-cli/local-references';
    const content = readdirSync(referencesRoot)
      .map((file) => readFileSync(join(referencesRoot, file), 'utf8'))
      .join('\n');

    expect(content).not.toContain("waitForLoadState('networkidle')");
    expect(content).not.toContain('waitForLoadState("networkidle")');
    expect(content).not.toContain('page.waitForTimeout');
  });

  it('teaches safe auth-state handling in local Playwright CLI guidance', () => {
    const runningCode = readFileSync(
      '.github/skills/playwright-cli/local-references/running-code.md',
      'utf8'
    );

    expect(runningCode).toContain('Auth State Safety');
    expect(runningCode).toContain('Do not commit session-bearing storage state');
    expect(runningCode).toContain('safe fixture account');
    expect(runningCode).toContain('tmp/playwright-auth');
  });

  it('parses official Copilot skill frontmatter fields', () => {
    const parsed = parseSkillMarkdown([
      '---',
      'name: playwright-brainstorming',
      'description: Use before designing Playwright skills, agents, or test workflows.',
      '---',
      '',
      '# Playwright Brainstorming',
      '',
      'Source adaptation: Copied from Superpowers brainstorming and adapted for this repo.'
    ].join('\n'));

    expect(parsed.frontmatter.name).toBe('playwright-brainstorming');
    expect(parsed.frontmatter.description).toContain('Playwright');
    expect(parsed.body).toContain('Source adaptation');
  });

  it('reports invalid frontmatter and missing source adaptation notes', () => {
    const root = mkdirSkillFixture({
      'playwright-brainstorming': [
        '---',
        'name: brainstorming',
        'description:',
        '---',
        '',
        '# Generic Brainstorming'
      ].join('\n')
    });

    const result = validateSkillInventory(root, ['playwright-brainstorming'], ['playwright-brainstorming']);

    expect(result.errors).toContain('playwright-brainstorming: frontmatter name must match directory.');
    expect(result.errors).toContain('playwright-brainstorming: frontmatter description is required.');
    expect(result.errors).toContain('playwright-brainstorming: source-adapted skills must include a Source adaptation note.');
  });

  it('accepts the repository skill inventory after implementation', () => {
    const result = validateSkillInventory('.github/skills', REQUIRED_SKILLS, SOURCE_ADAPTED_SKILLS);

    expect(result.errors).toEqual([]);
  });
});

function mkdirSkillFixture(skills: Record<string, string>) {
  const root = join(tmpdir(), `playwright-skills-${Date.now()}-${Math.random().toString(16).slice(2)}`);

  for (const [skill, content] of Object.entries(skills)) {
    const dir = join(root, skill);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'SKILL.md'), content);
  }

  return root;
}
