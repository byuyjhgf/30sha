#!/usr/bin/env python3
"""v20 云端清单：直接以 6070 静态根为准，格式 plain-v1；含 legacy2/single-legacy。

target 是 APK 覆盖层内部路径（new/... 或 shared/...）；url 是站点根路径。
只登记 APK 真正内置的文件，避免把 update/download/备份/tar 拉进覆盖层。
"""
import os, hashlib, json, gzip, time
from urllib.parse import quote

ROOT = os.environ.get("NONAME_ROOT", "/mnt/sdcard/WMX-1.11.6")
OUT = os.path.join(ROOT, "apk")
SKIP_TOP = {"apk", "download", "legacy2", "single-legacy", "online2", "image", "audio", "font", ".git"}


def sha(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        while True:
            b = f.read(1024 * 1024)
            if not b:
                break
            h.update(b)
    return h.hexdigest()


def skip(name):
    return (name.startswith(".") or ".bak" in name or name.startswith("backup-")
            or name.startswith("online-packs") or name == "bundled.json"
            or name.startswith("30sha-source") or name in ("apk-launcher-raw", "apk-update-raw"))


files = []
seen = set()


def add(target, url, h, size):
    target = target.replace("/node_modules/.pnpm/", "/node_modules/_pnpm/")
    if target in seen:
        return
    seen.add(target)
    files.append({"target": target, "url": url, "sha256": h, "size": size})


# 共享媒体/字体/扩展：APK 内部统一放 shared/
for sub in ("image", "audio", "font"):
    base = os.path.join(ROOT, sub)
    if not os.path.isdir(base):
        continue
    for dp, _, fs in os.walk(base):
        for f in fs:
            if skip(f):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, ROOT).replace(os.sep, "/")
            add("shared/" + rel, "/" + quote(rel, safe="/"), sha(p), os.path.getsize(p))
    print("shared", sub, len(files), flush=True)

# 启动/更新页由 raw 路由提供（避免网关给 HTML 注入脚本导致哈希不符）
for name, raw_url in (("update.html", "/apk-update-raw"), ("launcher.html", "/apk-launcher-raw")):
    p = os.path.join(ROOT, name)
    if os.path.isfile(p):
        add(name, raw_url, sha(p), os.path.getsize(p))

# 旧版：legacy2 -> APK old/，single-legacy -> APK old_single/
for top, target_prefix, public_prefix in (("legacy2", "old", "/legacy2/"), ("single-legacy", "old_single", "/single-legacy/")):
    base = os.path.join(ROOT, top)
    if not os.path.isdir(base):
        continue
    for dp, dirs, fs in os.walk(base):
        dirs[:] = [d for d in dirs if d != ".git" and (not d.startswith(".") or d == ".pnpm")]
        for f in fs:
            if skip(f):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, base).replace(os.sep, "/")
            add(target_prefix + "/" + rel, public_prefix + quote(rel, safe="/"), sha(p), os.path.getsize(p))
    print("old", top, len(files), flush=True)

# new：6070 全部代码/页面/配置/依赖
for dp, dirs, fs in os.walk(ROOT):
    rel_dir = os.path.relpath(dp, ROOT)
    if rel_dir == ".":
        dirs[:] = [d for d in dirs if d not in SKIP_TOP]
    dirs[:] = [d for d in dirs if d != ".git" and not d.startswith(".") or d == ".pnpm"]
    for f in fs:
        if skip(f):
            continue
        p = os.path.join(dp, f)
        rel = os.path.relpath(p, ROOT).replace(os.sep, "/")
        if rel in ("launcher.html", "update.html"):
            continue
        if rel.split("/", 1)[0] in ("image", "audio", "font"):
            continue
        if rel.startswith(("download/", "apk/")):
            continue
        add("new/" + rel, "/" + quote(rel, safe="/"), sha(p), os.path.getsize(p))

files.sort(key=lambda x: x["target"])
out = {
    "format": "plain-v1",
    "version": time.strftime("%Y%m%d%H%M%S"),
    "generated": int(time.time() * 1000),
    "files": files,
    "deleted": [],
    "plugins": [],
}
raw = json.dumps(out, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
os.makedirs(OUT, exist_ok=True)
with open(os.path.join(OUT, "manifest.json"), "wb") as f:
    f.write(raw)
with gzip.open(os.path.join(OUT, "manifest.json.gz"), "wb", compresslevel=6) as f:
    f.write(raw)
with open(os.path.join(OUT, "version.txt"), "w") as f:
    f.write(out["version"] + "\n")
print("files", len(files), "raw", len(raw), "gz", os.path.getsize(os.path.join(OUT, "manifest.json.gz")), "version", out["version"])
