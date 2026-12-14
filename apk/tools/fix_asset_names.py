#!/usr/bin/env python3
"""AAPT2 会把少数非 ASCII 资源名按 CP437 写进 ZIP。这里把缺失的原名文件
以 UTF-8 ZipEntry 追加回 APK；只追加，不删除 AAPT2 生成的条目。"""
import json, os, sys, zipfile

apk = sys.argv[1]
assets = sys.argv[2]
manifest = json.load(open(os.path.join(assets, 'web', 'bundled.json'), encoding='utf-8'))['files']
with zipfile.ZipFile(apk, 'r') as z:
    names = set(z.namelist())
need = []
for rel in manifest:
    arc = ('assets/' + rel) if rel in ('launcher.html', 'update.html') else ('assets/web/' + rel)
    if arc not in names:
        local = os.path.join(assets, rel) if rel in ('launcher.html', 'update.html') else os.path.join(assets, 'web', rel)
        if os.path.isfile(local):
            need.append((local, arc))
print('missing to append:', len(need))
if not need:
    sys.exit(0)
with zipfile.ZipFile(apk, 'a', compression=zipfile.ZIP_STORED, allowZip64=True) as z:
    for local, arc in need:
        z.write(local, arc)
print('appended:', len(need))
