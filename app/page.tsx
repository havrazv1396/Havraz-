"use client";

import { useRef, useState } from "react";
import { LiveAvatarSession } from "@heygen/liveavatar-web-sdk";

const members = [
  { name: "مریم کریمی", role: "مدیر مالی", initial: "م", avatar: "Katya" },
  { name: "Katya", role: "نایب‌رئیس", initial: "K", avatar: "Katya" },
  { name: "کامران احمدی", role: "مدیر برنامه‌ریزی", initial: "ک", avatar: "آواتار مرد" }
];

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sessionRef = useRef<LiveAvatarSession | null>(null);
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState("آماده شروع جلسه");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function startMeeting() {
    setBusy(true); setError(""); setStatus("در حال اتصال به LiveAvatar...");
    try {
      const response = await fetch("/api/start-session", { method: "POST" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "ساخت نشست ناموفق بود");
      const session = new LiveAvatarSession(data.session_token, { autoKeepAlive: true });
      sessionRef.current = session;
      if (videoRef.current) session.attach(videoRef.current);
      await session.start();
      await session.voiceChat.start();
      setStatus("اتصال زنده برقرار شد؛ می‌توانید صحبت کنید.");
    } catch (e) {
      const message = e instanceof Error ? e.message : "خطای ناشناخته";
      setError(message); setStatus("اتصال برقرار نشد");
      try { await sessionRef.current?.stop(); } catch {}
      sessionRef.current = null;
    } finally { setBusy(false); }
  }

  async function stopMeeting() {
    setBusy(true);
    try { await sessionRef.current?.stop(); } catch {}
    sessionRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setStatus("جلسه پایان یافت"); setBusy(false);
  }

  return <main className="wrap">
    <header><span className="logo">هـ</span><div><span className="tag">HAVRAZ • BOARDROOM</span><h1>اتاق هیئت‌مدیره مجازی</h1><p>جلسه رسمی و تصویری</p></div></header>
    <a href="/earnings" style={{display:"inline-block",marginBottom:16,padding:"11px 18px",borderRadius:10,background:"#c9a96d",color:"#101827",fontWeight:"bold",textDecoration:"none"}}>ورود به مرکز درآمدزایی هوراز</a>
    <section className="panel">
      <div className="status">{status}</div>
      <div className="stage">
        <video ref={videoRef} autoPlay playsInline className="liveVideo" />
        {!sessionRef.current && <div className="placeholder"><div className="avatar big">هـ</div><h2>اتاق جلسه آماده است</h2><p>با شروع اتصال، تصویر زنده در این قسمت نمایش داده می‌شود.</p></div>}
      </div>
      <h2>اعضای هیئت‌مدیره</h2>
      <div className="members">{members.map((m,i)=><button className={active===i?"member active":"member"} onClick={()=>setActive(i)} key={m.name}><span className="avatar">{m.initial}</span><b>{m.name}</b><small>{m.role}</small></button>)}</div>
      <p className="hint">عضو انتخاب‌شده: {members[active].name} — فعلاً فقط شناسه یک آواتار ثبت شده؛ برای سه چهره مستقل، دو آواتار دیگر هم لازم است.</p>
      <div className="actions"><button className="start" disabled={busy || !!sessionRef.current} onClick={startMeeting}>{busy ? "لطفاً صبر کنید..." : "شروع اتصال زنده"}</button><button className="stop" disabled={busy || !sessionRef.current} onClick={stopMeeting}>پایان جلسه</button></div>
      {error && <p className="error">{error}</p>}
    </section>
    <footer>مدیرعامل: شما • جلسه شماره ۰۰۱ • نسخه آزمایشی</footer>
  </main>;
}