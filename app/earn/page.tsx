"use client";

import { useState } from "react";
import InstallApp from "./install-app";

const providers = [
  { name: "Pawns.app", note: "روش برداشت و دسترسی از ایران باید داخل حساب تأیید شود.", state: "نیازمند بررسی" },
  { name: "EarnLab", note: "کشور و روش برداشت برای حساب ایران هنوز تأیید نشده است.", state: "تأییدنشده" },
  { name: "Cointiply", note: "پرداخت مستقیم تتر ندارد؛ وضعیت دسترسی باید بررسی شود.", state: "اولویت پایین" },
];

export default function EarnDashboard() {
  const [wallet, setWallet] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <main style={{ minHeight: "100vh", background: "#0b1220", color: "#f3f5fa", padding: "24px 16px", fontFamily: "Tahoma, Arial, sans-serif" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <a href="/" style={{ color: "#d8bb83", textDecoration: "none" }}>← بازگشت به اتاق هیئت‌مدیره</a>
        <header style={{ margin: "28px 0" }}>
          <InstallApp />
          <div style={{ color: "#d8bb83", fontSize: 12, letterSpacing: 2 }}>HAVRAZ • EARN</div>
          <h1 style={{ fontSize: 28, margin: "8px 0" }}>مرکز مدیریت درآمد آنلاین</h1>
          <p style={{ color: "#9eacc1", lineHeight: 2 }}>نسخه آزمایشی؛ فعلاً هیچ درآمد یا پرداختی ثبت نشده است. اتصال واقعی سرویس‌ها پس از تأیید شرایط هر سرویس انجام می‌شود.</p>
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
          <h2 style={{ marginTop: 0, fontSize: 18 }}>سرویس‌های قابل بررسی</h2>
          {providers.map((p) => <div key={p.name} style={{ borderTop: "1px solid #2b3a52", padding: "14px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <strong>{p.name}</strong><span style={{ color: "#d8bb83", fontSize: 12 }}>{p.state}</span>
            </div>
            <p style={{ color: "#9eacc1", fontSize: 13, lineHeight: 1.9, marginBottom: 0 }}>{p.note}</p>
          </div>)}
        </section>

        <section style={{ background: "#121e31", border: "1px solid #2b3a52", borderRadius: 18, padding: 20 }}>
          <h2 style={{ marginTop: 0, fontSize: 18 }}>کیف پول مقصد (اختیاری)</h2>
          <p style={{ color: "#9eacc1", fontSize: 13, lineHeight: 1.9 }}>فعلاً آدرس کیف پول را ذخیره نکن. ابتدا باید مشخص شود سرویس درآمدزا دقیقاً چه ارز و چه شبکه‌ای را پرداخت می‌کند. هرگز عبارت بازیابی یا کلید خصوصی را وارد نکن.</p>
          <label htmlFor="wallet" style={{ display: "block", marginBottom: 8, fontSize: 13 }}>آدرس عمومی کیف پول — در نسخه بعد فعال می‌شود</label>
          <input id="wallet" value={wallet} onChange={(e) => { setWallet(e.target.value); setSaved(false); }} placeholder="فعلاً غیرفعال" disabled
            style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #42556d", background: "#0b1525", color: "white" }} />
          <button disabled style={{ marginTop: 12, padding: "11px 18px", border: 0, borderRadius: 9, background: "#536174", color: "white" }}>ذخیره پس از تأیید شبکه پرداخت</button>
          {saved && <p>{wallet}</p>}
        </section>

        <p style={{ color: "#8292a8", fontSize: 12, lineHeight: 2, marginTop: 22 }}>این داشبورد به‌تنهایی درآمد تولید نمی‌کند. اتوماسیون فقط برای کارهایی فعال می‌شود که سرویس مربوطه صریحاً اجازه دهد؛ نظرسنجی انسانی، کپچا و تأیید هویت خودکارسازی نمی‌شوند. هیچ برداشت یا تراکنشی بدون اتصال امن و تأیید شبکه انجام نمی‌شود.</p>
      </div>
    </main>
  );
}
