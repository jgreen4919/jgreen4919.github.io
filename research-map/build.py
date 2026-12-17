#!/usr/bin/env python3
"""Build a research map: every paper a dot, grouped into the themes you name, linked to the papers
that share its topic.

    pip install pyyaml
    python3 build.py              # reads papers.yaml and themes.yaml, writes site/
    python3 build.py --out docs   # another output folder

site/research-map.js is the whole map in one file (data, styles and code). Put it on any page with
one line, <script src="research-map.js"></script>, and the map appears where the line is.
site/index.html is a plain page that shows it.

Links between papers come from the words their titles and abstracts share (TF-IDF cosine
similarity: each paper's three closest papers, if close enough). themes.yaml can cut a link or
add one by hand. The layout is computed here, once, so every visitor sees the same picture.
"""
import argparse
import json
import math
import random
import re
import shutil
import sys
from collections import Counter
from pathlib import Path

try:
    import yaml
except ImportError:
    sys.exit("build.py needs PyYAML: pip install pyyaml")

HERE = Path(__file__).resolve().parent
TOPK, FLOOR = 3, 0.10   # links: each paper's 3 closest papers, if their similarity is at least FLOOR
ADDED = 0.2             # strength given to a link added by hand
COLORS = ["#0b4f6c", "#5f8a3a", "#c2563f", "#5a5ea8", "#a8003b", "#7b5e8f", "#b07d1a", "#2f7f7a"]

# English stop words: the list scikit-learn uses (BSD-3-Clause; from the Glasgow Information Retrieval
# Group), plus words common to every abstract
STOP = set("""
    a about above across after afterwards again against all almost alone along already also although
    always am among amongst amoungst amount an and another any anyhow anyone anything anyway anywhere
    are around as at back be became because become becomes becoming been before beforehand behind being
    below beside besides between beyond bill both bottom but by call can cannot cant co con could
    couldnt cry de describe detail do done down due during each eg eight either eleven else elsewhere
    empty enough etc even ever every everyone everything everywhere except few fifteen fifty fill find
    fire first five for former formerly forty found four from front full further get give go had has
    hasnt have he hence her here hereafter hereby herein hereupon hers herself him himself his how
    however hundred i ie if in inc indeed interest into is it its itself keep last latter latterly least
    less ltd made many may me meanwhile might mill mine more moreover most mostly move much must my
    myself name namely neither never nevertheless next nine no nobody none noone nor not nothing now
    nowhere of off often on once one only onto or other others otherwise our ours ourselves out over own
    part per perhaps please put rather re same see seem seemed seeming seems serious several she should
    show side since sincere six sixty so some somehow someone something sometime sometimes somewhere
    still such system take ten than that the their them themselves then thence there thereafter thereby
    therefore therein thereupon these they thick thin third this those though three through throughout
    thru thus to together too top toward towards twelve twenty two un under until up upon us very via
    was we well were what whatever when whence whenever where whereafter whereas whereby wherein
    whereupon wherever whether which while whither who whoever whole whom whose why will with within
    without would yet you your yours yourself yourselves
    paper papers study studies findings results using use used approach new propose article provide
    based research evidence
""".split())
TOKEN = re.compile(r"\b[^\W\d_](?:[^\W\d_]|-)+\b")  # words of two or more letters, in any alphabet


def fail(msg):
    sys.exit("research-map: " + msg)


def plain(s):
    """Markdown-ish text to plain text: drop *emphasis*, [links](url) and extra spaces."""
    s = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", str(s or ""))
    s = re.sub(r"[*_`]", "", s)
    return re.sub(r"\s+", " ", s).strip()


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


# --- reading and checking the two files ----------------------------------------------------------

def read_yaml(path):
    try:
        return yaml.safe_load(Path(path).read_text(encoding="utf-8")) or {}
    except FileNotFoundError:
        fail(f"{Path(path).name}: file not found")
    except yaml.YAMLError as e:
        m = getattr(e, "problem_mark", None)
        where = f" (line {m.line + 1})" if m else ""
        fail(f"{Path(path).name}{where}: this is not valid YAML. A common cause is a title with a colon "
             f"in it: put the title in quotes, like title: \"Who Answers? Bias in Surveys\". Details: {e}")


