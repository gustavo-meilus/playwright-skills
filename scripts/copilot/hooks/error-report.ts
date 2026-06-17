import { pathToFileURL } from 'node:url';

// errorOccurred notification hook; non-blocking.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exit(0);
}
