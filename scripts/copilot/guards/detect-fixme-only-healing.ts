import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { GuardFinding } from './detect-networkidle-sleeps.js';

export function scanForFixmeOnlyHealing(file: string, source: string): GuardFinding[] {
  return source.split(/\r?\n/).flatMap((text, index) => {
    const line = index + 1;
    const findings: GuardFinding[] = [];

    if (/\btest\.skip\s*\(/.test(text)) {
      findings.push({
        file,
        line,
        rule: 'test.skip',
        message: 'Do not heal failing tests by skipping them.'
      });
    }

    if (/\btest\.fixme\s*\(/.test(text)) {
      findings.push({
        file,
        line,
        rule: 'test.fixme',
        message: 'Do not mark failures fixme without explicit human approval.'
      });
    }

    return findings;
  });
}

function listSpecFiles(path: string): string[] {
  const stat = statSync(path);
  if (stat.isFile()) return [path];
  return readdirSync(path).flatMap((entry) => {
    const fullPath = join(path, entry);
    const entryStat = statSync(fullPath);
    if (entryStat.isDirectory()) return listSpecFiles(fullPath);
    return /\.(spec|test)\.[cm]?[jt]sx?$/.test(entry) ? [fullPath] : [];
  });
}

function runCli(): number {
  const targets = process.argv.slice(2);
  const files = (targets.length ? targets : ['tests']).flatMap(listSpecFiles);
  const findings = files.flatMap((file) => scanForFixmeOnlyHealing(file, readFileSync(file, 'utf8')));

  for (const finding of findings) {
    console.error(`${finding.file}:${finding.line} ${finding.rule}: ${finding.message}`);
  }

  return findings.length === 0 ? 0 : 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  process.exitCode = runCli();
}
