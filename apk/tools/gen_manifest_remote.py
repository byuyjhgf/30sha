#!/usr/bin/env python3
# 生成 APK 云更新清单：统一根目录 + 单文件兼容版。
# target 是 APK 覆盖层内部路径（new/... 或 shared/...），url 是服务器根路径下载地址。
import os, hashlib, json, gzip, time
from urllib.parse import quote

ROOT = "/mnt/sdcard/WMX-1.11.6"
SKIP_TOP = {"legacy2", "single-legacy", "apk", "online2", "image", "audio", "font", "extension", ".git"}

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
            or name.startswith("online-packs") or name == "bundled.json")

files = []
seen = set()

def add(target, url, h, size):
    # AAPT 不打包隐藏目录；APK 内置使用 _pnpm，清单 target 必须同步映射，
    # 否则更新会下到 .pnpm，而运行时只读 _pnpm。
    target = target.replace("/node_modules/.pnpm/", "/node_modules/_pnpm/")
    if target in seen:
        return
    seen.add(target)
    files.append({"target": target, "url": url, "sha256": h, "size": size})

# 共享媒体：只登记一次，APK 内部放在 shared/，URL 走站点根路径
for sub in ("image", "audio", "font", "extension"):
    base = os.path.join(ROOT, sub)
    if not os.path.isdir(base):
        continue
    for dp, _, fs in os.walk(base):
        for f in fs:
            p = os.path.join(dp, f)
            if skip(f):
                continue
            rel = os.path.relpath(p, ROOT).replace(os.sep, "/")
            add("shared/" + rel, "/" + quote(rel, safe="/"), sha(p), os.path.getsize(p))
    print("shared", sub, "done", len(files), flush=True)

# 启动更新页与游戏首页走 raw 路由，避免网关给 HTML 注入脚本导致哈希不符
for name, raw_url in (("update.html", "/apk-update-raw"), ("launcher.html", "/apk-launcher-raw")):
    p = os.path.join(ROOT, name)
    if os.path.isfile(p):
        add(name, raw_url, sha(p), os.path.getsize(p))

# 统一运行的代码/页面/配置：target 前缀固定 new/，不再有 old / old_single
for dp, dirs, fs in os.walk(ROOT):
    rel_dir = os.path.relpath(dp, ROOT)
    if rel_dir == ".":
        dirs[:] = [d for d in dirs if d not in SKIP_TOP]
    dirs[:] = [d for d in dirs if d != ".git"]
    for f in fs:
        if skip(f):
            continue
        p = os.path.join(dp, f)
        rel = os.path.relpath(p, ROOT).replace(os.sep, "/")
        if rel in ("launcher.html", "update.html"):
            continue
        if rel.split("/", 1)[0] in ("image", "audio", "font", "extension"):
            continue
        add("new/" + rel, "/" + quote(rel, safe="/"), sha(p), os.path.getsize(p))
    if rel_dir == ".":
        print("root files done", len(files), flush=True)

files.sort(key=lambda x: x["target"])

def read_json(path, default):
    try:
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return default

baseline = read_json(os.path.join(ROOT, "apk", "baseline.json"), {})
baseline_targets = set((baseline.get("files") or {}).keys()) if isinstance(baseline, dict) else set()
prev = read_json(os.path.join(ROOT, "apk", "manifest.json"), {})
prev_targets = {f.get("target") for f in (prev.get("files") or []) if f.get("target")}
old_deleted_raw = read_json(os.path.join(ROOT, "apk", "deleted.json"), [])
old_deleted = set(old_deleted_raw.get("targets") or []) if isinstance(old_deleted_raw, dict) else set(old_deleted_raw or [])
current_targets = {f["target"] for f in files}
deleted = sorted((baseline_targets | prev_targets | old_deleted) - current_targets)

plugins = []
plugin_dir = os.path.join(ROOT, "apk", "plugins")
if os.path.isdir(plugin_dir):
    for name in sorted(os.listdir(plugin_dir)):
        if not name.lower().endswith(".apk") or name.startswith("."):
            continue
        p = os.path.join(plugin_dir, name)
        if os.path.isfile(p):
            plugins.append({"name": name, "url": "/apk-plugin-" + quote(name), "sha256": sha(p), "size": os.path.getsize(p)})

out = {"format": os.environ.get("NONAME_MANIFEST_FORMAT", "plain-v1"), "version": time.strftime("%Y%m%d%H%M%S"), "generated": int(time.time() * 1000),
       "files": files, "deleted": deleted, "plugins": plugins}
raw = json.dumps(out, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
os.makedirs(os.path.join(ROOT, "apk"), exist_ok=True)
with open(os.path.join(ROOT, "apk", "manifest.json"), "wb") as f:
    f.write(raw)
with gzip.open(os.path.join(ROOT, "apk", "manifest.json.gz"), "wb", compresslevel=6) as f:
    f.write(raw)
with open(os.path.join(ROOT, "apk", "deleted.json"), "w", encoding="utf-8") as f:
    json.dump(deleted, f, ensure_ascii=False, separators=(",", ":"))
with open(os.path.join(ROOT, "apk", "version.txt"), "w") as f:
    f.write(out["version"] + "\n")
print("files", len(files), "deleted", len(deleted), "raw", len(raw),
      "gz", os.path.getsize(os.path.join(ROOT, "apk", "manifest.json.gz")), flush=True)