def load(papers_path, themes_path):
    pdoc, tdoc = read_yaml(papers_path), read_yaml(themes_path)
    papers_path, themes_path = Path(papers_path).name, Path(themes_path).name  # for messages
    if not isinstance(pdoc, dict) or not isinstance(pdoc.get("papers"), list) or not pdoc["papers"]:
        fail(f"{papers_path}: expected a list of papers under 'papers:'")
    if not isinstance(tdoc, dict) or not isinstance(tdoc.get("themes"), list) or not tdoc["themes"]:
        fail(f"{themes_path}: expected a list of themes under 'themes:'")
    papers, themes = pdoc["papers"], tdoc["themes"]
    for i, p in enumerate(papers):
        if not isinstance(p, dict):
            fail(f"{papers_path}: paper {i + 1} is not a set of fields (key:, title:, ...)")
        if p.get("key") in (None, ""):
            fail(f"{papers_path}: paper {i + 1} has no key")
        p["key"] = str(p["key"])
        if not p.get("title"):
            fail(f"{papers_path}: paper '{p['key']}' has no title")
        a = p.get("authors") or []
        p["authors"] = [x.strip() for x in a.split(",") if x.strip()] if isinstance(a, str) else [str(x) for x in a]
    keys = [p["key"] for p in papers]
    dup = [k for k, c in Counter(keys).items() if c > 1]
    if dup:
        fail(f"{papers_path}: keys used twice: {', '.join(dup)}")
    theme_of = {}
    for t, th in enumerate(themes):
        if not isinstance(th, dict) or th.get("name") in (None, ""):
            fail(f"{themes_path}: theme {t + 1} has no name")
        th["name"] = str(th["name"])
        c = th.get("color")
        if c is not None and not re.fullmatch(r"#[0-9a-fA-F]{3,8}|[a-zA-Z]{3,20}", str(c)):
            fail(f"{themes_path}: the color of '{th['name']}' should look like '#0b4f6c' or 'teal', not {c!r}")
        ps = th.get("papers") or []
        if not isinstance(ps, list):
            fail(f"{themes_path}: the papers of '{th['name']}' should be a list, like [key1, key2]")
        th["papers"] = [str(k) for k in ps]
        for k in th["papers"]:
            if k in theme_of:
                fail(f"{themes_path}: '{k}' is in two themes ({themes[theme_of[k]]['name']}, {th['name']})")
            theme_of[k] = t
    missing = [k for k in keys if k not in theme_of]
    unknown = [k for k in theme_of if k not in set(keys)]
    if missing:
        fail(f"{themes_path}: these papers have no theme yet: {', '.join(missing)}")
    if unknown:
        fail(f"{themes_path}: these keys are not in {papers_path}: {', '.join(unknown)}")
    if any(not th["papers"] for th in themes):
        fail(f"{themes_path}: every theme needs at least one paper")
    for p in papers:
        p["theme"] = theme_of[p["key"]]
    numeric = [int(p["year"]) for p in papers if str(p.get("year", "")).strip().isdigit()]
    latest = max(numeric) if numeric else 2026
    for p in papers:
        y = str(p.get("year", "")).strip()
        p["ynum"] = int(y) if y.isdigit() else latest   # "forthcoming" sits with the latest year
        p["ylabel"] = y if y.isdigit() else y.capitalize()
    return pdoc, tdoc, papers, themes


# --- links from shared words ----------------------------------------------------------------------

def tfidf(docs, ignore=()):
    """One sparse vector per text: words and two-word phrases (stop words dropped first), kept if two or
    more texts use them; weight (1 + log count) x smoothed idf, scaled to length one."""
    toks = []
    for d in docs:
        w = [x for x in TOKEN.findall(d.lower()) if x not in STOP and x not in ignore]
        toks.append(Counter(w + [a + " " + b for a, b in zip(w, w[1:])]))
    n = len(docs)
    df = Counter(t for c in toks for t in c)
    idf = {t: math.log((1 + n) / (1 + k)) + 1 for t, k in df.items() if k >= 2}
    vecs = []
    for c in toks:
        v = {t: (1 + math.log(k)) * idf[t] for t, k in c.items() if t in idf}
        norm = math.sqrt(sum(x * x for x in v.values())) or 1.0
        vecs.append({t: x / norm for t, x in v.items()})
    return vecs


