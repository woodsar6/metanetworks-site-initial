import csv
import io
import json
import os
import urllib.parse
import urllib.request
from datetime import datetime, timedelta
from pathlib import Path

OWNER = "TheMetaNetworksProject"
REPO = "MetaNetworksProject-Working"
BRANCH = "main"
FOLDER_PATH = "L0/taxa_to_check"

MAX_SPECIES_TO_SHOW = 6
MAX_COMMITS_TO_SCAN = 25

csv.field_size_limit(10_000_000)

COLUMN_ALIASES = {
    "species1_common":     ["species1_common", "taxa1_common", "common_name"],
    "species1_scientific": ["species1_scientific", "taxa1_scientific", "scientific_name"],
    "entry_date":          ["entry_date", "date_added", "date", "date_entered"],
}


def github_get(url: str, token: str | None = None, accept: str = "application/vnd.github+json") -> bytes:
    headers = {
        "Accept": accept,
        "User-Agent": "MetaNetworks-Site-Sync",
    }
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read()


def clean(val) -> str:
    if val is None:
        return ""
    s = str(val).strip()
    return "" if s.upper() == "NA" else s


def pick_field(norm_row: dict[str, str], field: str) -> str:
    for alias in COLUMN_ALIASES[field]:
        val = clean(norm_row.get(alias.lower()))
        if val:
            return val
    return ""


def parse_entry_date(raw: str) -> str | None:
    """Returns ISO YYYY-MM-DD (required by liveData.ts sorting & formatDisplayDate)."""
    s = clean(raw)
    if not s:
        return None
    date_part = s.split("T")[0].split(" ")[0]
    min_dt = datetime(2000, 1, 1)
    max_dt = datetime.now() + timedelta(days=7)

    for fmt in ("%m/%d/%y", "%m/%d/%Y", "%Y-%m-%d"):
        try:
            dt = datetime.strptime(date_part, fmt)
            if min_dt <= dt <= max_dt:
                return dt.strftime("%Y-%m-%d")
        except ValueError:
            continue
    return None


def parse_species_from_csv(raw_bytes: bytes, commit_iso_date: str) -> list[dict]:
    """Extracts per-species row counts and newest entry_date from a single taxa_to_check CSV."""
    text = raw_bytes.decode("utf-8-sig", errors="replace")
    reader = csv.DictReader(io.StringIO(text))
    if not reader.fieldnames:
        return []

    grouped: dict[str, dict] = {}
    for raw_row in reader:
        norm = {
            (k or "").strip().lower(): v
            for k, v in raw_row.items()
            if k is not None
        }
        sp1_com = pick_field(norm, "species1_common")
        sp1_sci = pick_field(norm, "species1_scientific")
        if not sp1_com and not sp1_sci:
            continue

        # liveData.ts requires both columns to be non-empty
        common = sp1_com or sp1_sci
        scientific = sp1_sci or sp1_com
        key = scientific.lower()

        row_date = parse_entry_date(pick_field(norm, "entry_date")) or commit_iso_date

        if key not in grouped:
            grouped[key] = {
                "common_name": common,
                "scientific_name": scientific,
                "date_added": row_date,
                "interaction_count": 1,
            }
        else:
            grouped[key]["interaction_count"] += 1
            if row_date > grouped[key]["date_added"]:
                grouped[key]["date_added"] = row_date

    return list(grouped.values())


def fetch_recent_species(token: str | None) -> list[dict]:
    params = urllib.parse.urlencode({
        "path": FOLDER_PATH,
        "sha": BRANCH,
        "per_page": MAX_COMMITS_TO_SCAN,
    })
    commits_url = f"https://api.github.com/repos/{OWNER}/{REPO}/commits?{params}"
    commits = json.loads(github_get(commits_url, token))

    results: list[dict] = []
    seen_files: set[str] = set()
    seen_species: set[str] = set()

    for commit_summary in commits:
        if len(results) >= MAX_SPECIES_TO_SHOW:
            break

        sha = commit_summary["sha"]
        commit_iso_date = commit_summary["commit"]["committer"]["date"][:10]
        detail_url = f"https://api.github.com/repos/{OWNER}/{REPO}/commits/{sha}"
        commit_detail = json.loads(github_get(detail_url, token))

        commit_records: list[dict] = []
        for f in commit_detail.get("files", []):
            fname = f.get("filename", "")
            status = f.get("status", "")
            changes = f.get("changes", 0)

            if not fname.startswith(f"{FOLDER_PATH}/") or not fname.lower().endswith(".csv"):
                continue
            if status == "removed" or (status == "renamed" and changes == 0):
                continue
            if fname in seen_files:
                continue
            seen_files.add(fname)

            encoded_path = urllib.parse.quote(fname, safe="/")
            content_url = (
                f"https://api.github.com/repos/{OWNER}/{REPO}/contents/"
                f"{encoded_path}?ref={BRANCH}"
            )
            try:
                raw_bytes = github_get(
                    content_url,
                    token,
                    accept="application/vnd.github.raw+json",
                )
                commit_records.extend(parse_species_from_csv(raw_bytes, commit_iso_date))
            except Exception as exc:
                print(f"Skipping {fname}: {exc}")

        # Within a multi-file commit, put the most recent entry_date first
        commit_records.sort(key=lambda r: r["date_added"], reverse=True)
        for rec in commit_records:
            key = rec["scientific_name"].lower()
            if key in seen_species:
                continue
            seen_species.add(key)
            results.append(rec)
            if len(results) >= MAX_SPECIES_TO_SHOW:
                break

    results.sort(key=lambda r: r["date_added"], reverse=True)
    return results


def main():
    token = os.environ.get("DATA_REPO_TOKEN")
    recent = fetch_recent_species(token)
    if not recent:
        raise RuntimeError("No valid species CSVs found in recent commits.")

    out_dir = Path("public/data")
    out_dir.mkdir(parents=True, exist_ok=True)

    # 1. Write public/data/interactions.csv matching liveData.ts exactly
    csv_path = out_dir / "interactions.csv"
    with csv_path.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=["common_name", "scientific_name", "date_added", "interaction_count"],
            lineterminator="\n",
        )
        writer.writeheader()
        writer.writerows(recent)

    # 2. Update lastUpdated in stats.json while preserving stand-in totals
    stats_path = out_dir / "stats.json"
    if stats_path.exists():
        stats = json.loads(stats_path.read_text(encoding="utf-8"))
    else:
        stats = {"totalInteractions": 14820, "speciesLogged": 318}

    stats["lastUpdated"] = recent[0]["date_added"]
    stats_path.write_text(json.dumps(stats, indent=2) + "\n", encoding="utf-8")

    print(f"Synced {len(recent)} species. Latest: {recent[0]['common_name']} ({recent[0]['date_added']})")


if __name__ == "__main__":
    main()