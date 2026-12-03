import { NextRequest, NextResponse } from "next/server";

const CRM_URL =
  process.env.CRM_LEADS_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://allancandido.com/api/leads"
    : "http://127.0.0.1:3011/api/leads");

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const payload = {
      ...body,
      site: body.site || "visiteprado",
      origem: body.origem || "visiteprado.com.br",
    };
    const res = await fetch(CRM_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    const data = await res.json().catch(() => ({ ok: res.ok }));
    return NextResponse.json(data, { status: res.ok ? 200 : res.status });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

