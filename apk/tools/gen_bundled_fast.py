#!/usr/bin/env python3
"""快速生成 bundled.json：非代码媒体沿用旧清单哈希，只重算代码/新增文件。"""
from pathlib import Path
import hashlib, json, time

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
OUT = ASSETS / "web" / "bundled.json"
OLD = ROOT / "build" / "bundled.v9.bak"
CODE = {".js", ".mjs", ".cjs", ".html", ".htm", ".css", ".json", ".map", ".ts", ".vue"}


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


old = {}
try:
    old = (json.loads(OLD.read_text(encoding="utf-8")).get("files") or {})
except Exception:
    pass

files = {}
reused = hashed = 0
for prefix in ("new", "old", "old_single", "shared"):
    base = ASSETS / "web" / prefix
    if not base.is_dir():
        continue
    for p in sorted(base.rglob("*")):
        if not p.is_file() or skip(p):
            continue
        rel_obj = p.relative_to(base)
        if any(part.startswith(".") for part in rel_obj.parts):
            continue
        key = f"{prefix}/{rel_obj.as_posix()}"
        if key in old and p.suffix.lower() not in CODE:
            files[key] = old[key]
            reused += 1
        else:
            files[key] = sha(p)
            hashed += 1

out = {"version": "final-" + time.strftime("%Y%m%d%H%M%S"), "files": dict(sorted(files.items()))}
OUT.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("files", len(files), "reused", reused, "hashed", hashed, "bytes", OUT.stat().st_size, "version", out["version"])
