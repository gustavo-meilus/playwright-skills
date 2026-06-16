import { pathToFileURL } from 'node:url';

// userPromptSubmitted output is ignored by Copilot CLI; this hook is notification-only.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exit(0);
}
