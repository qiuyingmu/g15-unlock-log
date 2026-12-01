#!/usr/bin/env bash
# 上传静态站点到服务器
#   KEY=~/.ssh/id_ed25519 ./tools/deploy.sh
set -euo pipefail

HOST="${HOST:-root@43.131.244.78}"
KEY="${KEY:-/persistent/home/qiuyingmu/Code/QiuYingmuFWQ/BGSVM.pem}"
DEST="${DEST:-/var/www/site/g15}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TMP="/tmp/g15site-$$.tgz"

echo "==> packing $ROOT/site"
tar czf "$TMP" -C "$ROOT/site" .

echo "==> uploading to $HOST"
scp -i "$KEY" -o StrictHostKeyChecking=accept-new -q "$TMP" "$HOST:/tmp/site.tgz"

echo "==> unpacking into $DEST"
ssh -i "$KEY" -o StrictHostKeyChecking=accept-new "$HOST" \
  "rm -rf '$DEST' && mkdir -p '$DEST' && tar xzf /tmp/site.tgz -C '$DEST' && chmod -R 755 '$DEST' && rm -f /tmp/site.tgz"

rm -f "$TMP"
echo "==> done: https://qiuyingmu.art/g15/"
