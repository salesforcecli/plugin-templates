import { globSync } from 'node:fs';
import { cp, mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join, resolve, sep } from 'node:path';

const require = createRequire(import.meta.url);
const { build } = require(process.env.SF_ESBUILD_PATH ?? 'esbuild');
const commands = globSync('lib/commands/**/*.js').sort();
if (commands.length === 0) throw new Error('Expected compiled commands in lib/commands');
const templatesLib = join(dirname(require.resolve('@salesforce/templates/package.json')), 'lib');

const { metafile, outputFiles } = await build({
  entryPoints: ['lib/index.js', ...commands],
  outbase: 'lib',
  outdir: 'lib',
  chunkNames: 'bundle/[name]-[hash]',
  bundle: true,
  splitting: true,
  platform: 'node',
  target: 'node22',
  format: 'esm',
  minify: true,
  keepNames: true,
  external: ['@salesforce/core', '@salesforce/sf-plugins-core'],
  banner: {
    js: "import { createRequire as bundleCreateRequire } from 'node:module'; const require = bundleCreateRequire(import.meta.url);",
  },
  allowOverwrite: true,
  metafile: true,
  write: false,
});
// The generator looks for ../templates relative to its shared chunk in lib/bundle.
await cp(join(templatesLib, 'templates'), 'lib/templates', { recursive: true });
const bundledPackages = new Set();
for (const input of Object.keys(metafile.inputs)) {
  const path = resolve(input).split(sep).join('/');
  const matches = [...path.matchAll(/(?<=\/)node_modules\/(?:@[^/]+\/)?[^/]+\//g)];
  const match = matches.at(-1);
  if (match) bundledPackages.add(path.slice(0, match.index + match[0].length));
}
for (const packageDir of bundledPackages) {
  const { name, version } = require(join(packageDir, 'package.json'));
  const notices = globSync('{LICENSE,LICENCE,COPYING,NOTICE}*', { cwd: packageDir });
  if (!notices.length) continue;
  const destination = join('lib/bundle/licenses', `${name}@${version}`);
  await mkdir(destination, { recursive: true });
  for (const file of notices) await cp(join(packageDir, file), join(destination, file));
}
for (const { path, contents } of outputFiles) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, contents);
}
console.log(JSON.stringify({ inlinedDependencies: ['@salesforce/templates'] }));
