import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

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

const target = process.argv[2] ?? 'tests';
const index = listSpecFiles(target).map((file) => ({
  file,
  tests: [...readFileSync(file, 'utf8').matchAll(/\btest(?:\.[a-zA-Z]+)?\s*\(\s*['"`]([^'"`]+)['"`]/g)].map((match) => match[1])
}));

console.log(JSON.stringify(index, null, 2));
