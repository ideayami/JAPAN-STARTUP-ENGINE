import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];
const SUPPORT_TYPES = ['国の補助金','国の助成金','都道府県の支援制度','市区町村の支援制度','創業支援制度','設備投資支援','IT導入支援','研究開発支援','地域活性化支援','事業承継関連支援','雇用関連助成制度','創業融資情報'];

const SOURCES = [
  { name: '中小企業庁', url: 'https://www.chusho.meti.go.jp/', note: '創業・中小企業支援情報' },
  { name: 'J-Net21', url: 'https://j-net21.smrj.go.jp/', note: '中小企業・創業支援情報' },
  { name: '日本政策金融公庫', url: 'https://www.jfc.go.jp/', note: '創業融資・創業支援情報' },
  { name: 'jGrants', url: 'https://www.jgrants-portal.go.jp/', note: '補助金情報' },
];

interface Idea { title: string; problem: string; customer: string; value: string; status: string }

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">JAPAN STARTUP ENGINE</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/guide">起業ガイド</a>
        <a href="#/ideas">アイデア管理</a>
        <a href="#/plan">事業計画</a>
        <a href="#/support">支援制度</a>
        <a href="#/regions">地域別</a>
        <a href="#/data">実データ</a>
        <a href="#/sources">データソース</a>
        <a href="#/about">運用方針</a>
      </nav>
    </div>
  </header>
  <main id="page-root" class="site-main"></main>
  <footer class="site-footer">
    <p>JAPAN STARTUP ENGINE — 全国スタートアップ・起業支援ネットワーク</p>
    <p>開発・運用は完全無料です。アイデアは初期設定で非公開です。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '情報には出典、更新日、対象者、適用条件を表示します。投資や融資の実行、補助金の採択、事業成功を保証する表現は使用しません。');
}

function loadIdeas(): Idea[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('japan-startup-engine:ideas') ?? '[]') as Idea[];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function sourceCards(): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const source of SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '取得状況：公式ページへのリンク（自動取得は利用条件確認後に段階実装）'), link);
    grid.append(card);
  }
  return grid;
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', '日本全国の起業家・支援制度・メンターをつなぐ'), notice());
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['起業情報ポータル', '起業の始め方・手続き・資金調達の基礎', '#/guide'],
    ['起業アイデア管理', 'アイデアを非公開で整理（このブラウザ内）', '#/ideas'],
    ['事業計画作成支援', '事業計画を保存（このブラウザ内・非公開）', '#/plan'],
    ['補助金・助成金検索', '創業支援制度の分類', '#/support'],
    ['地域別起業情報', '47都道府県の起業情報', '#/regions'],
    ['データソース', '公的情報源と利用条件', '#/sources'],
  ];
  for (const [title, text, href] of cards) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '開く');
    link.href = href;
    card.append(el('h3', '', title), el('p', '', text), link);
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function renderGuide(): void {
  const page = el('section', '');
  page.append(el('h1', '', '起業情報ポータル'), notice());
  const topics = ['起業の始め方','個人事業主と法人の違い','法人設立の基本情報','開業手続き情報','事業計画の作り方','資金調達の基礎','補助金・助成金の基礎','税務・会計の基礎','社会保険・労務の基礎','知的財産・特許の基礎','契約・法務の基礎','マーケティングの基礎'];
  const grid = el('div', 'card-grid');
  for (const topic of topics) {
    const card = el('article', 'card');
    card.append(el('h3', '', topic), el('p', '', '詳細は公式情報で確認してください。'), el('p', 'meta', '出典：公的情報へのリンク（データソース参照）／更新日：未取得'));
    grid.append(card);
  }
  page.append(grid, sourceCards());
  root.replaceChildren(page);
}

