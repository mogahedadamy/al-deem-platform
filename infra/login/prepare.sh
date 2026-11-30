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
messages.common.title = "الحساب الموحد";
messages.register.description = "أنشئ حسابك في مركز العميد للتدريب.";
messages.register.errors.couldNotCreateUser = "تعذّر إنشاء الحساب. إذا سبق لك استخدام هذا البريد، جرّب تسجيل الدخول أو استعادة كلمة المرور.";
fs.writeFileSync(file, JSON.stringify(messages, null, 2));
JS
node --input-type=module - "$login/src/lib/actions/password.ts" <<'JS'
import fs from "node:fs";
const file = process.argv[2];
const source = fs.readFileSync(file, "utf8");
const marker = '        recordAuthFailure("password", "session_creation_failed", command.organization);';
if (source.split(marker).length !== 2) throw new Error("Unexpected upstream password action");
const oldDiagnostic = '        logger.error("Password session creation failed", { code: typeof error?.code === "number" ? error.code : undefined, type: error instanceof Error ? error.name : "unknown" });\n';
const diagnostic = '        logger.error("Password session creation failed", { code: typeof error?.code === "number" ? error.code : undefined, type: error instanceof Error ? error.name : "unknown", errorKey: typeof error?.rawMessage === "string" ? error.rawMessage.match(/Errors\\.[A-Za-z.]+/)?.[0] : undefined, errorId: typeof error?.rawMessage === "string" ? error.rawMessage.match(/\\b[A-Z]{2,}-[A-Za-z0-9]+\\b/)?.[0] : undefined });\n';
const cleaned = source.replace(oldDiagnostic, "");
if (!cleaned.includes(diagnostic)) fs.writeFileSync(file, cleaned.replace(marker, diagnostic + marker));
JS
