"use client";

import { useEffect, useMemo, useState } from "react";
import InstallApp from "./install-app";

type Task = { id: string; title: string; type: string; source: string; reward: string; status: "saved" | "active" | "pending" | "paid"; createdAt: string };
const STORAGE_KEY = "hooraz-earn-tasks-v1";
const kinds = ["نظرسنجی", "تماشای محتوای پاداش‌دار", "حل مسئله", "پروژه مهارتی", "سایر"];

const opportunities = [
  { title: "نظرسنجی‌های مجاز", type: "نظرسنجی", detail: "فقط در سرویس‌هایی که کشور و حداقل سن شما را می‌پذیرند؛ پاسخ‌ها باید شخصی و واقعی باشند.", status: "نیازمند بررسی شرایط" },
  { title: "محتوای پاداش‌دار", type: "تماشا", detail: "فقط تماشای واقعی و از مسیر رسمی همان پلتفرم؛ پخش خودکار یا بازدید ساختگی ممنوع است.", status: "نیازمند بررسی شرایط" },
  { title: "مسائل و چالش‌ها", type: "حل مسئله", detail: "حل تمرین‌ها و چالش‌های مجاز؛ نتیجه فقط پس از تأیید ارائه‌دهنده پاداش محسوب می‌شود.", status: "قابل پیگیری" },
];

