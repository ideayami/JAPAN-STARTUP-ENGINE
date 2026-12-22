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
  assert.ok(meta.fetchedAt >= '2026-12-21');
  assert.ok(meta.count > 0 && meta.openCount > 0);
  const items = meta.chunks.flatMap((c) => JSON.parse(readFileSync(new URL(`../public/data/${c}`, import.meta.url), 'utf8')).items);
  assert.equal(items.length, meta.count);
  assert.ok(items.every((s) => s.title && s.url.startsWith('https://www.jgrants-portal.go.jp/')));
});
test('支援制度検索の絞り込み・並び替え・締切表示がある', () => {
  assert.match(main, /対象地域を選択/);
  assert.match(main, /締切が近い順/);
  assert.match(main, /締切まであと/);
  assert.match(main, /さらに表示/);
});
test('相談・メンター窓口があり投資勧誘を行わない明示がある', () => {
  assert.match(main, /相談・メンター窓口/);
  assert.match(main, /投資勧誘・金融取引の仲介は行いません/);
});
test('地域から支援制度への連携リンクがある', () => {
  assert.match(main, /#\/support\?area=/);
});

test('支援制度の実施機関・締切30日以内・CSV保存がある', () => {
  assert.match(main, /実施機関/);
  assert.match(main, /締切30日以内のみ/);
  assert.match(main, /絞り込み結果をCSVで保存（出典付き）/);
});

test('お気に入り保存とイベント・セミナー案内がある', () => {
  assert.match(main, /お気に入りのみ表示/);
  assert.match(main, /favorite-subsidies/);
  assert.match(main, /イベント・セミナー/);
  assert.match(main, /j-net21\.smrj\.go\.jp\/snavi2\/results\.php/);
  assert.match(main, /direct\.jfc\.go\.jp\/w112_SeminarApply/);
});

test('補助上限額フィルタ・条件クリア・事業計画自己点検がある', () => {
  assert.match(main, /補助上限額100万円以上/);
  assert.match(main, /補助上限額が未掲載の制度は除外/);
  assert.match(main, /条件をクリア/);
  assert.match(main, /事業計画の自己点検チェック/);
  assert.match(main, /plan-checks/);
  assert.match(main, /採択や事業成功を保証するものではありません/);
});
