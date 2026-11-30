#!/usr/bin/env bash
set -euo pipefail
root=$(cd "$(dirname "$0")/../.." && pwd)
source_dir=${1:?Pass a checkout of the pinned upstream login release}
login="$source_dir/apps/login"
test "$(git -C "$source_dir" rev-parse HEAD)" = 602e546331ac4e88a5958e5c78c8bc263c39ce61
cp "$root/infra/login/layout.tsx" "$login/src/app/(login)/layout.tsx"
cp "$root/infra/login/dynamic-theme.tsx" "$login/src/components/dynamic-theme.tsx"
cp "$root/infra/login/host.ts" "$login/src/lib/server/host.ts"
mkdir -p "$login/src/styles/alameed"
cp -R "$root/packages/ui/src/fonts" "$login/src/styles/alameed/"
cp "$root/packages/ui/src/account-entry.css" "$root/infra/login/identity.css" "$login/src/styles/alameed/"
cp "$root/apps/www/public/brand/logo.webp" "$login/public/alameed-logo.webp"
node --input-type=module - "$login/locales/ar.json" <<'JS'
import fs from "node:fs";
const file = process.argv[2];
const messages = JSON.parse(fs.readFileSync(file, "utf8"));
messages.password.errors.failedToAuthenticateNoLimit = "تعذّر التحقق من بيانات الدخول. تأكّد من اسم الدخول وكلمة المرور.";
messages.common.title = "الحساب الموحد";
messages.register.description = "أنشئ حسابك في مركز العميد للتدريب.";
messages.register.errors.couldNotCreateUser = "تعذّر إنشاء الحساب. إذا سبق لك استخدام هذا البريد، جرّب تسجيل الدخول أو استعادة كلمة المرور.";
fs.writeFileSync(file, JSON.stringify(messages, null, 2));
JS
# Regenerate the two patched files from the pinned release, including on cached builds.
actions=apps/login/src/lib/actions
for file in password.ts password-send.test.ts; do
  git -C "$source_dir" show "HEAD:$actions/$file" > "$source_dir/$actions/$file"
done
git -C "$source_dir" apply "$root/infra/login/password-session.patch"
