"""Génère le cache du site et la version autonome avec Python 3."""
import base64
import hashlib
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent
html = (root / "index.html").read_text(encoding="utf-8")
# Scripts lus au démarrage et scripts chargés à la demande (js/chargement.js).
tag = re.compile(r'<script (?:type="text/plain" data-pack="[^"]+" data-)?src="([^"]+)"></script>')
scripts = tag.findall(html)
icons = [f"icones/{path.name}" for path in sorted((root / "icones").glob("*.png"))]
images = [f"images/{path.name}" for path in sorted((root / "images").glob("*.jpg"))]
assets = ["index.html", "manifest.json", "css/style.css", *icons, *images, *scripts]
version = hashlib.sha256()
for path in assets:
    version.update((root / path).read_bytes())

cache = "const version = " + json.dumps(version.hexdigest()[:16]) + ";\n"
cache += "const assets = " + json.dumps(assets, indent=2) + ";\n"
(root / "assets.js").write_text(cache, encoding="utf-8")

html = html.replace('<link rel="manifest" href="manifest.json">', "")
css = (root / "css/style.css").read_text(encoding="utf-8")
html = html.replace('<link rel="stylesheet" href="css/style.css">', f"<style>{css}</style>")
icon = base64.b64encode((root / "icones/iphone-180.png").read_bytes()).decode()
html = html.replace("icones/iphone-180.png", f"data:image/png;base64,{icon}")


def inline(match):
    code = (root / match[1]).read_text(encoding="utf-8")
    return "<script>" + re.sub(r"</script", r"<\\/script", code, flags=re.I) + "</script>"


html = tag.sub(inline, html)
out = root / "dist"
out.mkdir(exist_ok=True)
(out / "geosciences-quiz.html").write_text(html, encoding="utf-8")
