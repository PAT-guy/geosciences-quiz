"""Génère le cache du site et la version autonome avec Python 3."""
import hashlib
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent
html = (root / "index.html").read_text(encoding="utf-8")
scripts = re.findall(r'<script src="([^"]+)"></script>', html)
assets = ["index.html", "manifest.json", "css/style.css", *scripts]
version = hashlib.sha256()
for path in assets:
    version.update((root / path).read_bytes())

cache = "const version = " + json.dumps(version.hexdigest()[:16]) + ";\n"
cache += "const assets = " + json.dumps(assets, indent=2) + ";\n"
(root / "assets.js").write_text(cache, encoding="utf-8")

html = html.replace('<link rel="manifest" href="manifest.json">', "")
css = (root / "css/style.css").read_text(encoding="utf-8")
html = html.replace('<link rel="stylesheet" href="css/style.css">', f"<style>{css}</style>")
for path in scripts:
    code = (root / path).read_text(encoding="utf-8")
    code = re.sub(r"</script", r"<\\/script", code, flags=re.I)
    html = html.replace(f'<script src="{path}"></script>', f"<script>{code}</script>")
out = root / "dist"
out.mkdir(exist_ok=True)
(out / "geosciences-quiz.html").write_text(html, encoding="utf-8")
