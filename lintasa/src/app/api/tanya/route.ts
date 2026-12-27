import { NextResponse } from "next/server";
import { z } from "zod";
import { parseFilter } from "@/lib/gemini";
import { allowRequest, clientKey } from "@/lib/rate-limit";

const inputSchema = z.object({ kalimat: z.string().trim().min(1).max(1000) }).strict();

export async function POST(request: Request) {
  if (!allowRequest(`tanya:${clientKey(request)}`, 10, 60_000)) {
    return NextResponse.json({ error: "Terlalu banyak permintaan. Coba lagi sebentar." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body harus berupa JSON yang valid." }, { status: 400 });
  }
  const parsed = inputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Input tidak valid.", detail: parsed.error.flatten() }, { status: 400 });
  }

  const filter = await parseFilter(parsed.data.kalimat);
  return NextResponse.json({ filter });
}
