import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { scanForUnsafeWaits } from '../guards/detect-networkidle-sleeps.js';
import { scanForFixmeOnlyHealing } from '../guards/detect-fixme-only-healing.js';
import { validatePlaywrightAnnotations } from '../annotation/validate-pw-annotations.js';
import { readStdin, parseHookPayload } from './io.js';

const SPEC_PATH = /([^\s'"`]+\.(?:spec|test)\.[cm]?[jt]sx?)/;

export function collectGuardFindings(file: string, source: string): string[] {
  const waits = scanForUnsafeWaits(file, source).map((f) => `${f.file}:${f.line} ${f.rule}: ${f.message}`);
  const healing = scanForFixmeOnlyHealing(file, source).map((f) => `${f.file}:${f.line} ${f.rule}: ${f.message}`);
  const annotations = validatePlaywrightAnnotations(file, source).map(
    (f) => `${f.file}:${f.line} ${f.testTitle}: ${f.message}`
  );
  return [...waits, ...healing, ...annotations];
}

export function extractSpecPath(payload: unknown): string | undefined {
  const args = (payload as { toolArgs?: unknown })?.toolArgs;
  const serialized = typeof args === 'string' ? args : JSON.stringify(args ?? '');
  const match = SPEC_PATH.exec(serialized);
  return match?.[1];
}

async function run(): Promise<void> {
  try {
    const payload = parseHookPayload(await readStdin());
    const specPath = extractSpecPath(payload);

    if (specPath) {
      const findings = collectGuardFindings(specPath, readFileSync(specPath, 'utf8'));
      if (findings.length > 0) {
        process.stdout.write(
          JSON.stringify({ additionalContext: `Playwright guard findings:\n${findings.join('\n')}` })
        );
      }
    }
  } catch {
    // advisory hook: never block on error
  }

  process.exit(0);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  void run();
}
