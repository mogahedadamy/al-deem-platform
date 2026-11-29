#!/usr/bin/env bash
set -euo pipefail
root=$(cd "$(dirname "$0")/../.." && pwd)
target="$root/.login-build"
if [[ ! -d "$target/.git" ]]; then
  if [[ -e "$target" ]]; then
    # Render may restore build output without the checkout's Git metadata.
    # Move that generated output aside before making a fresh pinned checkout.
    previous_build=$(mktemp -d "${TMPDIR:-/tmp}/alameed-login-previous.XXXXXX")
    mv "$target" "$previous_build/login-build"
  fi
  git clone --depth=1 --branch v4.20.6 --filter=blob:none --sparse https://github.com/zitadel/zitadel.git "$target"
fi
cd "$target"
git sparse-checkout set apps/login packages proto
"$root/infra/login/prepare.sh" "$target"
# Use the upstream lockfile and its package-manager version independently of the portals.
run_pnpm() { npm exec --yes --package=pnpm@10.30.3 -- pnpm "$@"; }
run_pnpm install --prod=false --frozen-lockfile --filter @zitadel/login... --filter @zitadel/zitadel
(cd packages/zitadel-proto && run_pnpm exec buf generate ../../proto)
run_pnpm --filter @zitadel/client build
run_pnpm --filter @zitadel/login build
standalone=apps/login/.next/standalone
cp -R apps/login/public "$standalone/apps/login/"
cp apps/login/LICENSE "$standalone/LICENSE-login"
