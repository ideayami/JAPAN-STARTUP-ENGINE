import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];

const SOURCES = [
  { name: '中小企業庁', url: 'https://www.chusho.meti.go.jp/', note: '創業・中小企業支援情報' },
  { name: 'J-Net21', url: 'https://j-net21.smrj.go.jp/', note: '中小企業・創業支援情報' },
  { name: '日本政策金融公庫', url: 'https://www.jfc.go.jp/', note: '創業融資・創業支援情報' },
  { name: 'jGrants', url: 'https://www.jgrants-portal.go.jp/', note: '補助金情報' },
];


interface InfoCard { title: string; overview: string; confirmed: string; sourceName: string; sourceUrl: string }

const GUIDE_CARDS: InfoCard[] = [
  { title: '起業の始め方', overview: '漠然とした相談段階では、まず専門家と課題を整理することが第一歩と案内されています。国・都道府県・商工会議所等に専門家相談窓口（支援センター）が設置されています。', confirmed: '都道府県等中小企業支援センター、地域中小企業支援センター（全国約215か所）、シニアアドバイザーセンター（全国約120か所）等の相談窓口が案内されていること。', sourceName: '中小企業庁「創業・スタートアップ支援に関するよくある質問」', sourceUrl: 'https://www.chusho.meti.go.jp/faq/faq/faq04_sogyo.html' },
  { title: '個人事業主と法人の違い', overview: '個人事業は開業届等の届出で始められ、法人は設立登記によって成立します。税務上の届出先・期限も形態で異なります。', confirmed: '個人は「個人事業の開業・廃業等届出書」、法人は「法人設立届出書」等の提出が必要なこと。株式会社は本店所在地で設立登記をすることによって成立すること。', sourceName: '国税庁「個人で事業を始めたとき／法人を設立したとき」・法務省「株式会社の設立手続」', sourceUrl: 'https://www.nta.go.jp/publication/pamph/koho/kurashi/html/07_3.htm' },
  { title: '法人設立の基本情報', overview: '株式会社の設立では発起人が定款を作成し、設立時取締役等の調査終了日または発起人が定めた日の遅い日から2週間以内に設立登記をします。登記申請は書面またはオンラインでできます。', confirmed: '定款作成、設立登記の期限（2週間以内）、登記すべき事項（目的・商号・本店所在地・資本金の額等）、書面／オンライン申請が可能なこと。', sourceName: '法務省「株式会社の設立手続（発起設立）について」', sourceUrl: 'https://www.moj.go.jp/MINJI/minji06_00134.html' },
  { title: '開業手続き情報', overview: '従業員を雇わずに個人事業を始める場合、税務署への開業届、都道府県税事務所と市町村への事業開始等申告書が基本です。従業員を雇用する場合は社会保険の手続きも必要です。', confirmed: '開業届は開業後1か月以内が目安として案内され、青色申告承認申請書は開業から2か月以内（1月1〜15日開業は3月15日まで）。地方自治体への申告名称・手続きは自治体で異なること。', sourceName: 'J-Net21（中小機構）「個人事業の開業手続き」', sourceUrl: 'https://j-net21.smrj.go.jp/startup/manual/list6/6-1-2.html' },
  { title: '事業計画の作り方', overview: '創業計画書では創業の動機、経営者の略歴、取扱商品・サービス、必要な資金と調達方法、事業の見通し（売上・原価・経費・利益と計算根拠）等を整理します。', confirmed: '日本政策金融公庫の創業計画書様式が10項目で構成され、「必要な資金と調達方法」は合計を一致させること、売上高には計算根拠が求められること。', sourceName: '日本政策金融公庫「創業融資のご案内」・創業計画書様式', sourceUrl: 'https://www.jfc.go.jp/n/finance/search/01_sinkikaigyou_m.html' },
  { title: '資金調達の基礎', overview: '創業融資の代表例として、日本政策金融公庫「新規開業・スタートアップ支援資金」があります。融資の可否は審査によります。', confirmed: '対象は新たに事業を始める方または事業開始後おおむね7年以内の方、資金使途は設備資金・運転資金、融資限度額7,200万円、返済期間は設備20年以内・運転10年以内（据置5年以内）。審査結果により希望に沿えない場合があること。', sourceName: '日本政策金融公庫「新規開業・スタートアップ支援資金」', sourceUrl: 'https://www.jfc.go.jp/n/finance/search/01_sinkikaigyou_m.html' },
  { title: '補助金・助成金の基礎', overview: '補助金・助成金は府省庁・自治体が運営し、Jグランツで検索・オンライン申請ができます。申請提出にはGビズIDが必要です。', confirmed: 'Jグランツはデジタル庁運営で24時間365日申請可能、キーワード・条件・テーマで検索でき、利用は無料だが申請提出にGビズIDが必要なこと。', sourceName: 'デジタル庁「Jグランツ」・Jグランツ公式FAQ', sourceUrl: 'https://services.digital.go.jp/jgrants' },
  { title: '税務・会計の基礎', overview: '開業・法人設立時は税務署への届出が必要で、青色申告を使う場合は承認申請書の期限があります。届出はe-Taxでオンライン提出もできます。', confirmed: '個人の開業届は開業年分の確定申告期限まで、青色申告承認申請は開業日により期限が異なること。開業届・法人設立届・青色申告承認申請等はe-Taxで提出できること。', sourceName: '国税庁「個人で事業を始めたとき／法人を設立したとき」', sourceUrl: 'https://www.nta.go.jp/publication/pamph/koho/kurashi/html/07_3.htm' },
  { title: '社会保険・労務の基礎', overview: '労働者を1人でも雇用すれば原則として労働保険（労災保険・雇用保険）の加入手続きが必要です。まず労働基準監督署、次にハローワークで手続きします。', confirmed: '保険関係成立届は成立日から10日以内に労働基準監督署へ、雇用保険適用事業所設置届は設置日から10日以内に公共職業安定所へ提出すること。', sourceName: '厚生労働省（都道府県労働局）「労働保険制度について」', sourceUrl: 'https://jsite.mhlw.go.jp/shizuoka-roudoukyoku/hourei_seido_tetsuzuki/roudou_hoken/newpage_00036.html' },
  { title: '知的財産・特許の基礎', overview: '商標は特許庁へ出願し審査を受け、登録査定後に登録料を納付して登録されることで商標権が発生します。指定商品・指定役務の記載が必要です。', confirmed: '商標登録願の作成・提出方法（インターネット・郵送・窓口）、出願料が必要なこと、商標権の存続期間は登録日から10年で更新可能なこと、各県の知財総合支援窓口で相談できること。', sourceName: '特許庁「商標チャンネル（テキスト版）」', sourceUrl: 'https://www.jpo.go.jp/toppage/movie/trademark_ch/txt_jp.html' },
  { title: '契約・法務の基礎', overview: '取引先・販売先・仕入先・外注先との取引条件（回収・支払条件等）は事業計画でも整理が求められる項目です。個別の契約判断は専門家への相談が案内されています。', confirmed: '創業計画書に取引先・取引関係等（販売先・仕入先・外注先と回収・支払条件）の記載欄があること。経営課題別の公的相談窓口がJ-Net21に一覧化されていること。', sourceName: 'J-Net21「中小企業支援を行う公的機関一覧」', sourceUrl: 'https://j-net21.smrj.go.jp/kikan_contact.html' },
  { title: 'マーケティングの基礎', overview: '起業マニュアルでは集客・販促（ネット集客、法人営業の基本等）が独立した場面として解説され、業種別開業ガイドも用意されています。', confirmed: 'J-Net21起業マニュアルが9つの場面（起業を知る〜業種別開業のヒント）で構成され、業種別開業ガイドが300種類以上あること。', sourceName: '中小機構「J-Net21起業マニュアル」紹介', sourceUrl: 'https://kikou.smrj.go.jp/shishi/tokushu/article09.html' },
];

