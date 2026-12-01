#!/usr/bin/env bash
# 从 32MB SPI dump 一路走到可搜索的 IFR 文本
#   ./tools/build-ifr.sh g15_full.rom [outdir]
#
# 依赖：flashrom 读出的 dump、uefiextract、ifrextractor（UEFITool NE / IFRExtractor-RS）
set -euo pipefail

ROM="${1:?usage: build-ifr.sh <flash_dump.rom> [outdir]}"
OUT="${2:-out}"
mkdir -p "$OUT"

# 1. flashrom 认不出 Dell 描述符时会整片读取，BIOS 区从 0x1000000 开始，共 16MB
echo "==> slicing BIOS region (0x1000000, 16MB)"
dd if="$ROM" of="$OUT/bios16.rom" bs=1M skip=16 count=16 status=none
ls -l "$OUT/bios16.rom"

# 2. 完整展开，压缩节会被解压
echo "==> extracting firmware volumes"
uefiextract "$OUT/bios16.rom" all

# 3. 找到同时含 SaSetup / CpuSetup 的模块（Setup 的 PE32 节）
echo "==> locating Setup module"
MODULE=$(grep -rl "SaSetup" "$OUT/bios16.rom.dump" 2>/dev/null | grep "body.bin" | head -1 || true)
if [ -z "$MODULE" ]; then
  echo "!! Setup module not found — image may be incomplete" >&2
  exit 1
fi
echo "    $MODULE"

# 4. 导出 IFR
echo "==> exporting IFR"
cd "$(dirname "$MODULE")"
ifrextractor body.bin all
cd - >/dev/null

echo "==> done"
echo "    IFR: $(dirname "$MODULE")/body.bin.*.ifr.txt"
echo "    搜索 VarOffset 即可拿到偏移表"
