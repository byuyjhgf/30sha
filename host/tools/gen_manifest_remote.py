#!/usr/bin/env python3
# 生成 APK 云更新清单：target 是 APK 覆盖层路径，url 是服务器下载地址。
import os, hashlib, json, gzip, time, sys
from urllib.parse import quote

ROOT = "/mnt/sdcard/WMX-1.11.6-online"
ROOTS = {
    "new": (ROOT, "/online2/"),
    "old": (ROOT + "/legacy2", "/legacy2/"),
    "old_single": (ROOT + "/single-legacy", "/single-legacy/"),
}
SKIP_TOP_NEW = {"legacy2", "single-legacy", "apk", "online2"}

def sha(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        while True:
            b = f.read(1024 * 1024)
            if not b:
                break
            h.update(b)
    return h.hexdigest()

def norm_target(rel):
    return rel.replace("/.pnpm/", "/_pnpm/")

def skip(name):
    # 备份、临时文件、点文件都不属于游戏资源，绝不写进清单
    return (name.startswith(".") or ".bak" in name or name.startswith("backup-")
            or name.startswith("online-packs") or name == "bundled.json")

# 先给共享目录建哈希：新版的图片/音频/字体/扩展
shared = {}
shared_files = []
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
            shared[rel] = (sha(p), os.path.getsize(p))
            shared_files.append(rel)
print("shared", len(shared), flush=True)

files = []
seen = set()

def add(target, url, h, size):
    target = norm_target(target)
    if target in seen:
        return
    seen.add(target)
    files.append({"target": target, "url": url, "sha256": h, "size": size})

# 共享文件只登记一次，URL 用新版根路径
for rel in shared_files:
    h, size = shared[rel]
    add("shared/" + rel, "/online2/" + quote(rel, safe="/"), h, size)

# 启动更新页与游戏首页都纳入云更新：必须走 raw 路由，避免网关给 HTML 注入脚本导致哈希不符。
for name, raw_url in (("update.html", "/apk-update-raw"), ("launcher.html", "/apk-launcher-raw")):
    p = ROOT + "/" + name
    if os.path.isfile(p):
        add(name, raw_url, sha(p), os.path.getsize(p))

for root, (base, prefix) in ROOTS.items():
    for dp, dirs, fs in os.walk(base):
        if root == "new":
            dirs[:] = [d for d in dirs if d not in SKIP_TOP_NEW]
        dirs[:] = [d for d in dirs if d != ".git"]
        for f in fs:
            if skip(f):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, base).replace(os.sep, "/")
            # 根启动页由上面的 raw target 负责；new 根里的同名文件只是重复副本
            if rel in ("launcher.html", "update.html"):
                continue
            # 跳过旧/单机根里重复的媒体和扩展：能共享就共享
            if rel.startswith(("image/", "audio/", "font/", "extension/")):
                if rel in shared and shared[rel][0] == sha(p):
                    continue
            h = sha(p)
            size = os.path.getsize(p)
            add(root + "/" + rel, prefix + quote(rel, safe="/"), h, size)
    print(root, "done", len(files), flush=True)

files.sort(key=lambda x: x["target"])

# 删除墓碑：基线（当前 APK 内置清单）+ 上一次清单 + 历史删除集合，
# 全部减去这次仍然存在的目标，就是需要让 APK 停止提供的文件。
def read_json(path, default):
    try:
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return default

baseline = read_json(ROOT + "/apk/baseline.json", {})
baseline_targets = set((baseline.get("files") or {}).keys()) if isinstance(baseline, dict) else set()
prev = read_json(ROOT + "/apk/manifest.json", {})
prev_targets = {f.get("target") for f in (prev.get("files") or []) if f.get("target")}
old_deleted_raw = read_json(ROOT + "/apk/deleted.json", [])
if isinstance(old_deleted_raw, dict):
    old_deleted = set(old_deleted_raw.get("targets") or [])
else:
    old_deleted = set(old_deleted_raw or [])
current_targets = {f["target"] for f in files}
deleted = sorted((baseline_targets | prev_targets | old_deleted) - current_targets)

# 可选插件：apk/plugins/*.apk，由宿主按内置证书 pin 校验后热加载。
plugins = []
plugin_dir = os.path.join(ROOT, "apk", "plugins")
if os.path.isdir(plugin_dir):
    for name in sorted(os.listdir(plugin_dir)):
        if not name.lower().endswith(".apk") or name.startswith("."):
            continue
        p = os.path.join(plugin_dir, name)
        if not os.path.isfile(p):
            continue
        plugins.append({
            "name": name,
            "url": "/apk-plugin-" + quote(name),
            "sha256": sha(p),
            "size": os.path.getsize(p),
        })

out = {"version": time.strftime("%Y%m%d%H%M%S"), "generated": int(time.time() * 1000),
       "files": files, "deleted": deleted, "plugins": plugins}
raw = json.dumps(out, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
with open(ROOT + "/apk/manifest.json", "wb") as f:
    f.write(raw)
with gzip.open(ROOT + "/apk/manifest.json.gz", "wb", compresslevel=6) as f:
    f.write(raw)
with open(ROOT + "/apk/deleted.json", "w", encoding="utf-8") as f:
    json.dump(deleted, f, ensure_ascii=False, separators=(",", ":"))
with open(ROOT + "/apk/version.txt", "w") as f:
    f.write(out["version"] + "\n")
print("files", len(files), "deleted", len(deleted), "raw", len(raw), "gz", os.path.getsize(ROOT + "/apk/manifest.json.gz"), flush=True)
