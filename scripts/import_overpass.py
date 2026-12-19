#!/usr/bin/env python3
"""
OpenStreetMap Overpass importer for AI Yellow Pages (staging only).

Pulls Hong Kong business POIs for the 10 seed categories from the free,
keyless Overpass API and writes a staging candidate list + data-quality
report. It NEVER publishes listings: publishing a new batch requires the
owner's approval. Candidates are deduped against seeds/seeds.json.

Data source & licence:
  © OpenStreetMap contributors, available under the Open Database License
  (ODbL) https://www.openstreetmap.org/copyright
  Any published listing derived from this data must credit
  "© OpenStreetMap contributors" and note the ODbL licence. If a derived
  database is published for extraction, it must be offered under ODbL too.

Politeness: one query per category, scoped to the Hong Kong area relation,
with a descriptive User-Agent and a pause between queries. Do not run in a
tight loop; the public Overpass instances are shared community infrastructure.

Usage: python3 scripts/import_overpass.py [--out seeds/staging-overpass]
"""
import argparse, json, re, sys, time, urllib.request, urllib.parse
from pathlib import Path
from datetime import datetime, timezone

ENDPOINTS = ["https://overpass-api.de/api/interpreter",
             "https://overpass.kumi.systems/api/interpreter"]
UA = "AI-Yellow-Pages-Importer/1.0 (llmspages.com; contact via site)"
# Hong Kong area relation, pinned by Wikidata id to avoid name collisions.
AREA = 'area["wikidata"="Q8646"]->.hk;'

# category id -> (label_zh, [Overpass tag filters])
CATEGORIES = {
    "renovation": ("裝修", ['office~"interior_design|construction_company|architect"',
                            'craft~"builder|carpenter"', 'shop="interior_decoration"']),
    "dental": ("牙科", ['amenity="dentist"', 'healthcare="dentist"']),
    "medical-aesthetics": ("醫美", ['shop="beauty"', 'healthcare="clinic"',
                                     'amenity="clinic"']),
    "accounting": ("會計", ['office="accountant"', 'office="tax_advisor"']),
    "legal": ("法律", ['office="lawyer"', 'office="notary"']),
    "tutoring": ("補習教育", ['amenity~"language_school|cram_school|prep_school|tutoring"',
                               'office="educational_institution"']),
    "home-repair": ("家居維修", ['craft~"plumber|electrician|hvac|locksmith|glazier|painter"',
                                 'shop~"hardware|doityourself|locksmith"']),
    "restaurant": ("餐飲", ['amenity~"restaurant|cafe|fast_food"']),
    "immigration": ("移民顧問", ['office="immigration"', 'office="consulting"']),
    "real-estate": ("地產代理", ['office="estate_agent"']),
}
# Immigration consulting has no clean OSM tag; office=consulting is far too
# broad, so keep only name-matched consulting offices for that category.
NAME_FILTER = {"immigration": re.compile(r"移民|immigration|migration|visa", re.I),
               # shop=beauty/clinic tags are too broad (gov clinics, dental,
               # waxing); keep only names that look like medical aesthetics.
               "medical-aesthetics": re.compile(
                   r"醫美|美容|美肌|皮膚|aesthetic|beauty|skin|laser|激光|整形|cosmetic", re.I)}


def query(filters):
    parts = [f'nwr[{f}][name](area.hk);' for f in filters]
    ql = f"[out:json][timeout:120];{AREA}({''.join(parts)});out center tags;"
    data = urllib.parse.urlencode({"data": ql}).encode()
    last = None
    for endpoint in ENDPOINTS * 2:
        try:
            req = urllib.request.Request(endpoint, data=data,
                                         headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=150) as r:
                return json.load(r)["elements"]
        except Exception as e:
            last = e
            time.sleep(5)
    raise last


def norm_name(s):
    return re.sub(r"[\s\-_.,'()（）有限公司]+", "", (s or "").lower())


def phone_digits(s):
    d = re.sub(r"\D", "", s or "")
    return d[-8:] if len(d) >= 8 else ""


def domain(s):
    m = re.search(r"(?:https?://)?(?:www\.)?([^/\s]+)", s or "")
    return m.group(1).lower() if m else ""


def load_existing(root):
    names, phones, domains = set(), set(), set()
    data = json.loads((root / "seeds/seeds.json").read_text())
    cats = data["categories"] if isinstance(data, dict) and "categories" in data else data
    if isinstance(cats, dict):
        cats = list(cats.values())
    count = 0
    for cat in cats:
        for s in cat.get("seeds", []):
            count += 1
            names.add(norm_name(s.get("name")))
            for p in re.findall(r"\d{4}[\s-]?\d{4}", s.get("contact_public", "")):
                phones.add(phone_digits(p))
            if domain(s.get("website")):
                domains.add(domain(s.get("website")))
    return names, phones, domains, count


