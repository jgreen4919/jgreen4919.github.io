#!/usr/bin/env python3
"""Write research-map/papers.yaml from the CV (files/cv_current.tex).

Takes the Books and "Peer Reviewed Journal Articles > Political Science" lists of the CV. For each
item it reads authors, year, title, venue and DOI. Then, for the text the map links papers by:

- a paper that also has a file in _publications/ (matched by DOI or title) uses that file's abstract,
  its one-line `excerpt` as the card summary, its `map_handle` and its filename as key;
- any other paper uses the abstract stored in abstracts.yaml (keyed by DOI), with an optional
  `handle:` there too. `python3 from_cv.py --fetch` adds missing abstracts from OpenAlex.

Every paper's key is what themes.yaml uses.
"""
import argparse
import html
import json
import re
import sys
import urllib.request
from pathlib import Path

import yaml

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
CV = ROOT / "files" / "cv_current.tex"
ABSTRACTS = HERE / "abstracts.yaml"
NAME = "Jon Green"
STOPWORDS = {"a", "an", "the", "of", "and", "in", "on", "for", "to", "with", "among", "how", "who", "does"}


def section(tex, start, end):
    i = tex.index(start)
    return tex[i:tex.index(end, i + len(start))]


def latex_to_text(s):
    s = s.replace("``", '"').replace("''", '"').replace("\\&", "&").replace("--", "–").replace("~", " ")
    s = re.sub(r"\\(?:textbf|textit|emph|href\{[^}]*\})\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\[a-zA-Z]+\*?", "", s).replace("{", "").replace("}", "")
    return " ".join(s.split())


def authors(names):
    """'Green, Jon, William Hobbs, and David Lazer' -> ['Jon Green', 'William Hobbs', 'David Lazer']"""
    parts = [re.sub(r"^and\s+", "", p.strip()) for p in names.split(",")]
    parts = [p for p in parts if p]
    if len(parts) == 1:
        return parts
    return [f"{parts[1]} {parts[0]}"] + parts[2:]  # the CV writes the first author "Last, First"


def parse_items(block, book=False):
    out = []
    block = re.sub(r"\\begin\{itemize\}.*?\\end\{itemize\}", "", block, flags=re.S)  # award notes
    for raw in re.split(r"\\item\s", block)[1:]:
        raw = raw.split("\\end{etaremune}")[0]
        doi = re.search(r"DOI:\s*(\S+)", raw)
        text = latex_to_text(raw.split("DOI:")[0]).rstrip("\\ ").strip()
        if book:  # Authors. 2023. Title. Publisher.
            m = re.match(r"(.*?)\.\s+(\d{4})\.\s+(.*?)\.\s+(.*?)\.?$", text)
            names, year, title, venue = m.groups()
        else:     # Authors. 2023. "Title." Venue details.
            m = re.match(r'(.*?)\.\s+(\d{4})\.\s+"(.*?)"\s*(.*)$', text)
            names, year, title, venue = m.groups()
            title = title.strip().rstrip(".,")
            venue = re.split(r"\s\d", venue.strip().lstrip(".,").strip())[0].strip().rstrip(".,").strip()
        out.append(dict(authors=authors(names), year=int(year), title=title, venue=venue,
                        doi=doi.group(1).strip() if doi else ""))
    return out


def norm(s):
    return re.sub(r"[^a-z0-9]+", " ", html.unescape(str(s)).lower()).strip()


def site_publications():
    pubs = []
    for f in sorted((ROOT / "_publications").glob("*.md")):
        _, front, body = f.read_text(encoding="utf-8").split("---", 2)
        fm = yaml.safe_load(front)
        doi = re.search(r"10\.\d{4,}/[^\s\"?#]+", str(fm.get("paperurl", "")) + " " + str(fm.get("citation", "")))
        pubs.append(dict(key=f.stem, title=norm(fm["title"]), doi=(doi.group(0).lower() if doi else ""),
                         excerpt=re.sub(r"<[^>]+>", "", html.unescape(str(fm.get("excerpt", "")).split("\n")[0])).strip(),
                         handle=fm.get("map_handle"), status=fm.get("map_status"), abstract=" ".join(body.split())))
    return pubs