function renderIdeas(): void {
  const page = el('section', '');
  page.append(el('h1', '', '起業アイデア管理'), notice(),
    el('p', '', 'アイデアはこのブラウザ内にのみ保存され、公開されません。機密情報の入力にはご注意ください。'));
  const key = 'japan-startup-engine:ideas';
  let items = loadIdeas();
  const card = el('div', 'card');
  const draw = () => {
    card.replaceChildren();
    if (!items.length) card.append(el('p', '', 'アイデアはまだありません。'));
    for (const item of items) {
      const row = el('div', 'row task-row');
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${item.title}」を削除しますか？`)) return;
        items = items.filter((x) => x !== item);
        localStorage.setItem(key, JSON.stringify(items));
        draw();
      });
      row.append(el('span', '', `${item.title}／課題：${item.problem || '未入力'}／顧客：${item.customer || '未入力'}／価値：${item.value || '未入力'}／状態：${item.status}（非公開）`), del);
      card.append(row);
    }
  };
  draw();
  const form = el('form', 'form');
  const title = el('input', 'input'); title.required = true; title.placeholder = 'アイデアタイトル';
  const problem = el('input', 'input'); problem.placeholder = '解決したい課題';
  const customer = el('input', 'input'); customer.placeholder = '想定顧客';
  const value = el('input', 'input'); value.placeholder = '提供する価値・収益化方法';
  const status = el('select', 'input');
  for (const s of ['アイデア段階','検証中','開発中','事業化準備中','事業化済み']) {
    const opt = el('option', '', s); opt.value = s; status.append(opt);
  }
  const add = el('button', 'button', '登録する（非公開）'); add.type = 'submit';
  form.append(title, problem, customer, value, status, add);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    items.unshift({ title: title.value.trim(), problem: problem.value.trim(), customer: customer.value.trim(), value: value.value.trim(), status: status.value });
    localStorage.setItem(key, JSON.stringify(items));
    draw();
    form.reset();
  });
  page.append(card, form);
  root.replaceChildren(page);
}

function renderPlan(): void {
  const page = el('section', '');
  page.append(el('h1', '', '事業計画作成支援'), notice(),
    el('p', '', '事業計画はこのブラウザ内にのみ保存され、一般公開されません。市場規模や収益予測は根拠データと仮説を区別して記載してください。'));
  const key = 'japan-startup-engine:plan';
  let saved = { summary: '', market: '', revenue: '', roadmap: '' };
  try { saved = { ...saved, ...(JSON.parse(localStorage.getItem(key) ?? '{}') as typeof saved) }; } catch { /* ignore */ }
  const form = el('form', 'form');
  const summary = el('input', 'input'); summary.placeholder = '事業概要・解決する課題'; summary.value = saved.summary;
  const market = el('input', 'input'); market.placeholder = '顧客・市場・競合'; market.value = saved.market;
  const revenue = el('input', 'input'); revenue.placeholder = 'ビジネスモデル・売上計画'; revenue.value = saved.revenue;
  const roadmap = el('input', 'input'); roadmap.placeholder = '開発計画・ロードマップ・KPI'; roadmap.value = saved.roadmap;
  const submit = el('button', 'button', '保存する（非公開）'); submit.type = 'submit';
  const message = el('p', 'meta', saved.summary ? '保存済みの事業計画を表示しています。' : '');
  form.append(summary, market, revenue, roadmap, submit, message);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    localStorage.setItem(key, JSON.stringify({ summary: summary.value.trim(), market: market.value.trim(), revenue: revenue.value.trim(), roadmap: roadmap.value.trim() }));
    message.textContent = '保存しました（このブラウザ内・非公開）。';
  });
  page.append(form);
  root.replaceChildren(page);
}

function renderSupport(): void {
  const page = el('section', '');
  page.append(el('h1', '', '補助金・助成金検索'), notice(),
    el('p', '', '制度の詳細・募集期間・申請方法は公式情報で確認してください。募集終了した制度を現行制度として表示しません。公的データの自動取得は利用条件確認後に段階実装します。'));
  const grid = el('div', 'card-grid');
  for (const type of SUPPORT_TYPES) {
    const card = el('article', 'card');
    card.append(el('h3', '', type), el('p', '', '制度情報：未取得（公式ページで確認）'));
    grid.append(card);
  }
  page.append(grid, sourceCards());
  root.replaceChildren(page);
}

function renderRegions(): void {
  const page = el('section', '');
  page.append(el('h1', '', '地域別起業情報'), notice());
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    for (const pref of PREFECTURES.filter((p) => p.includes(search.value.trim()))) {
      const card = el('article', 'card');
      card.append(el('h3', '', pref), el('p', '', '創業支援情報：未取得（自治体公式ページで確認）'));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
  root.replaceChildren(page);
}

function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・更新状況'), notice(),
    el('p', '', '中小企業庁、経済産業省、J-Net21、日本政策金融公庫、中小企業基盤整備機構、jGrants、gBizINFO、国税庁、e-Stat、自治体の創業支援制度を優先して調査します。無許可のスクレイピングは行いません。利用条件が確認できないデータは本番公開に使用しません。'),
    sourceCards());
  root.replaceChildren(page);
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージ・クレジットカード登録が必要な構成は採用しません。無料枠を超えた場合は処理を停止・制限します。'),
    el('p', '', 'AIは意思決定の補助に限定します。投資・融資・補助金採択・事業成功を保証せず、市場規模を根拠なく断定しません。未公開アイデアを無断公開しません。'),
    el('p', '', '投資勧誘や金融取引の仲介に該当しうる機能は、法的確認が完了するまで実装しません。'));
  root.replaceChildren(page);
}

// ---- 実データ（統計ダッシュボード e-Stat） ----
interface StatsIndicator { code: string; name: string; unit: string; stat: string; years: number[]; rows: Array<Array<number | null>> }
interface StatsData { source: string; sourceUrl: string; fetchedAt: string; license: string; note: string; prefectures: string[]; indicators: StatsIndicator[] }

async function renderData(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '実データ（公式統計）'), el('p', 'lead', '公式統計の実データを都道府県別・年次で表示します。値がない年・地域は「データなし」と表示し、0とは扱いません。'));
  const status = el('p', '', 'データを読み込んでいます…');
  page.append(status);
  root.replaceChildren(page);
  let data: StatsData;
  try {
    const res = await fetch('data/stats.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = (await res.json()) as StatsData;
  } catch {
    status.textContent = 'データの読み込みに失敗しました（未取得）。時間をおいて再読み込みしてください。';
    return;
  }
  const total = data.indicators.reduce((sum, ind) => sum + ind.rows.flat().filter((v) => v !== null).length, 0);
  status.textContent = `出典：${data.source}（${data.sourceUrl}）／取得日：${data.fetchedAt}／利用条件：${data.license}／収録：${data.indicators.length}指標・${total.toLocaleString()}件。${data.note}`;
  const indSelect = el('select', 'input');
  indSelect.setAttribute('aria-label', '指標を選択');
  data.indicators.forEach((ind, i) => {
    const opt = el('option', '', `${ind.name}（${ind.unit}）`);
    opt.value = String(i);
    indSelect.append(opt);
  });
  const prefSelect = el('select', 'input');
  prefSelect.setAttribute('aria-label', '都道府県を選択');
  data.prefectures.forEach((pref, i) => {
    const opt = el('option', '', pref);
    opt.value = String(i);
    prefSelect.append(opt);
  });
  const search = el('input', 'input');
  search.placeholder = '都道府県名で絞り込み';
  search.setAttribute('aria-label', '都道府県名で絞り込み');
  const controls = el('div', 'row');
  controls.append(indSelect, prefSelect, search);
  const meta = el('p', 'meta');
  const latestWrap = el('div', 'table-wrap');
  const seriesWrap = el('div', 'table-wrap');
  page.append(controls, meta, el('h2', '', '最新値（都道府県別）'), latestWrap, el('h2', '', '推移（選択した都道府県）'), seriesWrap);
  const fmt = (v: number | null): string => (v === null ? 'データなし' : v.toLocaleString());
  const draw = (): void => {
    const ind = data.indicators[Number(indSelect.value)] ?? data.indicators[0]!;
    meta.textContent = `指標：${ind.name}／単位：${ind.unit}／出典統計：${ind.stat}／系列コード：${ind.code}／対象期間：${ind.years[0] ?? '未確認'}〜${ind.years[ind.years.length - 1] ?? '未確認'}年`;
    const q = search.value.trim();
    const latest = data.prefectures.map((pref, i) => {
      let value: number | null = null;
      let year: number | null = null;
      (ind.rows[i] ?? []).forEach((v, j) => { if (v !== null) { value = v; year = ind.years[j] ?? null; } });
      return { pref, value, year };
    }).filter((r) => !q || r.pref.includes(q))
      .sort((a, b) => (b.value ?? -Infinity) - (a.value ?? -Infinity));
    const table = el('table', 'data-table');
    const head = el('tr', '');
    ['都道府県', `最新値（${ind.unit}）`, '対象年'].forEach((h) => head.append(el('th', '', h)));
    table.append(head);
    for (const r of latest) {
      const tr = el('tr', '');
      tr.append(el('td', '', r.pref), el('td', '', fmt(r.value)), el('td', '', r.year === null ? 'データなし' : `${r.year}年`));
      table.append(tr);
    }
    latestWrap.replaceChildren(table);
    const pi = Number(prefSelect.value);
    const stable = el('table', 'data-table');
    const shead = el('tr', '');
    shead.append(el('th', '', '年'), el('th', '', `${data.prefectures[pi]}（${ind.unit}）`));
    stable.append(shead);
    ind.years.forEach((year, j) => {
      const tr = el('tr', '');
      tr.append(el('td', '', `${year}年`), el('td', '', fmt(ind.rows[pi]?.[j] ?? null)));
      stable.append(tr);
    });
    seriesWrap.replaceChildren(stable);
  };
  indSelect.addEventListener('change', draw);
  prefSelect.addEventListener('change', draw);
  search.addEventListener('input', draw);
  draw();
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/guide')) renderGuide();
  else if (hash.startsWith('#/ideas')) renderIdeas();
  else if (hash.startsWith('#/plan')) renderPlan();
  else if (hash.startsWith('#/support')) renderSupport();
  else if (hash.startsWith('#/regions')) renderRegions();
  else if (hash.startsWith('#/data')) void renderData();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