def to_candidate(el, cat_id, label):
    t = el.get("tags", {})
    addr = " ".join(x for x in [t.get("addr:street"), t.get("addr:housenumber"),
                                t.get("addr:city"), t.get("addr:district")] if x)
    return {
        "category_id": cat_id, "category_zh": label,
        "name": t.get("name", ""),
        "name_en": t.get("name:en", ""), "name_zh": t.get("name:zh", ""),
        "phone": t.get("phone") or t.get("contact:phone", ""),
        "website": t.get("website") or t.get("contact:website", ""),
        "opening_hours": t.get("opening_hours", ""),
        "address": addr or t.get("addr:full", ""),
        "lat": el.get("lat") or (el.get("center") or {}).get("lat"),
        "lon": el.get("lon") or (el.get("center") or {}).get("lon"),
        "osm_type": el.get("type"), "osm_id": el.get("id"),
        "osm_url": f"https://www.openstreetmap.org/{el.get('type')}/{el.get('id')}",
        "source": "OpenStreetMap (ODbL) via Overpass API",
        "attribution": "© OpenStreetMap contributors",
        "status": "staging-candidate-not-published",
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="seeds/staging-overpass")
    ap.add_argument("--only", default="", help="comma-separated category ids to (re)run; merges into existing staging files")
    args = ap.parse_args()
    root = Path(__file__).resolve().parent.parent
    out = root / args.out
    out.mkdir(parents=True, exist_ok=True)
    names, phones, domains, existing_count = load_existing(root)
    print(f"existing seed records: {existing_count}")

    report, all_candidates = {}, []
    only = [x.strip() for x in args.only.split(",") if x.strip()]
    if only and (out / "report.json").exists():
        report = json.loads((out / "report.json").read_text())["categories"]
        all_candidates = [c for c in json.loads((out / "candidates.json").read_text())["candidates"]
                          if c["category_id"] not in only]
    for cat_id, (label, filters) in CATEGORIES.items():
        if only and cat_id not in only:
            continue
        try:
            elements = query(filters)
        except Exception as e:
            print(f"{cat_id}: ERROR {e}", file=sys.stderr)
            report[cat_id] = {"label": label, "error": str(e)}
            continue
        cands = [to_candidate(el, cat_id, label) for el in elements]
        if cat_id in NAME_FILTER:
            cands = [c for c in cands if NAME_FILTER[cat_id].search(
                c["name"] + " " + c["name_en"])]
        # dedupe within category by osm id + normalized name
        seen, uniq = set(), []
        for c in cands:
            k = (c["osm_type"], c["osm_id"])
            if k in seen or not c["name"]:
                continue
            seen.add(k); uniq.append(c)
        new = [c for c in uniq
               if norm_name(c["name"]) not in names
               and not (phone_digits(c["phone"]) and phone_digits(c["phone"]) in phones)
               and not (domain(c["website"]) and domain(c["website"]) in domains)]
        n = len(uniq)
        cov = lambda key: round(100 * sum(1 for c in uniq if c[key]) / n, 1) if n else 0
        report[cat_id] = {
            "label": label, "total": n, "new_candidates": len(new),
            "phone_pct": cov("phone"), "website_pct": cov("website"),
            "opening_hours_pct": cov("opening_hours"), "address_pct": cov("address"),
            "with_phone_and_website": sum(1 for c in new if c["phone"] and c["website"]),
            "with_phone": sum(1 for c in new if c["phone"]),
        }
        all_candidates.extend(new)
        print(f"{cat_id} ({label}): total={n} new={len(new)} "
              f"phone={report[cat_id]['phone_pct']}% web={report[cat_id]['website_pct']}% "
              f"hours={report[cat_id]['opening_hours_pct']}% addr={report[cat_id]['address_pct']}%")
        time.sleep(3)  # polite pause between queries

    stamp = datetime.now(timezone.utc).isoformat()
    (out / "candidates.json").write_text(json.dumps(
        {"generated_at": stamp, "source": "OpenStreetMap via Overpass API",
         "licence": "ODbL — © OpenStreetMap contributors",
         "note": "Staging only. Not published. Publishing requires owner approval.",
         "candidates": all_candidates}, ensure_ascii=False, indent=1))
    (out / "report.json").write_text(json.dumps(
        {"generated_at": stamp, "existing_seed_records": existing_count,
         "categories": report}, ensure_ascii=False, indent=1))
    lines = [f"# Overpass staging report ({stamp})", "",
             "Source: OpenStreetMap via Overpass API — © OpenStreetMap contributors (ODbL).",
             "Staging only: nothing here is published. New batches need owner approval.", "",
             "| 行業 | OSM 總數 | 去重後新增候選 | 電話覆蓋 | 網站覆蓋 | 營業時間覆蓋 | 地址覆蓋 | 新增中有電話 | 新增中電話+網站 |",
             "|---|---|---|---|---|---|---|---|---|"]
    for cat_id, r in report.items():
        if "error" in r:
            lines.append(f"| {r['label']} | ERROR: {r['error']} | | | | | | | |")
        else:
            lines.append(f"| {r['label']} | {r['total']} | {r['new_candidates']} | "
                         f"{r['phone_pct']}% | {r['website_pct']}% | {r['opening_hours_pct']}% | "
                         f"{r['address_pct']}% | {r['with_phone']} | {r['with_phone_and_website']} |")
    (out / "REPORT.md").write_text("\n".join(lines) + "\n")
    print(f"\nwrote {len(all_candidates)} candidates to {out}/candidates.json")


if __name__ == "__main__":
    main()
