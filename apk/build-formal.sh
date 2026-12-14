#!/usr/bin/env bash
# 正式包构建：网页资源已同步到 assets/web/new + assets/web/shared 后执行。
# 1) 对 JS/HTML/CSS/JSON/TS/Vue 做 NMF1+AES-GCM 加密（幂等）
# 2) 生成 bundled.json（代码重算哈希，图片/音频复用旧哈希）
# 3) 调用 build.sh 打包/签名
set -euo pipefail
cd "$(dirname "$0")"
python3 tools/encrypt_assets.py --apply
python3 tools/gen_bundled_fast.py
./build.sh
