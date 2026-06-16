import { readFileSync, statSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const REQUIRED_FIELDS = ['type', 'category', 'pages', 'components', 'info', 'coverage'] as const;

export type AnnotationFinding = {
  file: string;
  line: number;
  testTitle: string;
  message: string;
};

export function validatePlaywrightAnnotations(file: string, source: string): AnnotationFinding[] {
  const findings: AnnotationFinding[] = [];
  const testPattern = /\btest(?:\.[a-zA-Z]+)?\s*\(\s*(['"`])([^'"`]+)\1/g;
  let match: RegExpExecArray | null;

  while ((match = testPattern.exec(source)) !== null) {
    const title = match[2] ?? '<unknown>';
    const line = source.slice(0, match.index).split(/\r?\n/).length;
    const nextTest = source.slice(testPattern.lastIndex).search(/\btest(?:\.[a-zA-Z]+)?\s*\(\s*(['"`])/);
    const end = nextTest === -1 ? source.length : testPattern.lastIndex + nextTest;
    const block = source.slice(match.index, end);

    if (!/\bannotation\s*:/.test(block)) {
      findings.push({
        file,
        line,
        testTitle: title,
        message: 'Missing annotation metadata.'
      });
      continue;
    }

    const presentFields = new Set(
      [...block.matchAll(/\btype\s*:\s*['"]([^'"]+)['"]/g)].map((fieldMatch) => fieldMatch[1])
    );
    const missing = REQUIRED_FIELDS.filter((field) => !presentFields.has(field));

    if (missing.length > 0) {
      findings.push({
        file,
        line,
        testTitle: title,
        message: `Missing annotation fields: ${missing.join(', ')}.`
      });
    }
  }

  return findings;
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
  const findings = files.flatMap((file) => validatePlaywrightAnnotations(file, readFileSync(file, 'utf8')));

  for (const finding of findings) {
    console.error(`${finding.file}:${finding.line} ${finding.testTitle}: ${finding.message}`);
  }

  return findings.length === 0 ? 0 : 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  process.exitCode = runCli();
}
