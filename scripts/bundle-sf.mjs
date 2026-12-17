import { globSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname } from 'node:path';

const require = createRequire(import.meta.url);
const { build } = require(process.env.SF_ESBUILD_PATH ?? 'esbuild');
const commands = globSync('lib/commands/**/*.js').sort();
if (commands.length === 0) throw new Error('Expected compiled commands in lib/commands');

const { outputFiles } = await build({
  entryPoints: ['lib/index.js', ...commands],
  outbase: 'lib',
  outdir: 'lib',
  chunkNames: 'bundle/[name]-[hash]',
  bundle: true,
  splitting: true,
  platform: 'node',
  target: 'node22',
  format: 'esm',
  // Keep shared CLI libraries and @salesforce/templates (which reads adjacent assets) installed.
  packages: 'external',
  allowOverwrite: true,
  write: false,
});
for (const { path, contents } of outputFiles) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, contents);
}
console.log(JSON.stringify({ inlinedDependencies: [] }));
