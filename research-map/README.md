# Research map

The map at the top of the Publications page, made with
[research-map](https://github.com/xuyiqing/research-map) by Yiqing Xu (MIT license; `build.py`,
`src/` and `LICENSE` are copied from it unchanged).

- `papers.yaml` is generated from `_publications/` by `from_publications.py`: don't edit it by hand.
  A publication can set `map_handle:` (short hover label) and `map_status: working` in its front matter.
- `themes.yaml` says which theme each paper belongs to. A new publication must be added to a theme,
  or the build stops and names it.

After changing a publication or a theme:

```bash
pip install pyyaml
bash research-map/update.sh   # writes assets/js/research-map.js; commit that file
```

GitHub Pages serves the committed `assets/js/research-map.js`; this folder is excluded from the Jekyll build.
