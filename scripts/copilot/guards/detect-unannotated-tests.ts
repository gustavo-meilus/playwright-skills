export { validatePlaywrightAnnotations } from '../annotation/validate-pw-annotations.js';

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { validatePlaywrightAnnotations } from '../annotation/validate-pw-annotations.js';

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
  const findings = files.flatMap((file) => validatePlaywrightAnnotations(file, readFileSync(file, 'utf8')));

  for (const finding of findings) {
    console.error(`${finding.file}:${finding.line} ${finding.testTitle}: ${finding.message}`);
  }

  return findings.length === 0 ? 0 : 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  process.exitCode = runCli();
}
