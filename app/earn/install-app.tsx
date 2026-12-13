"use client";

import { useEffect, useState } from "react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

export default function InstallApp() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [message, setMessage] = useState("برای دسترسی سریع، هوراز را به صفحه اصلی گوشی اضافه کن.");

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        setMessage("اتصال آفلاین در این مرورگر فعال نشد؛ می‌توانی از منوی مرورگر نصب را امتحان کنی.");
      });
    }

    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
      setMessage("هوراز به صفحه اصلی گوشی اضافه شد.");
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function install() {
    if (!installPrompt) {
      setMessage("در Chrome اندروید، منوی سه‌نقطه را باز کن و «Install app» یا «افزودن به صفحه اصلی» را بزن.");
      return;
    }
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    setInstallPrompt(null);
    setMessage(choice.outcome === "accepted" ? "درخواست نصب پذیرفته شد." : "هر وقت خواستی از منوی Chrome نصبش کن.");
  }

  return (
    <section style={{ background: "#182840", border: "1px solid #3b5574", borderRadius: 14, padding: 14, marginBottom: 18 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <div>
          <strong style={{ display: "block", marginBottom: 5 }}>اپلیکیشن هوراز</strong>
          <span style={{ color: "#b7c6d8", fontSize: 12, lineHeight: 1.8 }}>{message}</span>
        </div>
        <button type="button" onClick={install} disabled={installed}
          style={{ border: 0, borderRadius: 9, padding: "11px 15px", background: installed ? "#46665d" : "#d8bb83", color: "#101827", fontWeight: 700, cursor: installed ? "default" : "pointer" }}>
          {installed ? "نصب شد" : "نصب روی گوشی"}
        </button>
      </div>
    </section>
  );
}
