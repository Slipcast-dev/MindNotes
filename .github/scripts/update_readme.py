#!/usr/bin/env python3
"""Keeps README download links and download/version badges current.

- In README.md and README.ru.md, rewrites every `href="..."><!--dl:<product>-->` to the
  latest installer (.dmg or .ipa) of that product (direct download, no trip through the Releases page).
- Writes shields.io endpoint JSON files (<product>-version.json, <product>-downloads.json,
  total-downloads.json) into the directory given as the first argument.

Products are told apart by tag prefix: app `v…`, iPad `ipad-v…`, iPhone `iphone-v…`, MindNotes Web Clipper `webclipper-v…`, GitHub `github-v…`, Agents `agents-v…`.
Downloads count installer files only (.dmg, and .ipa for iPad and iPhone), summed over all releases of the product.
"""
import json, os, pathlib, re, sys, urllib.request

REPO = os.environ.get("GITHUB_REPOSITORY", "Slipcast-dev/MindNotes")
PRODUCTS = {"app": "v", "ipad": "ipad-v", "iphone": "iphone-v", "webclipper": "webclipper-v", "github": "github-v", "agents": "agents-v"}
ROOT = pathlib.Path(__file__).resolve().parents[2]
READMES = [ROOT / "README.md", ROOT / "README.ru.md"]


def fetch_releases():
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "readme-updater"}
    if os.environ.get("GITHUB_TOKEN"):
        headers["Authorization"] = f"Bearer {os.environ['GITHUB_TOKEN']}"
    releases, page = [], 1
    while True:
        req = urllib.request.Request(f"https://api.github.com/repos/{REPO}/releases?per_page=100&page={page}", headers=headers)
        with urllib.request.urlopen(req, timeout=30) as r:
            batch = json.load(r)
        releases += batch
        if len(batch) < 100:
            return releases
        page += 1


def product_of(tag):
    for name, prefix in sorted(PRODUCTS.items(), key=lambda kv: -len(kv[1])):
        if re.fullmatch(re.escape(prefix) + r"\d[\w.\-]*", tag):
            return name
    return None


def short(n):
    for div, suffix in ((1_000_000, "M"), (1_000, "k")):
        if n >= div:
            return f"{n / div:.1f}".rstrip("0").rstrip(".") + suffix
    return str(n)


def main():
    out = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / ".github" / "badges"
    out.mkdir(parents=True, exist_ok=True)
    stats = {p: {"downloads": 0, "latest": None} for p in PRODUCTS}
    for rel in fetch_releases():
        product = product_of(rel["tag_name"])
        if not product or rel["draft"]:
            continue
        dmgs = [a for a in rel["assets"] if a["name"].endswith((".dmg", ".ipa"))]
        stats[product]["downloads"] += sum(a["download_count"] for a in dmgs)
        if rel["prerelease"] or not dmgs:
            continue
        cur = stats[product]["latest"]
        if cur is None or rel["published_at"] > cur["published_at"]:
            stats[product]["latest"] = {"published_at": rel["published_at"], "tag": rel["tag_name"],
                                        "version": rel["tag_name"][len(PRODUCTS[product]):],
                                        "url": dmgs[0]["browser_download_url"]}

    def badge(name, label, message, color):
        (out / f"{name}.json").write_text(json.dumps(
            {"schemaVersion": 1, "label": label, "message": message, "color": color}, ensure_ascii=False) + "\n")

    total = 0
    for product, s in stats.items():
        total += s["downloads"]
        badge(f"{product}-downloads", "downloads", short(s["downloads"]), "FF3B4E")
        badge(f"{product}-version", "version", s["latest"]["version"] if s["latest"] else "—", "2A1630")
    badge("total-downloads", "downloads", short(total), "FF3B4E")

    for readme in READMES:
        text = original = readme.read_text()
        for product, s in stats.items():
            url = s["latest"]["url"] if s["latest"] else f"https://github.com/{REPO}/releases"
            text = re.sub(rf'href="[^"]*"(><!--dl:{product}-->)', rf'href="{url}"\1', text)
        if text != original:
            readme.write_text(text)
            print(f"updated {readme.name}")

    print(json.dumps({p: {"downloads": s["downloads"], "latest": s["latest"] and s["latest"]["tag"]}
                      for p, s in stats.items()}, ensure_ascii=False))


if __name__ == "__main__":
    main()
