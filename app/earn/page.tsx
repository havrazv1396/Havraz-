"use client";

import InstallApp from "./install-app";

const providers = [
  { name: "پروژه‌های مهارتی", note: "فقط پروژه‌های قانونی و متناسب با سن مجاز؛ در صورت نیاز با نظارت والدین.", state: "نیازمند بررسی" },
  { name: "آموزش و ساخت نمونه‌کار", note: "مسیر یادگیری مهارت و آماده‌سازی نمونه‌کار؛ بدون وعده درآمد تضمینی.", state: "قابل استفاده" },
  { name: "نظرسنجی‌های مجاز", note: "فقط در سرویس‌هایی که سن و شرایط استفاده را صریحاً مجاز اعلام کرده‌اند.", state: "نیازمند بررسی" },
];

export default function EarnDashboard() {
  return (
    <main style={{ minHeight: "100vh", background: "#0b1220", color: "#f3f5fa", padding: "24px 16px", fontFamily: "Tahoma, Arial, sans-serif" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <a href="/" style={{ color: "#d8bb83", textDecoration: "none" }}>← بازگشت به اتاق هیئت‌مدیره</a>
        <header style={{ margin: "28px 0" }}>
          <InstallApp />
          <div style={{ color: "#d8bb83", fontSize: 12, letterSpacing: 2 }}>HAVRAZ • EARN</div>
          <h1 style={{ fontSize: 28, margin: "8px 0" }}>مرکز مدیریت درآمد آنلاین</h1>
          <p style={{ color: "#9eacc1", lineHeight: 2 }}>نسخه آزمایشی؛ فعلاً هیچ درآمد یا پرداختی ثبت نشده است. هیچ درآمدی تضمین نمی‌شود و استفاده از هر سرویس باید با رعایت حداقل سن و قوانین آن انجام شود.</p>
        </header>

        <section style={{ background: "#121e31", border: "1px solid #2b3a52", borderRadius: 18, padding: 20, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, fontSize: 18 }}>وضعیت ربات</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))", gap: 10 }}>
            {[
              ["درآمد ثبت‌شده", "۰"],
              ["برداشت انجام‌شده", "۰"],
              ["اتصال سرویس‌ها", "۰ از ۳"],
            ].map(([label, value]) => <div key={label} style={{ background: "#0b1525", borderRadius: 12, padding: 14 }}>
              <div style={{ color: "#9eacc1", fontSize: 12 }}>{label}</div>
              <strong style={{ display: "block", fontSize: 23, marginTop: 8 }}>{value}</strong>
            </div>)}
          </div>
        </section>

        <section style={{ background: "#121e31", border: "1px solid #2b3a52", borderRadius: 18, padding: 20, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, fontSize: 18 }}>مسیرهای قابل بررسی</h2>
          {providers.map((p) => <div key={p.name} style={{ borderTop: "1px solid #2b3a52", padding: "14px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <strong>{p.name}</strong><span style={{ color: "#d8bb83", fontSize: 12 }}>{p.state}</span>
            </div>
            <p style={{ color: "#9eacc1", fontSize: 13, lineHeight: 1.9, marginBottom: 0 }}>{p.note}</p>
          </div>)}
        </section>

        <section style={{ background: "#121e31", border: "1px solid #2b3a52", borderRadius: 18, padding: 20 }}>
          <h2 style={{ marginTop: 0, fontSize: 18 }}>امنیت و پرداخت</h2>
          <p style={{ color: "#9eacc1", fontSize: 13, lineHeight: 1.9 }}>فعلاً آدرس کیف پول را وارد نکن. هیچ‌وقت عبارت بازیابی، رمز عبور یا کلید خصوصی را در برنامه وارد نکن و برای دریافت کار، پول پیش‌پرداخت نده. برنامه در این نسخه هیچ پرداخت یا تراکنشی انجام نمی‌دهد.</p>
        </section>

        <p style={{ color: "#8292a8", fontSize: 12, lineHeight: 2, marginTop: 22 }}>این داشبورد به‌تنهایی درآمد تولید نمی‌کند. قمار، شرط‌بندی، پیش‌بینی پولی و دور زدن محدودیت سنی در آن پشتیبانی نمی‌شود.</p>
      </div>
    </main>
  );
}
