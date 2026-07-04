import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

const TRADES = ["Plumber", "Electrician", "HVAC", "Locksmith", "Other"] as const;

function normalizePhone(raw: string): string {
  // Store trimmed; keep formatting the user typed.
  return raw.trim();
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request body." },
        { status: 400 }
      );
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const trade = typeof body.trade === "string" ? body.trade.trim() : "";
    const phone = typeof body.phone === "string" ? normalizePhone(body.phone) : "";

    if (!name || name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name." },
        { status: 400 }
      );
    }
    if (!trade || !TRADES.includes(trade as (typeof TRADES)[number])) {
      return NextResponse.json(
        { ok: false, error: "Please select your trade." },
        { status: 400 }
      );
    }
    // Minimal phone validation: at least 7 digits.
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 7) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    const lead = await db.lead.create({
      data: { name, trade, phone },
      select: { id: true },
    });

    return NextResponse.json({ ok: true, id: lead.id });
  } catch (error) {
    console.error("[/api/contact] error:", error);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