def links(papers, tdoc):
    docs = [f"{plain(p['title'])}. {plain(p['title'])}. {plain(p.get('summary'))} {plain(p.get('abstract'))}"
            for p in papers]
    V = tfidf(docs, {str(w).lower() for w in tdoc.get("ignore_words") or []})
    n = len(papers)
    S = [[0.0] * n for _ in range(n)]
    for i in range(n):
        for j in range(i + 1, n):
            a, b = (V[i], V[j]) if len(V[i]) < len(V[j]) else (V[j], V[i])
            S[i][j] = S[j][i] = sum(x * b[t] for t, x in a.items() if t in b)
    topic = {}
    for i in range(n):
        for j in sorted(range(n), key=lambda j: -S[i][j])[:TOPK]:
            if j != i and S[i][j] >= FLOOR:
                a, b = sorted((i, j))
                topic[(a, b)] = round(S[a][b], 3)
    idx = {p["key"]: i for i, p in enumerate(papers)}

    def pair(x, y, where):
        for k in (x, y):
            if k not in idx:
                fail(f"themes.yaml, {where}: '{k}' is not in papers.yaml")
        return tuple(sorted((idx[x], idx[y])))

    for item in tdoc.get("cut") or []:
        topic.pop(pair(item[0], item[1], "cut"), None)
    why = {}
    for item in tdoc.get("add") or []:
        pr = pair(item[0], item[1], "add")
        topic[pr] = max(topic.get(pr, 0), ADDED)
        why[pr] = str(item[2]) if len(item) > 2 else ""

    def shared(a, b):  # the words two linked papers share most, shown when you point at a link
        w = sorted(((x * V[b][t], t) for t, x in V[a].items() if t in V[b]), reverse=True)[:3]
        return ", ".join(t for _, t in w)

    return [[a, b, s, why.get((a, b)) or shared(a, b)] for (a, b), s in sorted(topic.items())]


# --- layout ---------------------------------------------------------------------------------------

