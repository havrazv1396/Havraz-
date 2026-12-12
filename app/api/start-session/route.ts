import { NextResponse } from "next/server";

export async function POST() {
  const apiKey = process.env.LIVEAVATAR_API_KEY;
  const avatarId = process.env.LIVEAVATAR_AVATAR_ID || "dc6a2ade-fcad-48b4-89ce-8ae807b18c32";
  const voiceId = process.env.LIVEAVATAR_VOICE_ID;
  const contextId = process.env.LIVEAVATAR_CONTEXT_ID;

  if (!apiKey) return NextResponse.json({ error: "کلید API در تنظیمات محرمانه سرور ثبت نشده است." }, { status: 500 });
  if (!voiceId || !contextId) return NextResponse.json({ error: "برای گفت‌وگوی FULL، شناسه Voice و Context از داشبورد LiveAvatar لازم است." }, { status: 500 });

  try {
    const response = await fetch("https://api.liveavatar.com/v1/sessions/token", {
      method: "POST",
      headers: { "X-API-KEY": apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "FULL",
        avatar_id: avatarId,
        avatar_persona: { voice_id: voiceId, context_id: contextId, language: "fa" },
        is_sandbox: true
      }),
      cache: "no-store"
    });
    const result = await response.json();
    if (!response.ok) return NextResponse.json({ error: result?.message || result?.error || "LiveAvatar درخواست را نپذیرفت." }, { status: response.status });
    return NextResponse.json({ session_token: result.data.session_token, session_id: result.data.session_id });
  } catch {
    return NextResponse.json({ error: "ارتباط با سرویس LiveAvatar برقرار نشد." }, { status: 502 });
  }
}