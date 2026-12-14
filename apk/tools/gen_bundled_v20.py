#!/usr/bin/env python3
"""v20 内置资源清单：覆盖 assets-v20/web/new + shared + old + old_single + 管理员脚本 + 启动/更新页。

files: rel -> SHA-256（云端差异更新使用）
meta:  rel -> {size, crc32}（APK 启动完整性校验直接读 ZIP 中央目录，避免每次读 1.2GB）
"""
from pathlib import Path
import hashlib, json, time, zlib

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets-v20" 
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


def crc(p):
    v = 0
    with p.open("rb") as f:
        while True:
            b = f.read(1024 * 1024)
            if not b:
                break
            v = zlib.crc32(b, v)
    return v & 0xFFFFFFFF


def skip(p):
    n = p.name
    return (n == ".DS_Store" or n == "bundled.json" or n.startswith(".")
            or n.endswith(".bak") or ".bak-" in n or n.startswith("backup-"))


files = {}
meta = {}
for prefix in ("new", "shared", "old", "old_single"):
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
        key = f"{prefix}/{rel}"
        files[key] = sha(p)
        meta[key] = {"size": p.stat().st_size, "crc32": crc(p)}

# 根级管理员脚本：APK 离线时 intercept 会从 assets/web/__online-admin.js 读取
admin = ASSETS / "web" / "__online-admin.js"
if admin.is_file():
    files["__online-admin.js"] = sha(admin)
    meta["__online-admin.js"] = {"size": admin.stat().st_size, "crc32": crc(admin)}

for name in ("launcher.html", "update.html"):
    p = ASSETS / name
    if p.is_file():
        files[name] = sha(p)
        meta[name] = {"size": p.stat().st_size, "crc32": crc(p)}

out = {
    "version": "v20-6070-full-" + time.strftime("%Y%m%d%H%M%S"),
    "files": dict(sorted(files.items())),
    "meta": dict(sorted(meta.items())),
}
OUT.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("bundled files", len(files), "bytes", OUT.stat().st_size, "version", out["version"])
