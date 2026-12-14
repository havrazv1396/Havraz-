"use client";

import "./earnings.css";

import { useEffect, useState } from "react";

type Task = { id: string; title: string; platform: string; url: string; status: "saved" | "doing" | "done" };

export default function EarningsPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [ready, setReady] = useState(false);
  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    try { setTasks(JSON.parse(localStorage.getItem("hooraz_tasks") || "[]")); } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("hooraz_tasks", JSON.stringify(tasks));
  }, [tasks, ready]);

  function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setTasks([{ id: crypto.randomUUID(), title: title.trim(), platform: platform.trim(), url: url.trim(), status: "saved" }, ...tasks]);
    setTitle(""); setPlatform(""); setUrl("");
  }

  const done = tasks.filter(t => t.status === "done").length;

  return <main className="earn-wrap">
    <header className="earn-head">
      <a className="earn-logo" href="/">هـ</a>
      <div><span className="earn-tag">HAVRAZ • HOORAZ</span><h1>مرکز فرصت‌ها و پیگیری درآمد</h1><p>فرصت‌ها را بررسی کن، فعالیت‌ها را ثبت کن و وضعیتشان را پیگیری کن.</p></div>
    </header>

    <section className="earn-stats">
      <div><small>فعالیت‌های ثبت‌شده</small><strong>{tasks.length}</strong></div>
      <div><small>فعالیت‌های تکمیل‌شده</small><strong>{done}</strong></div>
      <div><small>درآمد تأییدشده در برنامه</small><strong>۰</strong></div>
    </section>

    <section className="earn-note">
      <b>شفافیت درآمد</b>
      <p>این نسخه هنوز به پلتفرم‌های پرداخت یا کیف پول متصل نیست و درآمد خودکار ایجاد نمی‌کند. عدد درآمد عمداً صفر می‌ماند تا زمانی که پرداخت واقعی از یک سرویس معتبر، قابل بررسی و تأیید شود. عبارت بازیابی و کلید خصوصی کیف پول را هیچ‌وقت وارد برنامه نکن.</p>
    </section>

    <section className="earn-panel">
      <h2>ثبت یک فرصت یا فعالیت</h2>
      <form onSubmit={addTask} className="earn-form">
        <label>عنوان فعالیت<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="مثلاً ترجمه یک متن کوتاه" required /></label>
        <label>نام سایت یا کارفرما<input value={platform} onChange={e=>setPlatform(e.target.value)} placeholder="نام سرویس" /></label>
        <label>پیوند رسمی فرصت<input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://..." inputMode="url" /></label>
        <button type="submit">افزودن به فهرست</button>
      </form>
    </section>

    <section className="earn-panel">
      <h2>فهرست فعالیت‌ها</h2>
      {tasks.length === 0 ? <p className="earn-empty">هنوز فعالیتی ثبت نشده است. فرصت‌های واقعی را فقط از وب‌سایت رسمی سرویس بررسی و سپس اینجا ثبت کن.</p> :
      <div className="earn-list">{tasks.map(t=><article className="earn-task" key={t.id}>
        <div><b>{t.title}</b><small>{t.platform || "بدون نام سرویس"}</small>{t.url && <a href={t.url} target="_blank" rel="noreferrer">باز کردن پیوند ثبت‌شده</a>}</div>
        <select value={t.status} onChange={e=>setTasks(old=>old.map(x=>x.id===t.id?{...x,status:e.target.value as Task["status"]}:x))}>
          <option value="saved">ذخیره‌شده</option><option value="doing">در حال انجام</option><option value="done">تکمیل‌شده</option>
        </select>
        <button className="earn-delete" onClick={()=>setTasks(old=>old.filter(x=>x.id!==t.id))} aria-label="حذف فعالیت">حذف</button>
      </article>)}</div>}
    </section>

    <section className="earn-panel earn-muted">
      <h2>اتصال سرویس‌ها و معرفی دوستان</h2>
      <p>اتصال خودکار فقط پس از فراهم شدن API رسمی و مجاز هر سرویس انجام می‌شود. سهم معرفی ۲۰٪ هنوز فعال نیست؛ قبل از فعال‌سازی باید منبع کمیسیون، رضایت کاربران، روش محاسبه و پرداخت واقعی مشخص و آزمایش شود.</p>
      <p>اطلاعات این فهرست فعلاً فقط روی همین مرورگر ذخیره می‌شود و با پاک‌کردن داده‌های مرورگر ممکن است از بین برود.</p>
    </section>
    <a className="earn-back" href="/">بازگشت به اتاق هیئت‌مدیره</a>
  </main>;
}