def bubbles(papers, themes, E, W=1000, H=440, g=21, dot=8, pad=12, grow=0.56, tall=False):
    """Each theme a bubble whose area grows with its number of papers, its dots packed inside. The bubbles
    start on a ring in the order of themes.yaml (so list related themes next to each other), lean toward
    the themes they share links with, and never overlap. A dot linked to another theme sits on the side
    of its bubble that faces that theme. tall=True turns the ring on its side for narrow screens."""
    nt, th = len(themes), [p["theme"] for p in papers]
    cnt = [th.count(t) for t in range(nt)]
    rb = [g * grow * math.sqrt(c) + dot + pad for c in cnt]
    Wt = [[0] * nt for _ in range(nt)]
    for a, b, s, _ in E:
        if th[a] != th[b]:
            Wt[th[a]][th[b]] += 1
            Wt[th[b]][th[a]] += 1
    # starting places: a ring with a flat top (2 themes: side by side; 3: two above, one below; ...)
    ang = [math.radians(-90 - 180 / nt + 360 * t / nt) for t in range(nt)] if nt > 1 else [0.0]
    ring = 0 if nt == 1 else (2 * max(rb) + 70) / (2 * math.sin(math.pi / nt))
    if tall:  # the same ring, transposed: what was across is now down
        S0 = [[W / 2 + 0.8 * ring * math.sin(a), H / 2 + ring * math.cos(a)] for a in ang]
    else:
        S0 = [[W / 2 + ring * math.cos(a), H / 2 + 0.8 * ring * math.sin(a)] for a in ang]
    room = 34 if tall else 16  # tall: room between stacked bubbles for a name
    C = [c[:] for c in S0]
    for _ in range(1500):
        F = [[0.06 * (S0[a][0] - C[a][0]), 0.06 * (S0[a][1] - C[a][1])] for a in range(nt)]
        for a in range(nt):
            for b in range(nt):
                if a == b:
                    continue
                dx, dy = C[b][0] - C[a][0], C[b][1] - C[a][1]
                dist = math.hypot(dx, dy) or 1e-6
                F[a][0] += 0.0003 * Wt[a][b] * dx
                F[a][1] += 0.0003 * Wt[a][b] * dy
                over = rb[a] + rb[b] + room - dist
                if over > 0:
                    F[a][0] -= 0.5 * over * dx / dist
                    F[a][1] -= 0.5 * over * dy / dist
        for a in range(nt):
            C[a][0] += F[a][0]
            C[a][1] += F[a][1]
    if not tall:  # inside the box (the tall box is sized to fit afterwards)
        for a in range(nt):
            C[a][0] = min(max(C[a][0], rb[a] + 8), W - rb[a] - 8)
    # dots inside each bubble
    rng = random.Random(5)
    P = [[C[t][0] + rng.gauss(0, 6), C[t][1] + rng.gauss(0, 6)] for t in th]
    n = len(P)
    for _ in range(900):
        F = [[0.05 * (C[th[i]][0] - P[i][0]), 0.05 * (C[th[i]][1] - P[i][1])] for i in range(n)]
        for a, b, s, _ in E:
            if th[a] != th[b]:
                for x, y in ((a, b), (b, a)):
                    dx, dy = C[th[y]][0] - P[x][0], C[th[y]][1] - P[x][1]
                    d = math.hypot(dx, dy) or 1e-6
                    F[x][0] += 4 * s * dx / d
                    F[x][1] += 4 * s * dy / d
        for i in range(n):
            for j in range(i + 1, n):
                dx, dy = P[i][0] - P[j][0], P[i][1] - P[j][1]
                d = math.hypot(dx, dy) or 1e-6
                if d < g + 2:
                    f = 0.6 * (g + 2 - d) / d
                    F[i][0] += f * dx
                    F[i][1] += f * dy
                    F[j][0] -= f * dx
                    F[j][1] -= f * dy
        for i in range(n):
            P[i][0] += F[i][0]
            P[i][1] += F[i][1]
            t = th[i]
            dx, dy = P[i][0] - C[t][0], P[i][1] - C[t][1]
            r, lim = math.hypot(dx, dy), rb[t] - dot - pad * 0.6
            if r > lim:
                P[i] = [C[t][0] + dx / r * lim, C[t][1] + dy / r * lim]
    # then pull apart any dots still too close, keeping each inside its bubble
    for _ in range(400):
        moved = False
        for i in range(n):
            for j in range(i + 1, n):
                dx, dy = P[i][0] - P[j][0], P[i][1] - P[j][1]
                d = math.hypot(dx, dy)
                if d < g - 0.5:
                    if d < 1e-6:
                        dx, dy, d = 1.0, 0.0, 1.0
                    f = (g - d) / d / 2
                    P[i][0] += f * dx; P[i][1] += f * dy
                    P[j][0] -= f * dx; P[j][1] -= f * dy
                    moved = True
        for i in range(n):
            t = th[i]
            dx, dy = P[i][0] - C[t][0], P[i][1] - C[t][1]
            r, lim = math.hypot(dx, dy), rb[t] - dot - pad * 0.6
            if r > lim:
                P[i] = [C[t][0] + dx / r * lim, C[t][1] + dy / r * lim]
        if not moved:
            break
    # theme names
    labels = []
    for t in range(nt):
        size = round(min(16.5, 12.5 + 0.36 * cnt[t]), 1)
        name = themes[t]["name"]
        if len(name) > (16 if tall else 22):  # two lines, split at the space nearest the middle
            cut = min((i for i, ch in enumerate(name) if ch == " "), key=lambda i: abs(i - len(name) / 2), default=None)
            lines = [name[:cut], name[cut + 1:]] if cut else [name]
        else:
            lines = [name]
        lh, w = size * 1.15, max(len(s) for s in lines) * size * 0.56
        if not tall and nt > 2 and abs(math.cos(ang[t])) > 0.9:  # a bubble at the side of the ring: its name outside it
            right = math.cos(ang[t]) > 0
            x = C[t][0] + (rb[t] + 10 if right else -rb[t] - 10)
            y = C[t][1] - (len(lines) - 1) * lh / 2 + size * 0.35
            labels.append(dict(x=round(x, 1), y=round(y, 1), size=size, lines=lines, w=round(w), anchor="start" if right else "end"))
            continue
        # wide: above a bubble in the top half of the ring, below one in the bottom half; tall: the same
        # on the turned ring, so a lower bubble's name sits under it, clear of the link that comes from above
        up = (nt == 1 or math.cos(ang[t]) < 1e-9) if tall else math.sin(ang[t]) < 1e-9
        y = C[t][1] - rb[t] - 8 - (len(lines) - 1) * lh if up else C[t][1] + rb[t] + size + 2
        x, anchor = C[t][0], "middle"
        if tall and nt > 2 and abs(math.sin(ang[t])) > 0.9:  # a bubble at the side: its name leans outward,
            right = math.sin(ang[t]) > 0                      # on two lines if it is wider than the bubble
            x, anchor = (C[t][0] + rb[t] - 4, "end") if right else (C[t][0] - rb[t] + 4, "start")
            if w > 1.6 * rb[t] and " " in name:
                per, wrapped, line = max(8, int(1.6 * rb[t] / (size * 0.56))), [], ""
                for word in name.split():
                    if line and len(line) + 1 + len(word) > per:
                        wrapped.append(line)
                        line = word
                    else:
                        line = (line + " " + word).strip()
                wrapped.append(line)
                if up:  # the last line stays just above the bubble
                    y -= (len(wrapped) - len(lines)) * lh
                lines = wrapped
                w = max(len(s) for s in lines) * size * 0.56
        lb = dict(x=round(x, 1), y=round(y, 1), size=size, lines=lines, w=round(w), anchor=anchor)
        # a name that would sit on another bubble moves away from its own bubble until it is clear
        def hits(lb):
            x0 = lb["x"] - lb["w"] / 2 if lb["anchor"] == "middle" else lb["x"] if lb["anchor"] == "start" else lb["x"] - lb["w"]
            y0, y1 = lb["y"] - lb["size"], lb["y"] + (len(lb["lines"]) - 1) * lh + 3
            return any(math.hypot(min(max(C[j][0], x0), x0 + lb["w"]) - C[j][0], min(max(C[j][1], y0), y1) - C[j][1]) < rb[j] + 2
                       for j in range(nt) if j != t)
        for _ in range(30):
            if not hits(lb):
                break
            lb["y"] = round(lb["y"] + (-2 if up else 2), 1)
        labels.append(lb)
    # trim the box to what is drawn
    top = min(min(l["y"] - l["size"] for l in labels), min(C[t][1] - rb[t] for t in range(nt))) - 8
    bottom = max(max(l["y"] + (len(l["lines"]) - 1) * l["size"] * 1.15 for l in labels),
                 max(C[t][1] + rb[t] for t in range(nt))) + 10
    for p in P:
        p[1] -= top
    for l in labels:
        l["y"] = round(l["y"] - top, 1)
    halos = [dict(x=round(C[t][0], 1), y=round(C[t][1] - top, 1), r=round(rb[t], 1)) for t in range(nt)]
    return [[round(x, 1), round(y, 1)] for x, y in P], labels, halos, int(round(bottom - top))


