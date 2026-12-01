#!/usr/bin/env bash
# 一条命令建仓并推送（需要 GitHub CLI：https://cli.github.com/）
#   ./tools/publish.sh                # 仓库名默认 g15-unlock-log，公开
#   ./tools/publish.sh my-repo private
set -euo pipefail

NAME="${1:-g15-unlock-log}"
VIS="${2:-public}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

if ! command -v git >/dev/null 2>&1; then
  echo "缺少 git，请先安装" >&2
  exit 1
fi
if ! command -v gh >/dev/null 2>&1; then
  echo "缺少 GitHub CLI，安装后执行 gh auth login" >&2
  echo "  https://cli.github.com/" >&2
  exit 1
fi

gh auth status >/dev/null 2>&1 || gh auth login

if [ ! -d .git ]; then
  git init -b main
  git add .
  git commit -m "G15 5511 memory unlock log"
fi

if git remote get-url origin >/dev/null 2>&1; then
  git push -u origin main
else
  gh repo create "$NAME" --"$VIS" --source=. --remote=origin --push
fi

echo "==> done"
gh repo view --web 2>/dev/null || true
