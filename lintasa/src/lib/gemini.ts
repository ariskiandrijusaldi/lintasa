import { GoogleGenAI } from "@google/genai";
import { z } from "zod";

const filterSchema = z.object({
  kategori: z.enum(["wisata", "makan", "menginap"]),
  mode: z.enum(["dekat", "terbaik", "pas"]).default("pas"),
  anggaran: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
}).strict();

export type FilterTanya = z.infer<typeof filterSchema>;

function errorSummary(error: unknown): string {
  if (!(error instanceof Error)) return "Unknown error";
  const status = "status" in error ? String(error.status) : undefined;
  const message = error.message
    .replace(/AIza[\w-]{20,}/g, "[redacted]")
    .replace(/key=([^&\s]+)/gi, "key=[redacted]")
    .slice(0, 240);
  return `${error.name}${status ? ` HTTP ${status}` : ""}: ${message}`;
}

export async function parseFilter(kalimat: string): Promise<FilterTanya | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  try {
    const ai = new GoogleGenAI({ apiKey });
    const result = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      contents: [
        "Ubah permintaan rekomendasi wisata Sumatera Barat menjadi JSON saja. " +
        'Schema: {"kategori":"wisata|makan|menginap","mode":"dekat|terbaik|pas","anggaran":1|2|3}. ' +
        "Kategori wisata mencakup tempat/atraksi, makan mencakup kuliner, menginap mencakup hotel/penginapan. " +
        "Mode dekat untuk jarak, terbaik untuk rating/kualitas, pas untuk seimbang. " +
        "Anggaran 1 hemat, 2 menengah, 3 premium. Jika tidak bisa ditentukan, jawab null.",
        `Permintaan: ${kalimat}`,
      ].join("\n"),
      config: {
        responseMimeType: "application/json",
        temperature: 0,
        httpOptions: { timeout: 15_000 },
      },
    });

    const raw = result.text?.trim();
    if (!raw) {
      console.warn("[gemini] Model returned an empty response.");
      return null;
    }
    if (raw === "null") return null;
    const parsed: unknown = JSON.parse(raw);
    const validated = filterSchema.safeParse(parsed);
    if (!validated.success) {
      console.warn("[gemini] Model response did not match the filter schema.");
      return null;
    }
    return validated.data;
  } catch (error) {
    console.error(`[gemini] Request failed: ${errorSummary(error)}`);
    return null;
  }
}
