import { pathToFileURL } from 'node:url';

const BANNER =
  'Local Cornerstone Playwright Copilot ecosystem active. Use .github/agents and .github/skills.';

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.stdout.write(JSON.stringify({ additionalContext: BANNER }));
  process.exit(0);
}