def timeline(papers, themes, W, H, step=19):
    """A lane per theme (its name in the left margin), a column per year; papers of the same theme and
    year sit in a small grid."""
    left = 46 + 7 * max(len(t["name"]) for t in themes)
    right, top = 40, 8
    y0, y1 = min(p["ynum"] for p in papers), max(p["ynum"] for p in papers)
    span = max(y1 - y0, 1)
    cells, out = {}, [None] * len(papers)
    for i, p in sorted(enumerate(papers), key=lambda ip: ip[1]["key"]):
        cells.setdefault((p["theme"], p["ynum"]), []).append(i)
    # as many columns per year as fit between years (at most 3), then as many rows as needed;
    # lanes grow to hold the tallest cell
    colw = (W - left - right) / span if y1 > y0 else W
    fit = max(1, min(3, int((colw - 4) // step)))
    shape = {c: (min(len(idx), fit), -(-len(idx) // min(len(idx), fit))) for c, idx in cells.items()}
    lane = max((H - top - 50) / len(themes), max(r for _, r in shape.values()) * step + 14)
    for (t, yr), idx in cells.items():
        cx = left + (yr - y0) / span * (W - left - right) if y1 > y0 else (left + W - right) / 2
        cy = top + (t + 0.5) * lane + 8
        cols, rows = shape[(t, yr)]
        for m, i in enumerate(idx):
            r, c = divmod(m, cols)
            out[i] = [round(cx + (c - (cols - 1) / 2) * step, 1), round(cy + (r - (rows - 1) / 2) * step, 1)]
    return out, dict(left=left, right=right, top=top, lane=round(lane, 1), y0=y0, y1=y1), int(top + len(themes) * lane + 50)


def timeline_tall(papers, themes, W, step=19):
    """The timeline turned on its side for narrow screens: a column per theme (its name on top), a row
    per year (years down the left side); papers of the same theme and year sit side by side."""
    left, right = 44, 6
    nt = len(themes)
    colw = (W - left - right) / nt
    # column heads: small enough that the longest word fits its column, then wrapped to the column
    longest = max(len(w) for t in themes for w in t["name"].split())
    fs = round(min(12.5, max(8.5, (colw - 6) / (0.6 * longest))), 1)
    per = max(4, int((colw - 6) // (fs * 0.55)))
    names = []
    for t in themes:
        lines, line = [], ""
        for word in t["name"].split():
            if line and len(line) + 1 + len(word) > per:
                lines.append(line)
                line = word
            else:
                line = (line + " " + word).strip()
        names.append(lines + [line])
    top = 16 + round(fs * 1.2) * (max(len(n) for n in names) - 1) + 18
    y0, y1 = min(p["ynum"] for p in papers), max(p["ynum"] for p in papers)
    cells, out = {}, [None] * len(papers)
    for i, p in sorted(enumerate(papers), key=lambda ip: ip[1]["key"]):
        cells.setdefault((p["theme"], p["ynum"]), []).append(i)
    fit = max(1, int((colw - 8) // step))
    rows = max(-(-len(idx) // fit) for idx in cells.values())
    yh = max(26, rows * step + 8)
    for (t, yr), idx in cells.items():
        cx, cy = left + (t + 0.5) * colw, top + (yr - y0 + 0.5) * yh
        cols = min(len(idx), fit)
        nr = -(-len(idx) // cols)
        for m, i in enumerate(idx):
            r, c = divmod(m, cols)
            out[i] = [round(cx + (c - (cols - 1) / 2) * step, 1), round(cy + (r - (nr - 1) / 2) * step, 1)]
    axis = dict(tall=True, left=left, top=top, colw=round(colw, 1), yh=yh, y0=y0, y1=y1, names=names, fs=fs)
    return out, axis, int(top + (y1 - y0 + 1) * yh + 10)


def fit_width(pos, labels, halos, lo, hi, need=0):
    """Center what is drawn in a box just wide enough for it (between lo and hi, and at least need)."""
    ext = [(l["x"] - l["w"] / 2, l["x"] + l["w"] / 2) if l["anchor"] == "middle" else
           (l["x"], l["x"] + l["w"]) if l["anchor"] == "start" else (l["x"] - l["w"], l["x"]) for l in labels]
    x0 = min(min(h["x"] - h["r"] for h in halos), min(e[0] for e in ext)) - 6
    x1 = max(max(h["x"] + h["r"] for h in halos), max(e[1] for e in ext)) + 6
    W = int(min(hi, max(lo, x1 - x0 + (80 if lo >= 600 else 16), need)))
    dx = W / 2 - (x0 + x1) / 2
    for o in labels + halos:
        o["x"] = round(o["x"] + dx, 1)
    return W, [[round(x + dx, 1), y] for x, y in pos]


# --- output ---------------------------------------------------------------------------------------

def trim(s, words=70):
    w = plain(s).split()
    return " ".join(w) if len(w) <= words else " ".join(w[:words]).rstrip(",;:.") + " …"


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--papers", default=str(HERE / "papers.yaml"))
    ap.add_argument("--themes", default=str(HERE / "themes.yaml"))
    ap.add_argument("--out", default=str(HERE / "site"))
    args = ap.parse_args()

    pdoc, tdoc, papers, themes = load(args.papers, args.themes)
    E = links(papers, tdoc)
    # wide screens: fit the box to what is drawn, but leave the timeline room for every year
    pos, labels, halos, H = bubbles(papers, themes, E, W=1000)
    years = max(p["ynum"] for p in papers) - min(p["ynum"] for p in papers) + 1
    need = 46 + 7 * max(len(t["name"]) for t in themes) + 40 + 46 * years
    W, pos = fit_width(pos, labels, halos, 600, 1600, need)
    H = max(H, 70 * len(themes) + 60)
    tpos, axis, Ht = timeline(papers, themes, W, H)
    H = max(H, Ht)
    wide = dict(W=W, H=H, Ht=H, map=pos, time=tpos, labels=labels, halos=halos, axis=axis)
    # narrow screens: the same map turned on its side
    pos, labels, halos, H = bubbles(papers, themes, E, W=440, H=900, tall=True)
    W, pos = fit_width(pos, labels, halos, 320, 720)
    tpos, axis, Ht = timeline_tall(papers, themes, W)
    tall = dict(W=W, H=H, Ht=Ht, map=pos, time=tpos, labels=labels, halos=halos, axis=axis)

    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    images, home = [], Path(args.papers).resolve().parent
    for p in papers:
        img = str(p.get("image") or "").strip()
        p["image"] = img
        if not img or re.match(r"https?://", img):  # a web address is used as it is
            continue
        src = (home / img).resolve()
        if home not in src.parents:
            fail(f"papers.yaml: the image for '{p['key']}' must be inside this folder (e.g. images/{p['key']}.png), "
                 f"or a web address: {img}")
        if not src.is_file():
            fail(f"papers.yaml: image for '{p['key']}' not found: {img}")
        rel = src.relative_to(home).as_posix()
        p["image"] = rel
        images.append((src, rel))
    data = dict(
        owner=pdoc.get("name") or "", layouts=dict(wide=wide, tall=tall),
        themes=[dict(id=slug(t["name"]), name=t["name"], color=t.get("color") or COLORS[k % len(COLORS)])
                for k, t in enumerate(themes)],
        papers=[dict(
            t=plain(p["title"]), h=plain(p.get("handle")), a=[str(x) for x in p.get("authors") or []],
            v=plain(p.get("venue")), y=p["ylabel"], w=str(p.get("status", "published")).lower().startswith("work"),
            u=str(p.get("url") or "").strip(), s=plain(p.get("summary")), ab=trim(p.get("abstract")), f=p.get("image") or "",
            th=p["theme"]) for i, p in enumerate(papers)],
        links=E,
    )
    css = (HERE / "src" / "map.css").read_text(encoding="utf-8")
    js = (HERE / "src" / "map.js").read_text(encoding="utf-8")
    js = js.replace("/*DATA*/null", json.dumps(data, ensure_ascii=True, separators=(",", ":")), 1)
    js = js.replace('/*CSS*/""', json.dumps(css, ensure_ascii=True), 1)
    (out / "research-map.js").write_text(js, encoding="utf-8")
    page = (HERE / "src" / "page.html").read_text(encoding="utf-8")
    esc = lambda s: str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    bold = lambda s: re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)  # **word** in the intro
    title = pdoc.get("title") or (f"{pdoc['name']}: research map" if pdoc.get("name") else "Research map")
    page = (page.replace("{{title}}", esc(title))
                .replace("{{intro}}", f"<p class=\"intro\">{bold(esc(pdoc['intro']))}</p>" if pdoc.get("intro") else ""))
    (out / "index.html").write_text(page, encoding="utf-8")
    for src, rel in images:
        dst = out / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        if dst.resolve() != src:
            shutil.copyfile(src, dst)
    cross = sum(papers[a]["theme"] != papers[b]["theme"] for a, b, _, _ in E)
    print(f"{len(papers)} papers, {len(themes)} theme{'s' * (len(themes) != 1)}, {len(E)} links ({cross} across themes) -> "
          f"{out / 'index.html'} and {out / 'research-map.js'}")


if __name__ == "__main__":
    main()