def openalex_abstract(doi):
    url = "https://api.openalex.org/works/doi:" + urllib.request.quote(doi)
    try:
        with urllib.request.urlopen(url, timeout=30) as r:
            w = json.load(r)
    except Exception as e:  # noqa: BLE001
        print(f"  {doi}: {e}", file=sys.stderr)
        return ""
    inv = w.get("abstract_inverted_index") or {}
    words = sorted((i, word) for word, idx in inv.items() for i in idx)
    return " ".join(word for _, word in words)


def key_for(p):
    words = [w for w in norm(p["title"]).split() if w not in STOPWORDS][:3]
    return f"{p['year']}-{'-'.join(words)}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--fetch", action="store_true", help="add missing abstracts to abstracts.yaml from OpenAlex")
    args = ap.parse_args()

    tex = CV.read_text(encoding="utf-8")
    pubs = section(tex, "\\section*{Publications}", "\\section*{Working Papers")
    papers = (parse_items(section(pubs, "\\subsection*{Books}", "\\end{etaremune}"), book=True)
              + parse_items(section(pubs, "\\subsubsection*{Political Science}", "\\subsubsection*{Other")))
    site = site_publications()
    store = yaml.safe_load(ABSTRACTS.read_text(encoding="utf-8")) if ABSTRACTS.exists() else {}
    store = store or {}

    out, missing = [], []
    for p in papers:
        match = next((s for s in site if (p["doi"] and p["doi"].lower() in s["doi"]) or s["title"] == norm(p["title"])), None)
        extra = store.get(p["doi"], {}) or {}
        doi = extra.get("doi") or p["doi"]  # abstracts.yaml can correct a DOI the CV has wrong
        entry = dict(key=match["key"] if match else key_for(p), title=p["title"], authors=p["authors"],
                     year=p["year"], venue=p["venue"], url=f"https://doi.org/{doi}" if doi else "")
        if match:
            entry["summary"] = match["excerpt"]
            abstract, handle, status = match["abstract"], match["handle"], match["status"]
        else:
            if not extra.get("abstract") and args.fetch and doi:
                print(f"fetching {doi}")
                extra["abstract"] = openalex_abstract(doi)
                store[p["doi"]] = {**extra, "title": p["title"]}
            abstract, handle, status = extra.get("abstract", ""), extra.get("handle"), extra.get("status")
        if handle:
            entry["handle"] = handle
        if status:
            entry["status"] = status
        if not abstract:
            missing.append(f"{p['title']} ({p['doi']})")
        entry["abstract"] = abstract  # the map also uses the title, so an empty abstract still links
        out.append(entry)

    if args.fetch:
        store = {d: {"title": v.get("title"), **{k: x for k, x in v.items() if k != "title"}} for d, v in store.items()}
        ABSTRACTS.write_text("# Abstracts for papers in the CV that have no file in _publications/, keyed by DOI.\n"
                             "# Fetched from OpenAlex by `from_cv.py --fetch`; edit freely. Optional per paper:\n"
                             "#   handle: short label shown when pointing at the dot\n"
                             "#   doi:    the right DOI, if the CV's is wrong (used for the link and the fetch)\n\n"
                             + yaml.safe_dump(store, sort_keys=False, allow_unicode=True, width=100), encoding="utf-8")
    header = "# Generated by from_cv.py from files/cv_current.tex. Edit the CV or abstracts.yaml, not this file.\n\n"
    (HERE / "papers.yaml").write_text(header + yaml.safe_dump(dict(name=NAME, papers=out), sort_keys=False,
                                                              allow_unicode=True, width=100), encoding="utf-8")
    print(f"{len(out)} papers -> research-map/papers.yaml")
    if missing:
        print("No abstract (the map links these by title only): " + "; ".join(missing), file=sys.stderr)


if __name__ == "__main__":
    main()