const SUPPORT_CARDS: InfoCard[] = [
  { title: '国の補助金', overview: '府省庁が運営する補助金はJグランツで受付中一覧・キーワード・条件・テーマ検索ができます。', confirmed: 'Jグランツはデジタル庁運営、24時間365日申請可能、申請提出にはGビズIDが必要。', sourceName: 'デジタル庁「Jグランツ」', sourceUrl: 'https://services.digital.go.jp/jgrants' },
  { title: '国の助成金', overview: '雇用関係助成金は厚生労働省が一覧化しています。キャリアアップ助成金（正社員化コース等）など取組内容別に整理されています。', confirmed: '雇用関係助成金一覧に雇用調整助成金、特定求職者雇用開発助成金、キャリアアップ助成金等の分類とコースが掲載されていること。', sourceName: '厚生労働省「雇用関係助成金一覧」', sourceUrl: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/kyufukin/index_00057.html' },
  { title: '都道府県の支援制度', overview: '各都道府県には中小企業支援センターが設置され、身近な総合支援窓口として案内されています。地域の制度はミラサポplus・J-Net21でも横断検索できます。', confirmed: '中小企業支援センターは47都道府県と政令指定都市に設置されていること（地域別カードに各県のセンター名を掲載）。', sourceName: '中小企業庁「都道府県等中小企業支援センター等」', sourceUrl: 'https://www.chusho.meti.go.jp/soudan/todou_sien.html' },
  { title: '市区町村の支援制度', overview: '産業競争力強化法に基づき、市区町村が民間の創業支援事業者と連携してワンストップ相談窓口・創業セミナー・コワーキング等の創業支援を実施し、国が計画を認定する仕組みがあります。', confirmed: '創業支援等事業計画の認定制度が2014年1月20日施行の産業競争力強化法に基づくこと。', sourceName: '中小企業庁「創業支援等事業計画について」', sourceUrl: 'https://www.chusho.meti.go.jp/keiei/chiiki/sougyo_keikaku.html' },
  { title: '創業支援制度', overview: '創業相談は都道府県等中小企業支援センター、地域中小企業支援センター、シニアアドバイザーセンター等の公的窓口で受けられます。', confirmed: '地域中小企業支援センター全国約215か所、シニアアドバイザーセンター全国約120か所が案内されていること。', sourceName: '中小企業庁「創業・スタートアップ支援に関するよくある質問」', sourceUrl: 'https://www.chusho.meti.go.jp/faq/faq/faq04_sogyo.html' },
  { title: '設備投資支援', overview: '設備資金は創業融資の資金使途に含まれます。補助金側の設備投資支援は制度ごとに公募要領で確認します。', confirmed: '新規開業・スタートアップ支援資金の使途に設備資金が含まれ、返済期間20年以内（据置5年以内）であること。', sourceName: '日本政策金融公庫「新規開業・スタートアップ支援資金」', sourceUrl: 'https://www.jfc.go.jp/n/finance/search/01_sinkikaigyou_m.html' },
  { title: 'IT導入支援', overview: 'ITツール導入費用を補助する国の制度として、デジタル化・AI導入補助金（旧IT導入補助金）があります。対象ツール・枠・締切は公募回ごとに公式サイトで確認します。', confirmed: '中小企業・小規模事業者等のITツール導入費用の一部を補助する制度で、登録されたIT導入支援事業者と申請する仕組みであること。', sourceName: 'ミラサポplus（中小企業庁）補助金案内', sourceUrl: 'https://mirasapo-plus.go.jp/subsidy/ithojo/' },
  { title: '研究開発支援', overview: '研究開発・新事業進出系の補助金は制度再編が続いており、名称と公募状況を公式サイトで確認してから進める必要があります。', confirmed: 'ミラサポplusに新事業進出・ものづくり商業サービス補助金等の制度が案内され、ものづくり補助金は公募終了と表示されていること。', sourceName: 'ミラサポplus（中小企業庁）', sourceUrl: 'https://mirasapo-plus.go.jp/' },
  { title: '地域活性化支援', overview: '地域の創業促進は、市区町村と創業支援事業者の連携による創業支援等事業計画として国が認定する枠組みがあります。', confirmed: 'ワンストップ相談窓口・創業セミナー・コワーキング事業等が支援内容として挙げられていること。', sourceName: '中小企業庁「創業支援等事業計画について」', sourceUrl: 'https://www.chusho.meti.go.jp/keiei/chiiki/sougyo_keikaku.html' },
  { title: '事業承継関連支援', overview: '事業承継・引継ぎ支援センターは全国47都道府県に設置された公的支援機関で、親族内承継・従業員承継・M&Aの相談に対応します。', confirmed: 'センターが47都道府県に設置され、承継前の相談から成約まで専門家・金融機関等と連携して支援すること。', sourceName: '中小企業庁「事業承継を実施する」', sourceUrl: 'https://www.chusho.meti.go.jp/zaimu/shoukei/implement_business_succession.html' },
  { title: '雇用関連助成制度', overview: '人を雇う・育てる取組への助成金は厚生労働省「雇用関係助成金一覧」で取組内容別・対象者別に確認できます。', confirmed: 'キャリアアップ助成金（正社員化・賃金規定等改定等）、雇用調整助成金等のコースが一覧掲載されていること。', sourceName: '厚生労働省「雇用関係助成金一覧」', sourceUrl: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/kyufukin/index_00057.html' },
  { title: '創業融資情報', overview: '日本政策金融公庫の新規開業・スタートアップ支援資金が代表的な創業融資です。適正な事業計画の策定と遂行能力が要件とされます。', confirmed: '対象は新たに事業を始める方または事業開始後おおむね7年以内、限度額7,200万円、設備20年以内・運転10年以内。審査により希望に沿えない場合があること。', sourceName: '日本政策金融公庫「新規開業・スタートアップ支援資金」', sourceUrl: 'https://www.jfc.go.jp/n/finance/search/01_sinkikaigyou_m.html' },
];

const REGION_CENTERS: Record<string, string> = {
  '北海道': '（公財）北海道中小企業総合支援センター', '青森県': '（公財）21あおもり産業総合支援センター', '岩手県': '（公財）いわて産業振興センター', '宮城県': '（公財）みやぎ産業振興機構', '秋田県': '（公財）あきた企業活性化センター', '山形県': '（公財）山形県企業振興公社', '福島県': '（公財）福島県産業振興センター', '茨城県': '（公財）いばらき中小企業グローバル推進機構', '栃木県': '（公財）栃木県産業振興センター', '群馬県': '（公財）群馬県産業支援機構', '埼玉県': '（公財）埼玉県産業振興公社', '千葉県': '（公財）千葉県産業振興センター', '東京都': '（公財）東京都中小企業振興公社', '神奈川県': '（公財）神奈川産業振興センター', '新潟県': '（公財）にいがた産業創造機構', '富山県': '（公財）富山県新世紀産業機構', '石川県': '（公財）石川県産業創出支援機構', '福井県': '（公財）ふくい産業支援センター', '山梨県': '（公財）やまなし産業支援機構', '長野県': '（公財）長野県産業振興機構', '岐阜県': '（公財）岐阜県産業経済振興センター', '静岡県': '（公財）静岡県産業振興財団', '愛知県': '（公財）あいち産業振興機構', '三重県': '（公財）三重県産業支援センター', '滋賀県': '（公財）滋賀県産業支援プラザ', '京都府': '（公財）京都産業21', '大阪府': '（公財）大阪産業局', '兵庫県': '（公財）ひょうご産業活性化センター', '奈良県': '（公財）奈良県地域産業振興センター', '和歌山県': '（公財）わかやま産業振興財団', '鳥取県': '（公財）鳥取県産業振興機構', '島根県': '（公財）しまね産業振興財団', '岡山県': '（公財）岡山県産業振興財団', '広島県': '（公財）ひろしま産業振興機構', '山口県': '（公財）やまぐち産業振興財団', '徳島県': '（公財）とくしま産業振興機構', '香川県': '（公財）かがわ産業支援財団', '愛媛県': '（公財）えひめ産業振興財団', '高知県': '（公財）高知県産業振興センター', '福岡県': '（公財）福岡県中小企業振興センター', '佐賀県': '（公財）佐賀県産業振興機構', '長崎県': '（公財）長崎県産業振興財団', '熊本県': '（公財）くまもと産業支援財団', '大分県': '（公財）大分県産業創造機構', '宮崎県': '（公財）宮崎県産業振興機構', '鹿児島県': '（公財）かごしま産業支援センター', '沖縄県': '（公財）沖縄県産業振興公社',
};

function infoCard(item: InfoCard): HTMLElement {
  const card = el('article', 'card');
  const link = el('a', 'button secondary', '公式ページを開く');
  link.href = item.sourceUrl; link.target = '_blank'; link.rel = 'noopener noreferrer';
  card.append(el('h3', '', item.title), el('p', '', item.overview),
    el('p', '', `確認した内容：${item.confirmed}`),
    el('p', 'meta', `出典：${item.sourceName}（${item.sourceUrl}）／確認日：2026-12-20／確認状態：公式情報で確認`),
    link);
  return card;
}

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
        <a href="#/mentors">相談・メンター窓口</a>
        <a href="#/events">イベント・セミナー</a>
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
    ['相談・メンター窓口', '公的な無料相談窓口の案内（投資勧誘は行いません）', '#/mentors'],
    ['イベント・セミナー', '公的機関の創業セミナー・相談会の案内', '#/events'],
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
  const dash = el('section', '');
  dash.append(el('h2', '', '受付中の支援制度（締切が近い順）'));
  const dashStatus = el('p', '', 'データを読み込んでいます…');
  dash.append(dashStatus);
  page.append(dash);
  root.replaceChildren(page);
  void loadHomeDashboard(dash, dashStatus);
}

async function loadHomeDashboard(section: HTMLElement, status: HTMLElement): Promise<void> {
  try {
    const data = await fetchSubsidies();
    const open = data.items.filter((x) => x.open).sort((a, b) => (a.end ?? '9999').localeCompare(b.end ?? '9999'));
    status.textContent = `出典：${data.source}／取得日：${data.fetchedAt}／収録${data.count.toLocaleString()}件（うち受付中${data.openCount.toLocaleString()}件）。受付状況は取得時点の情報です。`;
    const grid = el('div', 'card-grid');
    for (const item of open.slice(0, 6)) grid.append(subsidyCard(item, data.fetchedAt));
    const more = el('a', 'button secondary', '支援制度を検索する');
    more.href = '#/support';
    section.append(grid, more);
  } catch {
    status.textContent = '補助金データの読み込みに失敗しました（未取得）。';
  }
}

function renderGuide(): void {
  const page = el('section', '');
  page.append(el('h1', '', '起業情報ポータル'), notice());
  const grid = el('div', 'card-grid');
  for (const item of GUIDE_CARDS) grid.append(infoCard(item));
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
  const checkKey = 'japan-startup-engine:plan-checks';
  const CHECKS = [
    '解決する課題と想定顧客を具体的に書いた',
    '市場規模・売上見通しは根拠データと仮説を区別して書いた',
    '必要な資金と調達方法の合計が一致している',
    '売上高の計算根拠（単価×数量など）を書いた',
    '販売先・仕入先・外注先と回収・支払条件を整理した',
    '開業・設立の届出先と期限を確認した',
    '公的な無料相談窓口（よろず支援拠点等）で相談する予定を立てた',
  ];
  let checked: boolean[] = [];
  try { const p = JSON.parse(localStorage.getItem(checkKey) ?? '[]') as boolean[]; checked = Array.isArray(p) ? p : []; } catch { checked = []; }
  const checkCard = el('div', 'card');
  checkCard.append(el('h2', '', '事業計画の自己点検チェック（このブラウザ内・非公開）'),
    el('p', 'meta', '創業計画書で整理が求められる項目をもとにした自己点検です。チェックの有無で融資・補助金の採択や事業成功を保証するものではありません。出典：日本政策金融公庫「創業融資のご案内」・創業計画書様式（https://www.jfc.go.jp/n/finance/search/01_sinkikaigyou_m.html）'));
  const progress = el('p', 'meta');
  const drawProgress = (): void => { progress.textContent = `点検済み ${checked.filter(Boolean).length}／${CHECKS.length} 項目`; };
  CHECKS.forEach((label, i) => {
    const box = el('input', ''); box.type = 'checkbox'; box.checked = !!checked[i];
    box.addEventListener('change', () => {
      checked[i] = box.checked;
      localStorage.setItem(checkKey, JSON.stringify(checked));
      drawProgress();
    });
    const row = el('label', 'row'); row.append(box, el('span', '', label));
    checkCard.append(row);
  });
  drawProgress();
  checkCard.append(progress);
  page.append(checkCard);
  root.replaceChildren(page);
}

function renderSupport(): void {
  const page = el('section', '');
  page.append(el('h1', '', '補助金・助成金検索'), notice(),
    el('p', '', '各分類の概要と公式の確認先を掲載しています。個別制度の募集期間・対象者・補助率は公募回ごとに変わるため、申請前に公式の公募要領で確認してください。募集終了した制度を現行制度として表示しません。'));
  const grid = el('div', 'card-grid');
  for (const item of SUPPORT_CARDS) grid.append(infoCard(item));
  page.append(grid, sourceCards());
  const subSection = el('section', '');
  subSection.append(el('h2', '', '創業・起業関連の補助金・助成金（実データ）'));
  const subStatus = el('p', '', 'データを読み込んでいます…');
  subSection.append(subStatus);
  page.append(subSection);
  root.replaceChildren(page);
  void loadSubsidies(subSection, subStatus);
}

interface Subsidy { id: string; title: string; institution?: string | null; area: string | null; employees: string | null; maxLimit: number | null; start: string | null; end: string | null; open: boolean; keyword: string; url: string }
interface SubsidyData { source: string; sourceUrl: string; fetchedAt: string; license: string; note: string; count: number; openCount: number; chunks: string[]; items: Subsidy[] }

async function fetchSubsidies(): Promise<SubsidyData> {
  const res = await fetch('data/subsidies.json');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = (await res.json()) as SubsidyData;
  data.items = [];
  for (const chunk of data.chunks) {
    const cres = await fetch(`data/${chunk}`);
    if (!cres.ok) throw new Error(`HTTP ${cres.status}`);
    data.items.push(...((await cres.json()) as { items: Subsidy[] }).items);
  }
  return data;
}

function daysUntil(end: string | null): number | null {
  if (!end) return null;
  const diff = new Date(end).getTime() - Date.now();
  return Math.ceil(diff / 86400000);
}

const FAVORITES_KEY = 'japan-startup-engine:favorite-subsidies';
function loadFavorites(): Set<string> {
  try {
    const parsed = JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? '[]') as string[];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch { return new Set(); }
}

function subsidyCard(s: Subsidy, fetchedAt: string, onFavoriteChange?: () => void): HTMLElement {
  const card = el('article', 'card');
  const link = el('a', 'button secondary', '公式ページを開く');
  link.href = s.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
  const days = daysUntil(s.end);
  const deadline = !s.open ? '受付終了・予定'
    : days === null ? '締切未掲載'
    : days < 0 ? '締切日を過ぎています（取得時点では受付中。公式ページで確認してください）'
    : days === 0 ? '本日締切（要公式確認）'
    : `締切まであと${days}日${days <= 30 ? '（締切間近）' : ''}`;
  const favorites = loadFavorites();
  const favBtn = el('button', 'button secondary', favorites.has(s.id) ? 'お気に入り登録済み（解除）' : 'お気に入りに登録');
  favBtn.type = 'button';
  favBtn.setAttribute('aria-pressed', String(favorites.has(s.id)));
  favBtn.addEventListener('click', () => {
    const current = loadFavorites();
    if (current.has(s.id)) current.delete(s.id); else current.add(s.id);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...current]));
    favBtn.textContent = current.has(s.id) ? 'お気に入り登録済み（解除）' : 'お気に入りに登録';
    favBtn.setAttribute('aria-pressed', String(current.has(s.id)));
    onFavoriteChange?.();
  });
  card.append(el('h3', '', s.title),
    el('p', '', `実施機関：${s.institution ?? '未掲載'}／対象地域：${s.area ?? '未掲載'}／対象従業員数：${s.employees ?? '未掲載'}`),
    el('p', '', `補助上限額：${s.maxLimit === null ? '未掲載' : `${s.maxLimit.toLocaleString()}円`}`),
    el('p', 'meta', `受付：${s.open ? '受付中' : '受付終了・予定'}（${s.start ? s.start.slice(0, 10) : '未掲載'}〜${s.end ? s.end.slice(0, 10) : '未掲載'}）／${deadline}`),
    el('p', 'meta', `検索キーワード：${s.keyword}／出典：Jグランツ／取得日：${fetchedAt}／対象者・適用条件の詳細は公募要領で確認してください`),
    link, favBtn);
  return card;
}

