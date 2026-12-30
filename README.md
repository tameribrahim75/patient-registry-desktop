# سجل المرضى — تطبيق الديسكتوب (ويندوز + ماك)

تطبيق سطح مكتب لسجل المرضى. الواجهة والبيانات واحدة مع نسخة الويب: نفس الـ Google Sheet، ونفس كود الدخول.

## الروابط

- التطبيق في المتصفح والموبايل: https://tameribrahim75.github.io/patient-registry/
- آخر نسخة للتحميل: https://github.com/tameribrahim75/patient-registry-desktop/releases/latest
- كود الويب (النسخة المنشورة): https://github.com/tameribrahim75/patient-registry

## التحميل

- **ويندوز**: `PatientRegistry-Setup-<version>.exe` (تثبيت عادي)، أو `PatientRegistry-<version>-win-portable.zip` (بدون تثبيت).
- **ماك (معالج أبل M1/M2/M3)**: `PatientRegistry-<version>-arm64-app-signed.zip`
- **ماك (إنتل)**: `PatientRegistry-<version>-x64-app-signed.zip`

فك الضغط، اسحب «سجل المرضى» إلى مجلد Applications، وافتحه. استخدم النسخ المكتوب عليها `signed` فقط: النسخ غير الموقعة بتظهر على ماك برسالة «التطبيق تالف».

## ملاحظات

- أي إدخال من أي جهاز (ويب أو ويندوز أو ماك) بيروح على نفس قاعدة البيانات على طول.
- من غير إنترنت التطبيق بيشتغل من النسخة المحفوظة على الجهاز، وأي تسجيل بيترفع لوحده أول ما الاتصال يرجع.
- الجلسة ٦ ساعات، وبعدها بيطلب كود الدخول تاني.
