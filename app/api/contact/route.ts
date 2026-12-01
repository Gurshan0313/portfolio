import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (
    !b ||
    typeof b.name !== "string" || b.name.trim().length < 2 || b.name.length > 100 ||
    !/^\S+@\S+\.\S+$/.test(b.email ?? "") ||
    typeof b.message !== "string" || b.message.trim().length < 10 || b.message.length > 5000
  ) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!key || !to) {
    // Local development without email configured: log instead of sending
    if (process.env.NODE_ENV !== "production") {
      console.log("Contact form (email not configured):", b);
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ error: "Email not configured" }, { status: 500 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to,
      reply_to: b.email,
      subject: `New portfolio message from ${b.name}`,
      text: `Name: ${b.name}\nEmail: ${b.email}\nProject type: ${b.type ?? "-"}\n\n${b.message}`,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return NextResponse.json({ error: "Send failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}