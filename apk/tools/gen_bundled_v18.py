#!/usr/bin/env python3
"""生成 APK 内置资源清单：必须覆盖 assets/web 下所有实际资源（含图片/音频/字体/扩展）。"""
from pathlib import Path
import hashlib, json, time

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets-v18"
OUT = ASSETS / "web" / "bundled.json"

def sha(p):
    h = hashlib.sha256()
    with p.open("rb") as f:
        while True:
            b = f.read(1024 * 1024)
            if not b:
                break
            h.update(b)
    return h.hexdigest()

def skip(p):
    n = p.name
    return (n == ".DS_Store" or n == "bundled.json" or n.startswith(".")
            or n.endswith(".bak") or ".bak-" in n or n.startswith("backup-"))

files = {}
for prefix in ("new", "old", "old_single", "shared"):
    base = ASSETS / "web" / prefix
    if not base.is_dir():
        continue
    for p in sorted(base.rglob("*")):
        if not p.is_file() or skip(p):
            continue
        rel_obj = p.relative_to(base)
        if any(part.startswith('.') for part in rel_obj.parts):
            continue
        rel = rel_obj.as_posix()
        files[f"{prefix}/{rel}"] = sha(p)

for name in ("launcher.html", "update.html"):
    p = ASSETS / name
    if p.is_file():
        files[name] = sha(p)

out = {
    "version": "final-" + time.strftime("%Y%m%d%H%M%S"),
    "files": dict(sorted(files.items())),
}
OUT.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("bundled files", len(files), "bytes", OUT.stat().st_size, "version", out["version"])
