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
    return (name.startswith("index.html.bak") or name.startswith("backup-")
            or name.startswith("online-packs") or name in (".DS_Store",))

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
            # 跳过旧/单机根里重复的媒体和扩展：能共享就共享
            if rel.startswith(("image/", "audio/", "font/", "extension/")):
                if rel in shared and shared[rel][0] == sha(p):
                    continue
            h = sha(p)
            size = os.path.getsize(p)
            add(root + "/" + rel, prefix + quote(rel, safe="/"), h, size)
    print(root, "done", len(files), flush=True)

files.sort(key=lambda x: x["target"])
out = {"version": time.strftime("%Y%m%d%H%M%S"), "generated": int(time.time() * 1000), "files": files}
raw = json.dumps(out, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
with open(ROOT + "/apk/manifest.json", "wb") as f:
    f.write(raw)
with gzip.open(ROOT + "/apk/manifest.json.gz", "wb", compresslevel=6) as f:
    f.write(raw)
with open(ROOT + "/apk/version.txt", "w") as f:
    f.write(out["version"] + "\n")
print("files", len(files), "raw", len(raw), "gz", os.path.getsize(ROOT + "/apk/manifest.json.gz"), flush=True)
