import { pathToFileURL } from 'node:url';
import { scanForUnsafeWaits } from '../guards/detect-networkidle-sleeps.js';
import { scanForFixmeOnlyHealing } from '../guards/detect-fixme-only-healing.js';
import { readStdin, parseHookPayload } from './io.js';

export type PreToolDecision = {
  permissionDecision: 'allow' | 'deny';
  permissionDecisionReason?: string;
};

const SPEC_PATH = /\.(spec|test)\.[cm]?[jt]sx?/;

export function decidePreToolUse(payload: unknown): PreToolDecision {
  try {
    const args = (payload as { toolArgs?: unknown })?.toolArgs;
    const serialized = typeof args === 'string' ? args : JSON.stringify(args ?? '');

    if (!SPEC_PATH.test(serialized)) {
      return { permissionDecision: 'allow' };
    }

    const findings = [
      ...scanForUnsafeWaits('toolArgs', serialized),
      ...scanForFixmeOnlyHealing('toolArgs', serialized)
    ];

    if (findings.length === 0) {
      return { permissionDecision: 'allow' };
    }

    const reason = findings.map((finding) => `${finding.rule}: ${finding.message}`).join(' ');
    return { permissionDecision: 'deny', permissionDecisionReason: reason };
  } catch {
    return { permissionDecision: 'allow' };
  }
}

async function run(): Promise<void> {
  const decision = decidePreToolUse(parseHookPayload(await readStdin()));
  process.stdout.write(JSON.stringify(decision));
  process.exit(decision.permissionDecision === 'deny' ? 2 : 0);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  void run();
}
