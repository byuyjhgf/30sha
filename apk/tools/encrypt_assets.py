#!/usr/bin/env python3
"""把 APK 内置网页中的可读代码/配置加密，图片、音频、字体保持原样。

格式：NMF1 + 12 字节随机 IV + AES-256-GCM 密文（JCE 的 GCM 会把 16 字节认证标签附在末尾）。
只处理 assets/web 下指定扩展名；bundled.json 永不加密。
密钥从 tools/enc_key.hex 读取，必须与 MainActivity.java 里的 ENC_KEY 一致。
"""
from pathlib import Path
import os
import sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

ROOT = Path(__file__).resolve().parent.parent
ASSETS_WEB = ROOT / "assets" / "web"
KEY = bytes.fromhex((ROOT / "tools" / "enc_key.hex").read_text().strip())
MAGIC = b"NMF1"
EXTS = {".js", ".mjs", ".cjs", ".html", ".htm", ".css", ".json", ".map", ".ts", ".vue"}
SKIP_NAMES = {"bundled.json"}
SKIP_DIRS = {".pnpm"}  # APK 实际使用 _pnpm；隐藏目录不参与打包


def should_encrypt(p: Path) -> bool:
    if p.name in SKIP_NAMES:
        return False
    if any(part in SKIP_DIRS for part in p.parts):
        return False
    return p.suffix.lower() in EXTS


def main():
    apply = "--apply" in sys.argv
    aes = AESGCM(KEY)
    total = changed = already = plain = 0
    bytes_in = bytes_out = 0
    for prefix in ("new", "old", "old_single", "shared"):
        base = ASSETS_WEB / prefix
        if not base.is_dir():
            continue
        for p in sorted(base.rglob("*")):
            if not p.is_file() or not should_encrypt(p):
                continue
            data = p.read_bytes()
            total += 1
            bytes_in += len(data)
            if data.startswith(MAGIC):
                already += 1
                bytes_out += len(data)
                continue
            nonce = os.urandom(12)
            out = MAGIC + nonce + aes.encrypt(nonce, data, None)
            bytes_out += len(out)
            if apply:
                p.write_bytes(out)
            changed += 1
    print(f"candidates={total} changed={changed} already={already} "
          f"plaintext_bytes={bytes_in} output_bytes={bytes_out} apply={apply}")
    if not apply:
        print("dry-run: add --apply to write")


if __name__ == "__main__":
    main()
