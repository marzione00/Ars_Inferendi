import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import {
  mkdirSync,
  writeFileSync,
  readFileSync,
  existsSync,
  mkdtempSync,
  renameSync,
  rmSync,
  lstatSync,
  readdirSync,
} from 'node:fs';
import assert from 'node:assert/strict';
import { resourceRevision, versionResources } from './risorse.mjs';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const [language, dir, revision = resourceRevision()] = process.argv.slice(2);
assert.match(revision, /^[a-f0-9]{16}$/);
if (language) {
  // Un processo per lingua impedisce che i moduli in cache mescolino le edizioni.
  assert.ok(['it', 'en'].includes(language) && /^\.site-[a-zA-Z0-9]+$/.test(dir));
  globalThis.document = { documentElement: { lang: language } };
  const { render } = await import('./libro/edizione.mjs');
  for (const [name, source] of render()) {
    const file = join(dir, name);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, versionResources(name, source, revision), { flag: 'wx' });
  }
} else {
  const target = 'dist',
    stage = mkdtempSync('.site-');
  function copy(file) {
    const info = lstatSync(file);
    if (info.isDirectory()) {
      for (const name of readdirSync(file)) {
        assert.ok(!name.startsWith('.'), name);
        copy(join(file, name));
      }
    } else {
      assert.ok(info.isFile() && !info.isSymbolicLink(), file);
      mkdirSync(join(stage, dirname(file)), { recursive: true });
      const data = /\.(html|js)$/.test(file)
        ? versionResources(file, readFileSync(file, 'utf8'), revision)
        : readFileSync(file);
      writeFileSync(join(stage, file), data, { flag: 'wx' });
    }
  }
  try {
    for (const name of ['assets', 'docs', 'LICENSE', 'CITATION.cff', 'index.html', 'en/index.html'])
      copy(name);
    for (const name of readdirSync('informazione').filter((n) => /\.(css|js)$/.test(n)))
      copy(join('informazione', name));
    const { theoryModule } = await import('./libro/teoria.mjs');
    writeFileSync(join(stage, 'assets/teoria.js'), theoryModule(), { flag: 'wx' });
    for (const lang of ['it', 'en'])
      execFileSync(process.execPath, [fileURLToPath(import.meta.url), lang, stage, revision], {
        stdio: 'inherit',
      });
    // Conserviamo la distribuzione precedente se la compilazione di una lingua fallisce.
    if (existsSync(target)) {
      assert.ok(
        lstatSync(target).isDirectory() && existsSync(join(target, 'index.html')),
        'Destinazione inattesa',
      );
      rmSync(target, { recursive: true });
    }
    renameSync(stage, target);
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}