async function loadSubsidies(section: HTMLElement, status: HTMLElement): Promise<void> {
  let data: SubsidyData;
  try {
    data = await fetchSubsidies();
  } catch {
    status.textContent = '補助金データの読み込みに失敗しました（未取得）。時間をおいて再読み込みしてください。';
    return;
  }
  status.textContent = `出典：${data.source}（${data.sourceUrl}）／取得日：${data.fetchedAt}／利用条件：${data.license}／収録：${data.count.toLocaleString()}件（うち受付中${data.openCount.toLocaleString()}件）。${data.note}`;
  const params = new URLSearchParams(location.hash.split('?')[1] ?? '');
  const search = el('input', 'input');
  search.placeholder = '制度名で検索';
  search.setAttribute('aria-label', '制度名で検索');
  const areaSelect = el('select', 'input');
  areaSelect.setAttribute('aria-label', '対象地域を選択');
  for (const a of ['すべての地域', '全国', ...PREFECTURES]) {
    const opt = el('option', '', a); opt.value = a; areaSelect.append(opt);
  }
  const initialArea = params.get('area');
  if (initialArea && (initialArea === '全国' || PREFECTURES.includes(initialArea))) areaSelect.value = initialArea;
  const keywordSelect = el('select', 'input');
  keywordSelect.setAttribute('aria-label', 'キーワード分類を選択');
  for (const k of ['すべての分類', ...Array.from(new Set(data.items.map((x) => x.keyword))).sort()]) {
    const opt = el('option', '', k); opt.value = k; keywordSelect.append(opt);
  }
  const empSelect = el('select', 'input');
  empSelect.setAttribute('aria-label', '対象従業員数を選択');
  for (const e of ['すべての従業員数', ...Array.from(new Set(data.items.map((x) => x.employees).filter((x): x is string => !!x))).sort()]) {
    const opt = el('option', '', e); opt.value = e; empSelect.append(opt);
  }
  const limitSelect = el('select', 'input');
  limitSelect.setAttribute('aria-label', '補助上限額を選択');
  for (const [v, label] of [['0', '補助上限額：すべて'], ['1000000', '補助上限額100万円以上'], ['5000000', '補助上限額500万円以上'], ['10000000', '補助上限額1,000万円以上']] as Array<[string, string]>) {
    const opt = el('option', '', label); opt.value = v; limitSelect.append(opt);
  }
  const sortSelect = el('select', 'input');
  sortSelect.setAttribute('aria-label', '並び順を選択');
  for (const [v, label] of [['deadline', '締切が近い順'], ['limit', '補助上限額が高い順'], ['start', '受付開始が新しい順']] as Array<[string, string]>) {
    const opt = el('option', '', label); opt.value = v; sortSelect.append(opt);
  }
  const openOnly = el('input', '');
  openOnly.type = 'checkbox'; openOnly.checked = true;
  const openLabel = el('label', '', '受付中のみ表示');
  openLabel.prepend(openOnly);
  const soonOnly = el('input', '');
  soonOnly.type = 'checkbox';
  const soonLabel = el('label', '', '締切30日以内のみ');
  soonLabel.prepend(soonOnly);
  const favOnly = el('input', '');
  favOnly.type = 'checkbox';
  const favLabel = el('label', '', 'お気に入りのみ表示（このブラウザ内・非公開）');
  favLabel.prepend(favOnly);
  const csvBtn = el('button', 'button secondary', '絞り込み結果をCSVで保存（出典付き）');
  csvBtn.type = 'button';
  const clearBtn = el('button', 'button secondary', '条件をクリア');
  clearBtn.type = 'button';
  const controls = el('div', 'row');
  controls.append(search, areaSelect, keywordSelect, empSelect, limitSelect, sortSelect, openLabel, soonLabel, favLabel, csvBtn, clearBtn);
  const list = el('div', 'card-grid');
  const count = el('p', 'meta');
  const moreBtn = el('button', 'button secondary', 'さらに表示');
  moreBtn.type = 'button';
  let shown = 30;
  const filteredItems = (): Subsidy[] => {
    const q = search.value.trim();
    const area = areaSelect.value;
    const favorites = loadFavorites();
    const filtered = data.items.filter((x) =>
      (!favOnly.checked || favorites.has(x.id))
      && (!openOnly.checked || x.open)
      && (!soonOnly.checked || (x.open && daysUntil(x.end) !== null && daysUntil(x.end)! >= 0 && daysUntil(x.end)! <= 30))
      && (!q || x.title.includes(q))
      && (area === 'すべての地域' || (x.area ?? '').split(' / ').includes(area))
      && (keywordSelect.value === 'すべての分類' || x.keyword === keywordSelect.value)
      && (Number(limitSelect.value) === 0 || (x.maxLimit !== null && x.maxLimit >= Number(limitSelect.value)))
      && (empSelect.value === 'すべての従業員数' || x.employees === empSelect.value));
    if (sortSelect.value === 'limit') filtered.sort((a, b) => (b.maxLimit ?? -1) - (a.maxLimit ?? -1));
    else if (sortSelect.value === 'start') filtered.sort((a, b) => (b.start ?? '').localeCompare(a.start ?? ''));
    else filtered.sort((a, b) => (a.end ?? '9999').localeCompare(b.end ?? '9999'));
    return filtered;
  };
  const draw = (): void => {
    const filtered = filteredItems();
    count.textContent = `該当${filtered.length.toLocaleString()}件中 ${Math.min(shown, filtered.length).toLocaleString()}件を表示${Number(limitSelect.value) > 0 ? '（補助上限額が未掲載の制度は除外しています）' : ''}`;
    list.replaceChildren();
    for (const item of filtered.slice(0, shown)) list.append(subsidyCard(item, data.fetchedAt, () => { if (favOnly.checked) draw(); }));
    if (!list.children.length) list.append(el('p', '', '該当する制度がありません。条件を変えてお試しください。'));
    moreBtn.style.display = filtered.length > shown ? '' : 'none';
  };
  const reset = (): void => { shown = 30; draw(); };
  search.addEventListener('input', reset);
  for (const c of [areaSelect, keywordSelect, empSelect, limitSelect, sortSelect]) c.addEventListener('change', reset);
  clearBtn.addEventListener('click', () => {
    search.value = ''; areaSelect.value = 'すべての地域'; keywordSelect.value = 'すべての分類';
    empSelect.value = 'すべての従業員数'; limitSelect.value = '0'; sortSelect.value = 'deadline';
    openOnly.checked = true; soonOnly.checked = false; favOnly.checked = false; reset();
  });
  openOnly.addEventListener('change', reset);
  soonOnly.addEventListener('change', reset);
  favOnly.addEventListener('change', reset);
  csvBtn.addEventListener('click', () => {
    const esc = (v: string | number | null | undefined): string => `"${String(v ?? '').replaceAll('"', '""')}"`;
    const rows = [['制度名', '実施機関', '対象地域', '対象従業員数', '補助上限額（円）', '受付開始', '受付終了', '受付状況（取得日時点）', '出典', '取得日', '公式URL'].map(esc).join(',')];
    for (const x of filteredItems()) rows.push([x.title, x.institution ?? '未掲載', x.area ?? '未掲載', x.employees ?? '未掲載', x.maxLimit ?? '未掲載', x.start?.slice(0, 10) ?? '未掲載', x.end?.slice(0, 10) ?? '未掲載', x.open ? '受付中' : '受付終了・予定', 'Jグランツ（デジタル庁）', data.fetchedAt, x.url].map(esc).join(','));
    const blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv' });
    const a = el('a', ''); a.href = URL.createObjectURL(blob); a.download = 'startup-support.csv'; a.click();
    URL.revokeObjectURL(a.href);
  });
  moreBtn.addEventListener('click', () => { shown += 30; draw(); });
  draw();
  section.append(controls, count, list, moreBtn);
}