export default function EarnDashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [ready, setReady] = useState(false);
  const [title, setTitle] = useState("");
  const [source, setSource] = useState("");
  const [reward, setReward] = useState("");
  const [type, setType] = useState(kinds[0]);
  const [filter, setFilter] = useState("همه");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setTasks(JSON.parse(raw));
    } catch { /* ignore invalid local data */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, ready]);

  const confirmed = useMemo(() => tasks.filter(t => t.status === "paid").length, [tasks]);
  const pending = useMemo(() => tasks.filter(t => t.status === "pending").length, [tasks]);
  const filtered = useMemo(() => filter === "همه" ? tasks : tasks.filter(t => t.status === filter), [tasks, filter]);

  function addTask(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim() || !source.trim()) return;
    setTasks(prev => [{ id: crypto.randomUUID(), title: title.trim(), source: source.trim(), type, reward: reward.trim(), status: "saved", createdAt: new Date().toLocaleDateString("fa-IR") }, ...prev]);
    setTitle(""); setSource(""); setReward(""); setType(kinds[0]);
  }

  function updateStatus(id: string, status: Task["status"]) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  }

  function removeTask(id: string) { setTasks(prev => prev.filter(t => t.id !== id)); }

  return (
    <main style={{ minHeight: "100vh", background: "#0b1220", color: "#f3f5fa", padding: "22px 14px", fontFamily: "Tahoma, Arial, sans-serif" }}>
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <a href="/" style={{ color: "#d8bb83", textDecoration: "none" }}>← بازگشت</a>
        <header style={{ margin: "24px 0" }}>
          <InstallApp />
          <div style={{ color: "#d8bb83", fontSize: 12, letterSpacing: 2 }}>HAVRAZ • EARN</div>
          <h1 style={{ fontSize: 28, margin: "8px 0" }}>مرکز فرصت‌ها و درآمد هوراز</h1>
          <p style={{ color: "#a9b7ca", lineHeight: 2 }}>فرصت‌ها را بررسی کن، فعالیت واقعی را ثبت کن و وضعیت پاداش را تا زمان تأیید پرداخت پیگیری کن. هوراز درآمد یا پرداخت ساختگی نشان نمی‌دهد.</p>
        </header>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))", gap: 10, marginBottom: 18 }}>
          {[["کل فعالیت‌ها", tasks.length], ["در انتظار تأیید", pending], ["پرداخت تأییدشده", confirmed]].map(([label, value]) => <div key={String(label)} style={{ background: "#121e31", border: "1px solid #2b3a52", borderRadius: 14, padding: 16 }}>
            <div style={{ color: "#9eacc1", fontSize: 12 }}>{label}</div><strong style={{ display: "block", fontSize: 25, marginTop: 8 }}>{value}</strong>
          </div>)}
        </section>

        <section style={{ background: "#121e31", border: "1px solid #2b3a52", borderRadius: 16, padding: 18, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, fontSize: 19 }}>دسته‌های فرصت</h2>
          {opportunities.map(o => <article key={o.title} style={{ borderTop: "1px solid #2b3a52", padding: "13px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}><strong>{o.title}</strong><span style={{ color: "#d8bb83", fontSize: 12 }}>{o.status}</span></div>
            <p style={{ color: "#a9b7ca", fontSize: 13, lineHeight: 1.9, marginBottom: 0 }}>{o.detail}</p>
          </article>)}
        </section>

        <section style={{ background: "#121e31", border: "1px solid #2b3a52", borderRadius: 16, padding: 18, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, fontSize: 19 }}>ثبت فعالیت یا فرصت جدید</h2>
          <form onSubmit={addTask} style={{ display: "grid", gap: 10 }}>
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="عنوان فعالیت" required style={fieldStyle} />
            <input value={source} onChange={e => setSource(e.target.value)} placeholder="نام سایت یا منبع" required style={fieldStyle} />
            <select value={type} onChange={e => setType(e.target.value)} style={fieldStyle}>{kinds.map(k => <option key={k}>{k}</option>)}</select>
            <input value={reward} onChange={e => setReward(e.target.value)} placeholder="پاداش اعلام‌شده (اختیاری؛ مثلاً 2 USDT)" style={fieldStyle} />
            <button type="submit" style={buttonStyle}>افزودن به فهرست پیگیری</button>
          </form>
        </section>

        <section style={{ background: "#121e31", border: "1px solid #2b3a52", borderRadius: 16, padding: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <h2 style={{ margin: 0, fontSize: 19 }}>پیگیری فعالیت‌ها</h2>
            <select value={filter} onChange={e => setFilter(e.target.value)} style={{ ...fieldStyle, width: "auto" }}>{["همه", "saved", "active", "pending", "paid"].map((v, i) => <option key={v} value={v}>{["همه", "ذخیره‌شده", "در حال انجام", "در انتظار تأیید", "پرداخت‌شده"][i]}</option>)}</select>
          </div>
          {!filtered.length && <p style={{ color: "#9eacc1", fontSize: 13, lineHeight: 2 }}>هنوز فعالیتی ثبت نشده است. از فرم بالا یک فرصت واقعی اضافه کن.</p>}
          {filtered.map(t => <article key={t.id} style={{ borderTop: "1px solid #2b3a52", padding: "14px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}><strong>{t.title}</strong><span style={{ color: "#d8bb83", fontSize: 12 }}>{statusLabel[t.status]}</span></div>
            <p style={{ color: "#a9b7ca", fontSize: 12, margin: "7px 0" }}>{t.source} • {t.type} • {t.reward || "پاداش نامشخص"} • {t.createdAt}</p>
            <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
              {(["active", "pending", "paid"] as const).map(s => <button key={s} type="button" onClick={() => updateStatus(t.id, s)} style={smallButton}>{statusLabel[s]}</button>)}
              <button type="button" onClick={() => removeTask(t.id)} style={{ ...smallButton, borderColor: "#754747", color: "#ffb5b5" }}>حذف</button>
            </div>
            {t.status === "paid" && <p style={{ color: "#a9d8bd", fontSize: 12, marginBottom: 0 }}>پرداخت را فقط پس از مشاهده واقعی در حساب یا کیف پول، پرداخت‌شده علامت بزن.</p>}
          </article>)}
        </section>

        <section style={{ marginTop: 16, background: "#182840", borderRadius: 14, padding: 16 }}>
          <strong>امنیت و پرداخت</strong>
          <p style={{ color: "#b7c6d8", fontSize: 13, lineHeight: 2, marginBottom: 0 }}>این نسخه اطلاعات فعالیت‌ها را روی همین دستگاه نگه می‌دارد. اتصال خودکار به سایت‌های شخص ثالث یا انتقال رمزارز هنوز فعال نیست. فقط از سرویس‌هایی استفاده کن که شرایط سن، کشور و اتوماسیون را صریحاً مجاز می‌دانند. عبارت بازیابی و کلید خصوصی کیف پول را هرگز وارد نکن.</p>
        </section>
      </div>
    </main>
  );
}

const statusLabel: Record<Task["status"], string> = { saved: "ذخیره‌شده", active: "در حال انجام", pending: "در انتظار تأیید", paid: "پرداخت‌شده" };
const fieldStyle: React.CSSProperties = { width: "100%", boxSizing: "border-box", border: "1px solid #3b506b", borderRadius: 9, padding: "12px", background: "#0b1525", color: "#f3f5fa", font: "inherit" };
const buttonStyle: React.CSSProperties = { border: 0, borderRadius: 9, padding: "12px", background: "#d8bb83", color: "#101827", fontWeight: 700, font: "inherit", cursor: "pointer" };
const smallButton: React.CSSProperties = { border: "1px solid #3b506b", borderRadius: 8, padding: "7px 10px", background: "#0b1525", color: "#e5edf7", font: "inherit", fontSize: 12, cursor: "pointer" };
