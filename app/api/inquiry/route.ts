import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, company, email, skus, notes } = body || {};

    if (!name || !company || !email) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Log to Vercel function logs
    console.log("[conduit:inquiry]", {
      name,
      company,
      email,
      skus,
      notes,
      receivedAt: new Date().toISOString(),
    });

    // Forward to webhook if CONDUIT_INQUIRY_WEBHOOK is set (Zapier, Make, Formspree, etc.)
    const webhook = process.env.CONDUIT_INQUIRY_WEBHOOK;
    if (webhook) {
      try {
        await fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, company, email, skus, notes }),
        });
      } catch (err) {
        console.error("[conduit:inquiry] webhook forward failed", err);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[conduit:inquiry] error", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