function renderRegions(): void {
  const page = el('section', '');
  page.append(el('h1', '', '地域別起業情報'), notice(),
    el('p', '', '各都道府県の中小企業支援センター（中小企業庁公表）と、47都道府県に設置された無料の経営相談所「よろず支援拠点」が地域の相談窓口です。県・市区町村独自制度の募集状況は随時変わるため未確認とし、公式ページで確認してください。'));
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    for (const pref of PREFECTURES.filter((p) => p.includes(search.value.trim()))) {
      const card = infoCard({
        title: pref,
        overview: `都道府県等中小企業支援センター：${REGION_CENTERS[pref] ?? '中小企業庁一覧で確認'}。あわせて${pref}よろず支援拠点（国が47都道府県に設置する無料の経営相談所）でも創業・経営相談ができます。`,
        confirmed: '中小企業庁「都道府県等中小企業支援センター等」一覧に当該センター名が掲載されていること。よろず支援拠点が47都道府県に設置されていること。',
        sourceName: '中小企業庁「都道府県等中小企業支援センター等」',
        sourceUrl: 'https://www.chusho.meti.go.jp/soudan/todou_sien.html',
      });
      const subLink = el('a', 'button secondary', `${pref}が対象の支援制度を見る`);
      subLink.href = `#/support?area=${encodeURIComponent(pref)}`;
      card.append(subLink);
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
  root.replaceChildren(page);
}

const MENTOR_CARDS: InfoCard[] = [
  { title: 'よろず支援拠点（無料の経営相談所）', overview: '国が47都道府県に設置する無料の経営相談所です。創業・経営の悩みを専門家に相談できます。', confirmed: 'よろず支援拠点が47都道府県に設置されていること。', sourceName: '中小企業庁「都道府県等中小企業支援センター等」', sourceUrl: 'https://www.chusho.meti.go.jp/soudan/todou_sien.html' },
  { title: '都道府県等中小企業支援センター', overview: '各都道府県・政令指定都市の身近な総合支援窓口です。地域別ページに各県のセンター名を掲載しています。', confirmed: '中小企業支援センターは47都道府県と政令指定都市に設置されていること。', sourceName: '中小企業庁「都道府県等中小企業支援センター等」', sourceUrl: 'https://www.chusho.meti.go.jp/soudan/todou_sien.html' },
  { title: '創業相談窓口（支援センター等）', overview: '漠然とした相談段階では、まず専門家と課題を整理することが第一歩と案内されています。', confirmed: '地域中小企業支援センター（全国約215か所）、シニアアドバイザーセンター（全国約120か所）等が案内されていること。', sourceName: '中小企業庁「創業・スタートアップ支援に関するよくある質問」', sourceUrl: 'https://www.chusho.meti.go.jp/faq/faq/faq04_sogyo.html' },
  { title: 'J-Net21（中小機構）', overview: '起業マニュアル（9つの場面）や業種別開業ガイド（300種類以上）、公的機関一覧を掲載する中小機構の支援情報サイトです。', confirmed: '起業マニュアルが9つの場面で構成され、業種別開業ガイドが300種類以上あること。', sourceName: '中小機構「J-Net21起業マニュアル」紹介', sourceUrl: 'https://kikou.smrj.go.jp/shishi/tokushu/article09.html' },
  { title: '事業承継・引継ぎ支援センター', overview: '全国47都道府県に設置された公的支援機関で、親族内承継・従業員承継・M&Aの相談に対応します。', confirmed: 'センターが47都道府県に設置され、承継前の相談から成約まで連携支援すること。', sourceName: '中小企業庁「事業承継を実施する」', sourceUrl: 'https://www.chusho.meti.go.jp/zaimu/shoukei/implement_business_succession.html' },
  { title: '日本政策金融公庫の創業支援', overview: '創業融資の相談・創業計画書の様式が案内されています。融資の可否は審査によります。', confirmed: '新規開業・スタートアップ支援資金の対象・限度額・返済期間が案内され、審査により希望に沿えない場合があること。', sourceName: '日本政策金融公庫「新規開業・スタートアップ支援資金」', sourceUrl: 'https://www.jfc.go.jp/n/finance/search/01_sinkikaigyou_m.html' },
];

function renderMentors(): void {
  const page = el('section', '');
  page.append(el('h1', '', '相談・メンター窓口'), notice(),
    el('p', '', '公的な無料相談窓口を案内します。個人の投資家・メンターの掲載や投資勧誘・金融取引の仲介は行いません（法的確認と本人の同意が整うまで実装しません）。投資・融資の実行を保証するものではありません。'));
  const grid = el('div', 'card-grid');
  for (const item of MENTOR_CARDS) grid.append(infoCard(item));
  const regionLink = el('a', 'button secondary', '地域別の窓口を見る');
  regionLink.href = '#/regions';
  page.append(grid, regionLink);
  root.replaceChildren(page);
}

const EVENT_CARDS: InfoCard[] = [
  { title: 'J-Net21 セミナー・イベント検索（起業・創業）', overview: '中小機構が国・県等の公表資料から収集したセミナー・イベントを、カテゴリ「セミナー・イベント」・分野「起業・創業」で検索できます。募集を締め切っている場合があるため、申込前に実施機関へ確認してください。', confirmed: '2026-12-22確認時点で起業・創業分野のセミナー・イベントが155件掲載されていたこと。掲載情報は募集終了の場合がある旨の注意書きがあること。', sourceName: 'J-Net21（中小機構）支援情報ヘッドライン', sourceUrl: 'https://j-net21.smrj.go.jp/snavi2/results.php?search_exec=1&category=1&field%5B0%5D=9' },
  { title: '創業支援セミナー「創業計画書のつくり方」と「創業期の税務との向き合い方」（2027年1月25日・オンライン）', overview: '東海4県（愛知県・岐阜県・静岡県・三重県）で創業を考えている方、創業に興味・関心がある方が対象。Zoomによる無料オンラインセミナー（定員50人、申込締切2027年1月22日）。', confirmed: '開催日時2027年1月25日18:00〜19:30、参加費無料、主催は名古屋税理士会・東海税理士会・日本政策金融公庫であること。', sourceName: '日本政策金融公庫（日本公庫ダイレクト）セミナー申込', sourceUrl: 'https://direct.jfc.go.jp/w112_SeminarApply?id=6a6583dc-e114-48c4-a861-abc9dfae5a41' },
  { title: '創業前のいま知りたい資金調達のリアル（2027年1月8日・ハイブリッド）', overview: '創業融資の基本と審査の視点等を解説するセミナー。会場はStartup Hub Tokyo 丸の内とZoom、参加費無料（オンライン制限なし、現地30名）。融資の実行を保証するものではありません。', confirmed: '開催日時2027年1月8日19:00〜21:15、参加費無料、申込締切2027年1月8日08:00であること。', sourceName: '日本政策金融公庫（日本公庫ダイレクト）セミナー申込', sourceUrl: 'https://direct.jfc.go.jp/w112_SeminarApply?id=e33d5fc6-9631-4d8f-9457-c61098f4b6ef' },
  { title: '実践シリーズ！創業計画書作成セミナー＜資金・収支計画編＞（2027年1月28日・オンライン）', overview: '神戸市特定創業支援等事業の対象セミナー。Zoomオンライン開催、定員30人、参加費無料。対象者・適用条件の詳細は公式ページで確認してください。', confirmed: '開催日時2027年1月28日18:00〜19:30、参加費無料、申込締切2027年1月26日23:45であること。', sourceName: '日本政策金融公庫（日本公庫ダイレクト）セミナー申込', sourceUrl: 'https://direct.jfc.go.jp/w112_SeminarApply?id=48e3bddd-a952-413f-99e4-fad3577a8da6' },
];

function renderEvents(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'イベント・セミナー'), notice(),
    el('p', '', '公的機関が公表する創業セミナー・相談会を案内します。開催日時・対象者・定員・申込締切は変更や募集終了の場合があるため、申込前に必ず公式ページで確認してください。参加費が無料と確認できたものだけを「無料」と表示します。'));
  const grid = el('div', 'card-grid');
  for (const item of EVENT_CARDS) {
    const card = infoCard(item);
    const meta = card.querySelector('.meta');
    if (meta) meta.textContent = (meta.textContent ?? '').replace('確認日：2026-12-20', '確認日：2026-12-22');
    grid.append(card);
  }
  page.append(grid);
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
  else if (hash.startsWith('#/mentors')) renderMentors();
  else if (hash.startsWith('#/events')) renderEvents();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
