import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));

test('package.json: nome, versao e scripts essenciais', () => {
  const pkg = readJson('package.json');
  assert.equal(pkg.name, 'sos-jampa');
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
  assert.ok(pkg.scripts.start, 'script start');
  assert.ok(pkg.scripts.lint, 'script lint');
  assert.ok(pkg.dependencies.expo, 'expo');
  assert.ok(pkg.dependencies['react-native'], 'react-native');
});

test('app.json: expo config sem segredo service_role', () => {
  const raw = readFileSync('app.json', 'utf8');
  const app = JSON.parse(raw);
  assert.ok(app.expo, 'bloco expo');
  assert.ok(app.expo.slug, 'slug');
  assert.doesNotMatch(raw, /service_role/i);
});

test('estrutura minima do app existe', () => {
  for (const p of ['app', 'components', 'tsconfig.json', 'eslint.config.js']) {
    assert.ok(existsSync(p), p);
  }
});

test('nenhum segredo obvio nos arquivos de config', () => {
  for (const p of ['app.json', 'package.json']) {
    const raw = readFileSync(p, 'utf8');
    assert.doesNotMatch(raw, /-----BEGIN (RSA |EC )?PRIVATE KEY-----/);
    assert.doesNotMatch(raw, /ghp_[A-Za-z0-9]{30,}/);
  }
});
