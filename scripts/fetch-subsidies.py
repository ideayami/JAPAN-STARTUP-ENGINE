"""Jグランツ補助金情報取得APIから起業・創業関連の支援制度を再取得する。
出典: デジタル庁「Jグランツ」 https://www.jgrants-portal.go.jp/
利用条件: Jグランツ Web-API利用規約（出典表示）。申請・採択を保証しない。
完全無料の公開APIのみ使用。取得間隔を空け利用制限を下回る。
"""
import json, time, urllib.parse, urllib.request
from datetime import datetime, timezone, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "data"
JST = timezone(timedelta(hours=9))
NOW = datetime.now(JST)
KEYWORDS = ["創業", "起業", "スタートアップ", "開業", "新規事業", "ベンチャー",
            "創業支援", "起業支援", "第二創業", "事業承継"]

def parse_dt(v):
    return datetime.fromisoformat(v.replace("Z", "+00:00")) if v else None

seen = {}
for kw in KEYWORDS:
    q = urllib.parse.urlencode({"keyword": kw, "sort": "created_date", "order": "DESC", "acceptance": "0"})
    req = urllib.request.Request(f"https://api.jgrants-portal.go.jp/exp/v1/public/subsidies?{q}",
                                 headers={"User-Agent": "Mozilla/5.0 (JAPAN STARTUP ENGINE data fetch)"})
    with urllib.request.urlopen(req, timeout=60) as r:
        data = json.load(r)
    for item in data.get("result", []):
        if item["id"] in seen:
            continue
        start, end = parse_dt(item.get("acceptance_start_datetime")), parse_dt(item.get("acceptance_end_datetime"))
        seen[item["id"]] = {
            "id": item["id"], "title": item.get("title") or "",
            "institution": item.get("institution_name") or None,
            "area": item.get("target_area_search") or None,
            "employees": item.get("target_number_of_employees") or None,
            "maxLimit": item.get("subsidy_max_limit"),
            "start": item.get("acceptance_start_datetime"),
            "end": item.get("acceptance_end_datetime"),
            "open": bool(start and end and start <= NOW <= end),
            "keyword": kw,
            "url": f"https://www.jgrants-portal.go.jp/subsidy/{item['id']}",
        }
    print(kw, "total", len(seen))
    time.sleep(0.3)

items = sorted(seen.values(), key=lambda x: (x["end"] or "9999"))
chunks = []
for i in range(0, len(items), 200):
    name = f"subsidies-{i // 200 + 1}.json"
    (OUT / name).write_text(json.dumps({"items": items[i:i + 200]}, ensure_ascii=False), encoding="utf-8")
    chunks.append(name)
meta = {
    "source": "Jグランツ（デジタル庁）補助金情報取得API",
    "sourceUrl": "https://www.jgrants-portal.go.jp/",
    "fetchedAt": NOW.strftime("%Y-%m-%d"),
    "license": "Jグランツ Web-API利用規約に基づき出典表示のうえ利用。政府・自治体が内容の正確性を保証するものではありません。申請・採択を保証するものではありません。",
    "note": "キーワード「" + "・".join(KEYWORDS) + "」で検索した補助金・助成金です。受付状況は取得日時点で受付期間内のものを「受付中」としています。最新情報・対象者・適用条件は公式ページと公募要領で確認してください。上限額が未掲載の制度は「未掲載」と表示します。",
    "count": len(items), "openCount": sum(1 for x in items if x["open"]), "chunks": chunks,
}
(OUT / "subsidies.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")
print("count", meta["count"], "open", meta["openCount"], "chunks", chunks)
