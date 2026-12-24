#!/usr/bin/env python3
"""Fill in published abstracts on src/content/publications/publications.json.

Each entry is matched to a PubMed record by its DOI, falling back to an
exact-title search, and gains three fields: `abstract` (verbatim, with
"\\n\\n" between the sections of a structured abstract), `pmid`, and
`abstractCopyright` where PubMed records a publisher copyright line.
Nothing else in the file is touched, and the key order of existing fields
is preserved.

    python3 scripts/fetch-abstracts.py           # only entries with no abstract
    python3 scripts/fetch-abstracts.py --force   # re-fetch every entry
    python3 scripts/fetch-abstracts.py --dry-run # report, write nothing

No API key is needed. NCBI asks unauthenticated clients to stay under
three requests a second, which the sleep below does.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

EUTILS = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils"
# NCBI asks automated clients to identify the tool they are part of. No
# contact address: that is the lab's to give, not this script's.
TOOL = "mondal-lab-site"
PUBS = Path(__file__).resolve().parent.parent / "src/content/publications/publications.json"


def fetch(url: str) -> bytes:
    request = urllib.request.Request(url, headers={"User-Agent": TOOL})
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read()


def esearch(term: str) -> list[str]:
    query = urllib.parse.urlencode(
        {"db": "pubmed", "term": term, "retmode": "json", "tool": TOOL}
    )
    data = json.loads(fetch(f"{EUTILS}/esearch.fcgi?{query}"))
    return data.get("esearchresult", {}).get("idlist", [])


def doi_of(pub: dict) -> str | None:
    match = re.search(r"(10\.\d{4,9}/\S+)", pub.get("doi") or "")
    return match.group(1).rstrip(".") if match else None


def find_pmid(pub: dict) -> str | None:
    doi = doi_of(pub)
    if doi:
        ids = esearch(f"{doi}[DOI]")
        time.sleep(0.4)
        if ids:
            return ids[0]
    # Punctuation confuses the search syntax more than it narrows the match.
    title = re.sub(r"[^\w\s-]", " ", pub["title"])
    ids = esearch(f'"{title}"[Title]')
    time.sleep(0.4)
    return ids[0] if ids else None


def abstracts_for(pmids: list[str]) -> dict[str, dict[str, str]]:
    if not pmids:
        return {}
    query = urllib.parse.urlencode(
        {
            "db": "pubmed",
            "id": ",".join(pmids),
            "retmode": "xml",
            "rettype": "abstract",
            "tool": TOOL,
        }
    )
    root = ET.fromstring(fetch(f"{EUTILS}/efetch.fcgi?{query}"))

    out: dict[str, dict[str, str]] = {}
    for article in root.iter("PubmedArticle"):
        pmid_el = article.find(".//PMID")
        if pmid_el is None or not pmid_el.text:
            continue
        paragraphs = []
        for node in article.iter("AbstractText"):
            text = "".join(node.itertext()).strip()
            if not text:
                continue
            label = node.get("Label")
            paragraphs.append(f"{label.capitalize()}: {text}" if label else text)
        rights = article.find(".//CopyrightInformation")
        out[pmid_el.text] = {
            "abstract": "\n\n".join(paragraphs),
            "copyright": (rights.text or "").strip() if rights is not None else "",
        }
    return out


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--force", action="store_true", help="re-fetch entries that already have one")
    parser.add_argument("--dry-run", action="store_true", help="report without writing")
    args = parser.parse_args()

    pubs = json.loads(PUBS.read_text(encoding="utf-8"))
    todo = [p for p in pubs if args.force or not p.get("abstract")]

    if not todo:
        print("Every entry already has an abstract. --force to re-fetch.")
        return 0

    print(f"{len(todo)} entr{'y' if len(todo) == 1 else 'ies'} to fetch\n")

    pmids: dict[str, str] = {}
    for pub in todo:
        try:
            pmid = find_pmid(pub)
        except urllib.error.URLError as err:
            print(f"  {pub['id']:44s} network error: {err}")
            continue
        if pmid:
            pmids[pub["id"]] = pmid
            print(f"  {pub['id']:44s} PMID {pmid}")
        else:
            print(f"  {pub['id']:44s} no PubMed record found")

    records = abstracts_for(list(pmids.values()))

    written = 0
    for pub in todo:
        pmid = pmids.get(pub["id"])
        record = records.get(pmid or "", {})
        if not record.get("abstract"):
            continue
        pub["pmid"] = pmid
        pub["abstract"] = record["abstract"]
        if record["copyright"]:
            pub["abstractCopyright"] = record["copyright"]
        written += 1

    print(f"\n{written} abstract{'' if written == 1 else 's'} retrieved")

    if args.dry_run:
        print("--dry-run: nothing written")
        return 0

    PUBS.write_text(json.dumps(pubs, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"wrote {PUBS.relative_to(Path.cwd()) if PUBS.is_relative_to(Path.cwd()) else PUBS}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
