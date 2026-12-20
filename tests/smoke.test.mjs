import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
test('非公開と未取得表示がある', () => {
  assert.match(main, /非公開/);
  assert.match(main, /未取得/);
});
test('公的情報源リンクがある', () => {
  assert.match(main, /chusho\.meti\.go\.jp/);
  assert.match(main, /jgrants/);
});
test('公開サイトにGit情報がない', () => {
  assert.doesNotMatch(main, /github/i);
});
test('補助金実データが収録されている', () => {
  const meta = JSON.parse(readFileSync(new URL('../public/data/subsidies.json', import.meta.url), 'utf8'));
  assert.equal(meta.fetchedAt, '2026-12-20');
  assert.ok(meta.count > 0 && meta.openCount > 0);
  const items = meta.chunks.flatMap((c) => JSON.parse(readFileSync(new URL(`../public/data/${c}`, import.meta.url), 'utf8')).items);
  assert.equal(items.length, meta.count);
  assert.ok(items.every((s) => s.title && s.url.startsWith('https://www.jgrants-portal.go.jp/')));
});
