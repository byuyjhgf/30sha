#!/usr/bin/env python3
"""生成 encrypted-v1 加密云更新发布目录和清单。

用法示例：
  python3 tools/make_encrypted_release.py \
    --out work/encrypted-release-20261214 \
    --version 20261214001327 \
    --url-prefix /apk/encrypted-v1 \
    --file new/index.html=/path/to/new-index.html

每个 --file 参数是 target=source：
  target 是 APK 覆盖层路径，例如 new/index.html
  source 是未加密的源文件
代码类文件会写成 NMF1 + AES-256-GCM；图片/音频/字体原样复制。
生成的 manifest 只包含显式传入的文件，适合做“只发布本次改动”的增量清单。
"""
from __future__ import annotations

import argparse
import gzip
import hashlib
import json
import os
import sys
import time
from pathlib import Path

from cryptography.hazmat.primitives.ciphers.aead import AESGCM

ROOT = Path(__file__).resolve().parent.parent
KEY = bytes.fromhex((ROOT / "tools" / "enc_key.hex").read_text().strip())
MAGIC = b"NMF1"
CODE_EXTS = {".js", ".mjs", ".cjs", ".html", ".htm", ".css", ".json", ".map", ".ts", ".vue"}


def clean_target(value: str) -> str:
    s = value.replace("\\", "/").strip()
    while s.startswith("/"):
        s = s[1:]
    if not s or ".." in s.split("/") or "\x00" in s:
        raise ValueError("invalid target: %r" % value)
    return s


def encrypt_bytes(data: bytes) -> bytes:
    if data.startswith(MAGIC):
        return data
    nonce = os.urandom(12)
    return MAGIC + nonce + AESGCM(KEY).encrypt(nonce, data, None)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True, help="发布目录")
    ap.add_argument("--version", default=time.strftime("%Y%m%d%H%M%S"))
    ap.add_argument("--url-prefix", default="/apk/encrypted-v1")
    ap.add_argument("--file", action="append", default=[], metavar="TARGET=SOURCE")
    args = ap.parse_args()

    out = Path(args.out)
    files = []
    for spec in args.file:
        if "=" not in spec:
            raise SystemExit("--file 需要 TARGET=SOURCE: " + spec)
        target_raw, source_raw = spec.split("=", 1)
        target = clean_target(target_raw)
        source = Path(source_raw)
        if not source.is_file():
            raise SystemExit("source missing: " + str(source))
        raw = source.read_bytes()
        payload = encrypt_bytes(raw) if source.suffix.lower() in CODE_EXTS else raw
        dest = out / "encrypted-v1" / target
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(payload)
        files.append({
            "target": target,
            "url": args.url_prefix.rstrip("/") + "/" + target,
            "sha256": hashlib.sha256(payload).hexdigest(),
            "size": len(payload),
        })

    files.sort(key=lambda x: x["target"])
    manifest = {
        "format": "encrypted-v1",
        "version": args.version,
        "generated": int(time.time() * 1000),
        "files": files,
    }
    raw = json.dumps(manifest, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    out.mkdir(parents=True, exist_ok=True)
    (out / "manifest.json").write_bytes(raw)
    with gzip.open(out / "manifest.json.gz", "wb", compresslevel=6) as f:
        f.write(raw)
    print("version=" + args.version)
    print("files=" + str(len(files)))
    print("manifest_gz=" + str((out / "manifest.json.gz").stat().st_size))
    for item in files:
        print(item["target"], item["size"], item["sha256"])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
