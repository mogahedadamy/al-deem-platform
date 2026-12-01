# الحالة التشغيلية الحية للمشروع — منصة مركز العميد للتدريب

> **وثيقة حية مرجعية لجميع الوكلاء (AI Agents) والمهندسين.**
> يجب قراءة هذه الوثيقة في بداية كل مهمة لفهم الوضع الحي المنشور على **Render** و**ZITADEL Cloud** و**Namecheap** وتجنّب كسر المنصات العاملة أو الخلط بين الوثائق التاريخية والبيئة الحية.
> **التحديث المستمر إلزامي:** حدّث هذا الملف فور أي تغيير مؤكد في الخدمات المنشورة، النطاقات، إعدادات الهوية، `migrations`، أوامر البناء/التشغيل، أو المخاطر التشغيلية، مع تسجيل التغيير في [سجل التحديثات](#سجل-التحديثات) في نهاية الوثيقة.

- **آخر تحديث للوثيقة:** `2026-11-30`
- **المستودع:** `https://github.com/mogahedadamy/al-deem-platform`
- **الفرع المنشور على Render:** `main`
- **آخر التزام تم التحقق منه على `origin/main`:** `901aa42` (`Redesign ERP operations portal (apps/erp) with unified Alameed design system`؛ يتبعه `218f12b` لـ `apps/learn` و`9eea130` لـ `apps/www`)
- **تنبيه:** قد يتغيّر `origin/main` أو إعدادات Render/ZITADEL/Namecheap بعد هذا التاريخ. تحقّق دائمًا من أحدث حالة عبر `git fetch origin` ومن الإعدادات الحية قبل أي تعديل تشغيلي.

---

## 1. التمييز بين المثبَت في المستودع والمبلَّغ عنه في البيئة الحية

للالتزام بحوكمة المشروع وعدم افتراض أي حالة غير متحقق منها، تميّز هذه الوثيقة بوضوح بين:

- **مثبَت في المستودع (`origin/main` عند `901aa42`):** ما جرى فحصه مباشرة في الكود وملفات الإعداد والالتزامات داخل Git.
- **مبلَّغ عنه من البيئة الحية (Render / ZITADEL Cloud / Namecheap):** الحالة التشغيلية كما رُصدت وأُبلغ عنها من المالك. **لا توجد لهذه الوثيقة صلاحية تأكيد التغييرات اللاحقة داخل لوحات Render أو ZITADEL أو Namecheap**؛ يجب التحقق المباشر هناك قبل تعديل أي خدمة أو نطاق أو إعداد هوية.

---

## 2. بنية المستودع والتقنيات (مثبَت في المستودع)

المشروع **Monorepo** يعتمد على `Node.js >= 24` و`pnpm@11.7.0` (وفق `package.json`) و`Go 1.25` (وفق `services/core-api/go.mod`) وPostgreSQL وRedis (للحد من الطلبات بمعدل 120 طلب/دقيقة مع سلوك fail-open).

| المسار | الدور | ملاحظات مهمة |
|---|---|---|
| `apps/www` | الموقع الرئيسي (`www`، Next.js 16.3.4 / Auth.js v5) | يحتوي على `apps/www/AGENTS.md` |
| `apps/learn` | منصة التعلم (`learn`، Next.js 16.3.4 / Auth.js v5) | يحتوي على `apps/learn/AGENTS.md` |
| `apps/erp` | النظام الإداري (`erp`، Next.js 16.3.4 / Auth.js v5) | يحتوي على `apps/erp/AGENTS.md` |
| `services/core-api` | واجهة API بلغة Go (`cmd/api`، `cmd/worker`، `cmd/bootstrap-admin`) | يحتوي على 9 ملفات migration في `services/core-api/migrations/` (`00001` حتى `00009`) |
| `packages/` | الحزم المشتركة (`ui`، `api-client`، `config`) | أي تعديل فيها قد يؤثر على جميع البوابات الثلاث |
| `infra/login` | تخصيص واجهة الدخول الموحدة (ZITADEL Login V2) | المصدر الدائم للتخصيصات؛ لا تُعدّل `.login-build` مباشرة |
| `infra/prod` | إعدادات ومواد تشغيل لبيئة `systemd`/`Caddy` المستهدفة أو القديمة | **تختلف عن نشر Render الحالي**؛ لا تفترض تطابقها مع Render |

### مراجع إلزامية أخرى

- جذر المشروع: `AGENTS.md` والمراجع الثلاثة الإلزامية في `docs/governance/`.
- تعليمات المجلدات: `apps/www/AGENTS.md`، `apps/learn/AGENTS.md`، `apps/erp/AGENTS.md`.
- دليل الهوية: `docs/ZITADEL_IDENTITY.md` (مع الانتباه للفروقات الموثّقة في القسم 6 أدناه).

---

## 3. المنصات والخدمات المنشورة حاليًا على Render (مبلَّغ عنه)

| # | المنصة / الخدمة | العنوان الحي الحالي | خدمة Render | الكود في المستودع | الحالة والملاحظات التشغيلية |
|---:|---|---|---|---|---|
| 1 | الموقع الرئيسي | `https://alameedtraining.com` | `www-alameed` | `apps/www` | مرتبط عبر DNS (Namecheap)؛ يعمل مع الدخول الموحد. |
| 2 | منصة التعلم | `https://learn.alameedtraining.com` | `alameed-learn` | `apps/learn` | مرتبط عبر DNS (Namecheap)؛ نجح تسجيل الدخول بالحساب الموحد. كانت واجهة الدورات العامة تعيد **قائمة فارغة** وقت الفحص — لا تفترض وجود دورات منشورة. |
| 3 | النظام الإداري ERP | `https://alameed-erp.onrender.com` | `alameed-erp` | `apps/erp` | نجح دخول حساب الإدارة بعد منحه دور `system_admin` في قاعدة بيانات المنصة، وظهرت مساحات العمل الإدارية. **نطاق `erp.alameedtraining.com` غير مفترَض تفعيله**؛ تحقّق من Redirect URI الحقيقي قبل أي تغيير. |
| 4 | واجهة API | `https://alameed-api.onrender.com` | `alameed-api` | `services/core-api` | مرتبطة بقاعدة PostgreSQL `alameed-trail-db` وخدمة Redis `alameed-redis` على Render. نجحت `migrations` حتى الإصدار **9** وفق السجلات — تحقّق من الحالة الحية قبل تنفيذ أي migration جديدة. |
| 5 | صفحة الحساب الموحد | `https://alameed-login.onrender.com` | `alameed-login` | `infra/login` | ZITADEL Login V2 المثبت على `v4.20.6` ومخصّص بهوية العميد والعربية. مسار الجاهزية: `https://alameed-login.onrender.com/ui/v2/login/ready`. ظهور `OK` يثبت جاهزية المسار فقط، ولا يغني عن اختبار رحلة الدخول الفعلية. |

### الخدمات المساندة على Render

- **قاعدة البيانات PostgreSQL:** `alameed-trail-db`
  - **تحذير عاجل (خطة مجانية):** أظهرت قاعدة بيانات Render المجانية عند آخر اطلاع تاريخ انتهاء أو حذف في **21 ديسمبر 2026**. يجب فحص التاريخ والحالة الحالية داخل Render وتجهيز خطة نسخ احتياطي واستعادة قبل أي انتهاء فعلي. **يُمنع حذف أو نقل قاعدة البيانات دون فهم الأثر وموافقة المالك الصريحة.**
- **خدمة Redis:** `alameed-redis` (تُستخدم للحد من الطلبات في `core-api`).

---

## 4. الربط والهوية الموحدة (ZITADEL Cloud & OIDC)

> **تنبيه أمان:** جميع القيم المذكورة أدناه هي **معرّفات وعناوين عامة فقط** وليست أسرارًا. يُمنع منعًا باتًا وضع أي كلمات مرور أو `client_secret` أو `PAT` أو `DATABASE_URL` كامل أو مفاتيح جلسات في هذا الملف أو في Git أو في المحادثات.

- **مزوّد الهوية:** ZITADEL Cloud
- **عنوان المُصدر (`OIDC_ISSUER` / `AUTH_ZITADEL_ISSUER`):** `https://alameed-imetev.us1.zitadel.cloud`
- **معرّف مشروع ZITADEL لجمهور API (`ZITADEL_API_PROJECT_ID` / `OIDC_REQUIRED_AUDIENCE`):** `400613916817806121`
- **عنوان صفحة تسجيل الدخول المخصصة المُدخل لكل تطبيق في ZITADEL:**
  `https://alameed-login.onrender.com/ui/v2/login/`

### تطبيقات OIDC المنفصلة (معرّفات عامة شوهدت في العمل السابق)

لكل تطبيق `client_id` و`client_secret` ومسار `callback` مستقل مع استخدام مزوّد الهوية نفسه لتحقيق SSO. **تحقّق من تطابق هذه المعرّفات مع إعدادات Render وZITADEL الحية قبل أي تعديل:**

| التطبيق | `client_id` (مرصود سابقًا) | مسار العودة الفعلي المتوقّع وفق النطاق الحالي |
|---|---|---|
| الموقع الرئيسي (`www`) | `401734417061557834` | `https://alameedtraining.com/api/auth/callback/zitadel` |
| منصة التعلم (`learn`) | `401867640991223861` | `https://learn.alameedtraining.com/api/auth/callback/zitadel` |
| النظام الإداري (`erp`) | `401877958945443893` | `https://alameed-erp.onrender.com/api/auth/callback/zitadel` *(تحقّق قبل أي تغيير نطاق)* |

### قواعد وتشغيل المصادقة والصلاحيات

1. **إعداد Login V2 في ZITADEL:**
   - تم تفعيل **Use new Login UI** على مستوى كل تطبيق مع العنوان المخصّص أعلاه.
   - أثناء معالجة مشكلة سابقة، كان إعداد **Login V2** العام على مستوى المثيل (Instance) مضبوطًا على `Disabled`، ونجح توجيه التطبيقات إلى الواجهة المخصّصة.
   - **لا تغيّر إعداد المثيل العام بناءً على هذا الملخص وحده**؛ تحقّق من الإعداد الحي وتأثيره على جميع العملاء ولوحة إدارة ZITADEL قبل أي تعديل.
2. **الجلسات والانتقال بين المنصات (SSO):**
   - أبلغ المالك أن المنصات الثلاث رُبطت وأن تسجيل الدخول يعمل.
   - عند أي تعديل على المصادقة، اختبر كل منصة على حدة، والانتقال بينها بحساب واحد، وتحقق من **تسجيل الخروج** و**تبديل الحساب**؛ فلكل تطبيق جلسته المستقلة بينما قد تستمر جلسة مزوّد الهوية.
3. **البريد الإلكتروني (SMTP) ومسارات التحقق/الاستعادة/MFA:**
   - تم إعداد SMTP عبر Gmail لإرسال رسائل التحقق.
   - **لا تفترض** أن جميع مسارات الاستعادة والتحقق وMFA اختُبرت بالكامل؛ اختبرها فعليًا عند العمل عليها.
4. **الصلاحيات الإدارية وأداة `bootstrap-admin`:**
   - قاعدة بيانات PostgreSQL الخاصة بالمنصة هي **مصدر الحقيقة الوحيد للأدوار والصلاحيات** (دور مدير ZITADEL وحده لا يكفي لظهور مساحات ERP).
   - تم استخدام الأداة `services/core-api/cmd/bootstrap-admin` لإسناد دور `system_admin` للحساب الإداري المحدد بنجاح.
   - **لا تُعِد تشغيل `bootstrap-admin` ولا تمنح أدوارًا مرتفعة إلا بطلب صريح من المالك وبعد مراجعة هوية الحساب.**

---

## 5. إعدادات Render وDNS المهمة (أسماء متغيرات وأوامر فقط — بلا أسرار)

> البيانات التالية تصف ما شوهد سابقًا وقد تتغير الإعدادات الحية. افحص Render وملفات المشروع قبل تعديلها، ولا تستبدل أوامر خدمة عاملة بالتخمين.

### 5.1 خدمة `alameed-login`

- **أمر البناء:** `bash infra/login/build.sh`
- **أمر التشغيل المسجّل في التوثيق:**
  `HOSTNAME=0.0.0.0 node .login-build/apps/login/.next/standalone/apps/login/server.js`
- **مسار فحص الجاهزية:** `/ui/v2/login/ready`
- **الإصدار المثبّت من ZITADEL Login V2 (مثبَت في `infra/login/build.sh` و`prepare.sh`):**
  الوسم `v4.20.6` عند الالتزام `602e546331ac4e88a5958e5c78c8bc263c39ce61`.
- **ملفات التخصيص الدائمة في المستودع (`infra/login/`):**
  `layout.tsx`، `identity.css`، `dynamic-theme.tsx`، `host.ts`، `prepare.sh`، `password-session.patch`، `build.sh`.
- **قاعدة مهمة:** يُولَّد مجلد `.login-build` أثناء البناء ويمكن إعادة إنشائه؛ **لا تضع تعديلات دائمة داخل `.login-build` مباشرة** بل في ملفات `infra/login/` (أو `packages/ui` عند اللزوم).
- **أسماء المتغيرات المهمة (دون قيم سرية):**
  - `LOGIN_PUBLIC_ORIGIN` *(أصل HTTPS بدون شرطة أخيرة — يُفحص بصرامة في `infra/login/host.ts`)*
  - `ZITADEL_API_URL` *(أصل HTTPS بدون شرطة أخيرة — يُفحص بصرامة في `infra/login/host.ts`)*
  - `NEXT_PUBLIC_BASE_PATH` (`/ui/v2/login`)
  - `EMAIL_VERIFICATION`
  - `ZITADEL_SERVICE_USER_TOKEN` *(سر — PAT في مخزن Render)*
  - `ZITADEL_SESSION_COOKIE_SECRET` *(سر في مخزن Render)*
  - `CUSTOM_REQUEST_HEADERS`
  - `NODE_VERSION`
- **تحذير خاص بـ `CUSTOM_REQUEST_HEADERS`:** عُدّل أثناء معالجة رفض نطاق الواجهة من ZITADEL Cloud وهو مرتبط بالمضيف العام وقد يؤثر على تدفقات الهوية. **لا تغيّره دون مراجعة تكامل ZITADEL واختبار الدخول والاستعادة وميزات المصادقة المتأثرة.**

### 5.2 خدمة `alameed-api`

- **أسماء المتغيرات المهمة (دون قيم سرية):**
  - `DATABASE_URL` *(سر)*
  - `REDIS_URL` *(سر إن احتوى بيانات اعتماد)*
  - `OIDC_ISSUER`
  - `OIDC_REQUIRED_AUDIENCE`
  - `OIDC_ALLOWED_CLIENTS`
  - متغيرات إضافية مقروءة في الكود عند الحاجة (`services/core-api/internal/platform/platform.go`): `API_ADDR`، `OIDC_CLIENT_ID` (قيمة احتياطية للجمهور إن غاب `OIDC_REQUIRED_AUDIENCE`)، `ZITADEL_ORG_ID`، `ZITADEL_ADMIN_TOKEN` *(سر لدعوات موظفي ERP)*.
- **آخر أمر تشغيل ناجح ظهر في السجلات:**
  `./goose -dir services/core-api/migrations postgres "$DATABASE_URL" up && API_ADDR=0.0.0.0:$PORT ./core-api`
- **تحذير البناء والتشغيل:** يعتمد هذا الأمر على وجود الملفين التنفيذيين `./goose` و`./core-api` في مسارهما بعد البناء. سبق حدوث فشل لعدم وجود `./goose` في ناتج البناء؛ لذا تحقّق دائمًا من **Build Command** و**Root Directory** وناتج البناء الفعلي في Render قبل تعديل **Start Command**.
- **فحص الصحة:** ظهر في السجلات رد `404` لطلب `HEAD /`. المسارات الحقيقية في `services/core-api/cmd/api/main.go` هي `GET /v1/health` (حياة الخدمة) و`GET /v1/ready` (فحص PostgreSQL وRedis وOIDC discovery). يجب تقييم health check على المسار المناسب بدل الجذر `/`.

### 5.3 خدمات البوابات الثلاث (`www-alameed`، `alameed-learn`، `alameed-erp`)

- أسماء الحزم في المستودع: `www` و`learn` و`erp`، ولكل منها `build` و`start` في `package.json`. **تحقّق من أوامر Build وStart الفعلية لكل خدمة في Render قبل أي تعديل ولا تفترض تطابقها.**
- **أسماء متغيرات الربط الأساسية (دون قيم سرية):**
  - `AUTH_URL` *(يُستخدم في Auth.js وفي `apps/www/components/chrome.tsx` لتحديد `secureCookie`)*
  - `AUTH_SECRET` *(سر)*
  - `AUTH_ZITADEL_ISSUER`
  - `AUTH_ZITADEL_ID`
  - `AUTH_ZITADEL_SECRET` *(سر)*
  - `ZITADEL_API_PROJECT_ID` *(معرّف رقمي فقط — يضيف scope الجمهور `urn:zitadel:iam:org:project:id:<id>:aud` في `packages/config/zitadel.ts`)*
  - `NEXT_PUBLIC_API_URL` *(يفترض الكود أنه يشير إلى قاعدة `/v1`)*
  - متغيرات إضافية مقروءة في الكود: `NEXT_PUBLIC_SITE_URL` (`www` و`learn`)، `NEXT_PUBLIC_LEARN_URL` (`www`)، ومتغيرات بيانات التحويل البنكي في `apps/learn/lib/payment-details.ts` (`PAYMENT_BANK_NAME`، `PAYMENT_ACCOUNT_NAME`، `PAYMENT_ACCOUNT_NUMBER`، `PAYMENT_REFERENCE_HINT`).
- **عند تشخيص مشاكل المصادقة:** تحقّق من تطابق `AUTH_URL` و`client_id`/`client_secret` وRedirect URI، وتفعيل **JWT access token** ونطاقات `profile`/`email`/`offline_access`، وتطابق الجمهور (`ZITADEL_API_PROJECT_ID` مع `OIDC_REQUIRED_AUDIENCE`) وتضمين العملاء المسموحين في `OIDC_ALLOWED_CLIENTS`. **لا تغيّر قيمًا سليمة بالتخمين.**

### 5.4 DNS والنطاقات

- تُدار سجلات النطاق عبر **Namecheap**.
- الموقع الرئيسي (`alameedtraining.com`) ومنصة التعلم (`learn.alameedtraining.com`) مرتبطان بخدمات Render عبر DNS، بينما يستخدم ERP عنوان `alameed-erp.onrender.com`.
- **تحقّق من القيم الحالية في Namecheap وRender قبل تعديل أي سجل DNS.**

---

## 6. الفروقات الموثّقة بين وثائق/كود المستودع والوضع الحي (مثبَت بالفحص)

رُصدت الفروقات التالية عند فحص المستودع عند الالتزام `0e6c2b7` ويجب الانتباه لها في كل مهمة مستقبلية:

1. **`docs/ZITADEL_IDENTITY.md` مقابل الوضع الحي:**
   - يورد أمثلة تشير إلى `https://erp.alameedtraining.com/api/auth/callback/zitadel` والمُصدر `auth.alameedtraining.com`، بينما يعمل الوضع الحي على ZITADEL Cloud (`https://alameed-imetev.us1.zitadel.cloud`) ويعمل ERP حاليًا على `https://alameed-erp.onrender.com`.
   - قسم «واجهة الحساب على Render» في `docs/ZITADEL_IDENTITY.md` متوافق مع `infra/login/build.sh` و`prepare.sh`.
2. **`docs/LAUNCH_STATUS.md` و`docs/OPERATIONS.md` و`infra/prod/`:**
   - تصف بنية الاستضافة الذاتية (`systemd` + `Caddy` + `/opt/deem/releases` + Zitadel/Postgres محليين)، وليست النشر الحي الحالي على Render.
3. **مسارات فحص الصحة في `services/core-api/cmd/api/main.go`:**
   - المسارات المعرّفة هي `GET /v1/health` و`GET /v1/ready` فقط؛ غياب مسار `/` يفسّر رد `404` لطلبات `HEAD /` في سجلات Render.
4. **قائمة CORS في `services/core-api/internal/platform/middleware/cors.go`:**
   - تسمح حاليًا بـ `alameedtraining.com` و`www.alameedtraining.com` و`learn.alameedtraining.com` و`erp.alameedtraining.com` و`localhost:3011-3013`، **ولا تشمل `https://alameed-erp.onrender.com`** (تعمل طلبات ERP الحالية عبر مسارات Next.js الخادمية؛ يُراعى ذلك عند إضافة أي استدعاء مباشر من المتصفح أو قبل تفعيل النطاق المخصّص).
5. **اختبارات CI في `.github/workflows/ci.yml`:**
   - وظيفة `identity-e2e` تشير حاليًا إلى `E2E_ERP_BASE_URL: https://erp.alameedtraining.com` و`E2E_ZITADEL_ISSUER: https://auth.alameedtraining.com`؛ يجب أخذ هذا التفاوت في الحسبان عند مراجعة نتائج CI أو تحديثه.

---

## 7. ما أُنجز والمشكلات السابقة ونقاط التحقق المفتوحة

### ما تم إنجازه (مبلَّغ عنه)

- تشغيل خدمات الموقع (`www-alameed`)، والتعلم (`alameed-learn`)، وERP (`alameed-erp`)، وAPI (`alameed-api`)، والدخول (`alameed-login`)، وقاعدة البيانات (`alameed-trail-db`)، وRedis (`alameed-redis`).
- ربط المنصات الثلاث بمزود الهوية ZITADEL Cloud وبصفحة الدخول الموحدة المصممة للعميد.
- حل مشكلة رفض `AccessDenied` السابقة حتى تمكّن حساب الطالب من الدخول.
- تنفيذ `migrations` قاعدة البيانات حتى الإصدار 9 بحسب السجلات (متطابق مع الملفات `00001`..`00009` في المستودع).
- إسناد دور `system_admin` داخليًا عبر `bootstrap-admin` وظهور مساحات ERP للحساب الإداري.
- تخصيص ZITADEL Login V2 بهوية العميد ودعم اللغة العربية.
- معالجة سلوك في شاشة كلمة المرور كان يعيد محاولة التحقق تلقائيًا بعد رفضها، مع إضافة اختبارات (`b391103` و`infra/login/password-session.patch`). *(ملاحظة تشخيصية: رمز الخطأ السابق وحده لا يكفي للجزم بسبب كل فشل ممكن؛ افحص دائمًا السجلات وسياق الخطأ).*
- أبلغ المالك أن المشكلة حُلّت وأن تسجيل الدخول وربط المنصات يعملان.

### نقاط مفتوحة تحتاج متابعة وتحققًا حيًا

1. **المراجعة البصرية والتحقق من نشر الالتزام `0e6c2b7` (`Refine unified login layout`):**
   - نجحت اختبارات كلمة المرور وفحص TypeScript قبل رفعه، لكن **لم تتم مراجعته بصريًا في بيئة العمل السابقة**. تحقّق من حالة نشره على `alameed-login` ومظهره الفعلي على الحاسوب والهاتف.
2. **انتهاء قاعدة بيانات Render المجانية (`alameed-trail-db`) — أولوية عالية:**
   - ظهر تاريخ انتهاء أو حذف في **21 ديسمبر 2026** وقت الاطلاع السابق.
   - المطلوب: فحص التاريخ والحالة الحية داخل Render، وتجهيز خطة نسخ احتياطي واستعادة قبل أي انتهاء فعلي، دون تنفيذ حذف أو نقل دون موافقة المالك.
3. **الدورات المنشورة في `learn`:**
   - كانت واجهة الدورات العامة تعيد قائمة فارغة وقت آخر فحص؛ تحقق من المحتوى الفعلي عند اختبار رحلات التعلم.
4. **اختبارات المصادقة الكاملة:**
   - التحقق الشامل من مسارات استعادة كلمة المرور، التحقق بالبريد، MFA، تسجيل الخروج، وتبديل الحساب عبر المنصات الثلاث (`www` / `learn` / `erp`).

---

## 8. بروتوكول تعديل المستودع دون إرباك Render

يجب على كل وكيل ومهندس الالتزام بالخطوات التالية عند أي تعديل:

1. افحص `git status` واحترم أي تغييرات موجودة؛ لا تحذف عمل المالك أو تستبدله.
2. اجلب أحدث حالة من `origin` (`git fetch origin`) وتحقق من الفرع العامل ومن تقدم `main`.
3. اعمل في **فرع مخصص للتعديل**، ثم شغّل الاختبارات المناسبة للتطبيق والخدمات المشتركة المتأثرة. لا تضع الأسرار أو ملفات `.env` في Git.
4. راجع أثر التعديل على جميع الخدمات التي تستورد الملفات المشتركة (`packages/*`، `infra/login/*`، عقود API).
5. انتبه إلى أن الدفع أو الدمج إلى `main` يمكن أن يطلق **Auto-Deploy** في Render لعدة خدمات من المستودع نفسه. تحقّق من إعداد Auto-Deploy وBuild Filters لكل خدمة ولا تفترض أن خدمة واحدة فقط ستتأثر.
6. قبل الدمج أو الدفع إلى `main`، تحقّق من توافق أوامر البناء وStart Command والمتغيرات و`migrations` مع الخدمات المنشورة. وإذا تطلّب التغيير تبديلًا مرتبًا للإعدادات أو أثرًا على البيانات، وضّح خطة النشر والرجوع (Rollback) قبل التنفيذ.
7. عند وجود طلب أو تفويض صريح بالدفع إلى `main`، ادفع التغيير بعد التحقق، ثم راقب Deploys وLogs وhealth checks واختبر المسار المتأثر. إذا لم يتوفر وصول مباشر إلى Render، اذكر ذلك بوضوح وقدّم للمالك رقم الالتزام واسم الخدمة والخطوة المطلوبة للتحقق.
8. تجنّب `git push --force` أو `git reset` المدمّر أو حذف البيانات أو تدوير الأسرار دون موافقة صريحة. التزم بأسلوب المستودع ولا تُدخل تغييرات أو ملفات غير مرتبطة بالمهمة.

---

## 9. قواعد تحديث هذه الوثيقة

يجب تحديث `docs/PROJECT_STATE.md` ضمن نفس المهمة أو فور إتمامها عندما يتغير أي مما يلي:

- عنوان خدمة منشورة أو نطاق مخصص (مثل تفعيل `erp.alameedtraining.com` أو تغيير DNS).
- إعدادات خدمة على Render (أمر بناء/تشغيل، health check path، أسماء متغيرات جديدة — **دون قيم سرية**).
- تطبيقات OIDC في ZITADEL أو إصدار Login V2 المثبت أو إعدادات Login V2 / SMTP / MFA.
- تنفيذ `migrations` جديدة بعد الإصدار 9 أو تغيير/ترقية قاعدة البيانات `alameed-trail-db` أو خطة النسخ الاحتياطي.
- التحقق الحي من أي نقطة في قسم «نقاط مفتوحة» أو ظهور مشكلة/قيد تشغيلي جديد.

### سجل التحديثات

| التاريخ | الالتزام المرجعي | ملخص التحديث | نوع التحقق |
|---|---|---|---|
| `2026-11-30` | `0e6c2b7` | إنشاء الوثيقة الحية الأولى لحالة المشروع (خدمات Render الخمس + DB/Redis، ربط ZITADEL Cloud وOIDC، إعدادات Render وNamecheap، الفروقات المرصودة في الكود/الوثائق، المخاطر المفتوحة بما فيها انتهاء قاعدة Render في 21 ديسمبر 2026، وبروتوكول تعديل المستودع الآمن). | فحص المستودع المحلي و`origin/main` (مثبَت) + حالة Render/ZITADEL/Namecheap (مبلَّغ عنه من المالك) |
| `2026-11-30` | `8d22daa` | دمج إعادة تصميم صفحات الدخول (`packages/ui/src/account-entry.css` و`infra/login/identity.css`) مباشرة في `main` بتفويض المالك؛ يؤثر على خدمات www/learn/erp/login عند Auto-Deploy. لم تُجرَ معاينة على المكونات الحية ولم يُشغَّل `next build`؛ المطلوب التحقق البصري بعد النشر. | مراجعة بصرية لنموذج HTML تجريبي فقط (غير مُتحقَّق حيًا) |
| `2026-11-30` | `180c309` | دمج تحسينات تجربة الهاتف (`apps/www` و`apps/learn` و`apps/erp`) وبطاقات الهاتف لجداول ERP وتغطية `loading.tsx` لجميع الـ32 مسارًا مع [account-entry-loading.tsx](../packages/ui/src/account-entry-loading.tsx) وإصلاح تكرار `<main>` مباشرة في `main` بتفويض المالك. يؤثر على `www-alameed` و`alameed-learn` و`alameed-erp` (وقد يشمل `alameed-login` حسب Build Filters لـ`packages/ui`). التحقق الحي على Render والأجهزة الفيزيائية مطلوب بعد النشر. | مثبَت محليًا على بناء إنتاجي (`pnpm lint` و`pnpm build`، تطابق 66/66 لقطة سطح مكتب بفرق 0 بكسل، 0 أخطاء لمس/فيضان في 33 مسارًا على 390px و8 مسارات على 320px، CLS=0 على الهاتف، 64 اختبار Playwright E2E، اختبارات الجلسة 3/3، و`go test ./...`)؛ غير مُختبَر حيًا على Render بعد |
| `2026-11-30` | `9eea130` / `218f12b` | دمج إعادة التصميم الشاملة للموقع الرئيسي (`apps/www` في `9eea130`) ومنصة التعلم (`apps/learn` في `218f12b`) وفق معايير `web-design-guidelines` و`design-taste-frontend` مع توحيد الهوية الدافئة وتقسيم الصفحة الرئيسية ولوحة التحكم ومنشئ الدورات إلى ملفات مستقلة (`< 500` سطر لكل ملف)، وإصلاح تمرير `learnUrl` وقت التشغيل في قائمة هاتف `www`، واستبدال شارة الشهادة القديمة بشعار العميد، ونقل قواعد CSS الأساسية داخل `@layer base` بتفويض المالك. يؤثر على خدمات Render `www-alameed` و`alameed-learn` (لم تُعدَّل `apps/erp` أو `packages/*` أو `services/core-api` أو `infra/login`؛ `apps/erp` مؤجّل للمرحلة الثالثة). التحقق الحي على Render والأجهزة الفيزيائية مطلوب بعد اكتمال Auto-Deploy. | مثبَت محليًا على بناء إنتاجي (`pnpm lint` 4/4 و`pnpm build` 3/3 و`tsc --noEmit`؛ 0 ملفات `>= 500` سطر و0 `transition: all`/`transition-all`؛ فحص DOM والصور 18/18 لـ`www` و30/30 لـ`learn` على `1440px`/`390px`/`320px` بـ 0 تمدد أفقي و0 أخطاء كونسول؛ Playwright E2E 64/64)؛ غير مُختبَر حيًا على Render بعد |
| `2026-11-30` | `901aa42` | دمج إعادة تصميم المرحلة الثالثة للنظام الإداري (`apps/erp`) مباشرة في `main` بتفويض المالك وفق نفس الهوية الدافئة الموحّدة ومعايير `web-design-guidelines` و`design-taste-frontend` (`< 500` سطر لكل ملف، أكبر ملف `356` سطراً): نقل قواعد CSS داخل `@layer base`/`@layer components`، إنشاء مكتبة أيقونات SVG نظيفة (`apps/erp/components/icons.tsx`)، تجديد الشريط العلوي والقائمة الجانبية ومُشغّل مساحات العمل مع عرض أدوار الموظف، وتجديد المساحات السبع (`finance`, `review`, `users`, `leads`, `papers`, `reports`, `audit`) وهياكل التحميل (`loading.tsx`) مع الحفاظ على بطاقات الهاتف وجداول سطح المكتب وصلاحيات RBAC ونوافذ التأكيد، وتصحيح تسمية زر المرحلة التالية في `papers`. يؤثر على خدمة Render `alameed-erp` فقط (لم تُعدَّل `apps/www` أو `apps/learn` أو `packages/*` أو `services/core-api` أو `infra/login`). التحقق الحي على Render والأجهزة الفيزيائية مطلوب بعد اكتمال Auto-Deploy. | مثبَت محليًا على بناء إنتاجي (`tsc --noEmit` و`pnpm lint` 4/4 و`pnpm build` 3/3؛ 0 ملفات `>= 500` سطر و0 `transition: all`/`transition-all`/`width` transitions؛ فحص DOM المصادق عليه 24/24 لـ 8 مسارات ERP على `1440px`/`390px`/`320px` بـ 0 تمدد أفقي و0 أخطاء كونسول؛ Playwright E2E 64/64)؛ غير مُختبَر حيًا على Render بعد |
