import { NextResponse } from "next/server";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { z } from "zod";
import { pool } from "@/lib/db";
import { allowRequest, clientKey } from "@/lib/rate-limit";

const inputSchema = z.object({
  penggunaId: z.number().int().positive().safe(),
  tempatId: z.number().int().positive().safe(),
  aksi: z.enum(["lihat", "simpan", "kunjungi"]),
}).strict();

interface ExistsRow extends RowDataPacket {
  penggunaAda: number;
  tempatAda: number;
}

export async function POST(request: Request) {
  if (!allowRequest(`interaksi:${clientKey(request)}`, 60, 60_000)) {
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

  try {
    const { penggunaId, tempatId, aksi } = parsed.data;
    const [exists] = await pool.execute<ExistsRow[]>(
      `SELECT
         EXISTS(SELECT 1 FROM pengguna WHERE id = ?) AS penggunaAda,
         EXISTS(SELECT 1 FROM tempat WHERE id = ?) AS tempatAda`,
      [penggunaId, tempatId],
    );
    if (!exists[0]?.penggunaAda || !exists[0]?.tempatAda) {
      return NextResponse.json({ error: "Pengguna atau tempat tidak ditemukan." }, { status: 404 });
    }

    await pool.execute<ResultSetHeader>(
      "INSERT INTO interaksi (pengguna_id, tempat_id, aksi) VALUES (?, ?, ?)",
      [penggunaId, tempatId, aksi],
    );
    return NextResponse.json({ tersimpan: true }, { status: 201 });
  } catch (error) {
    console.error("Gagal menyimpan interaksi:", error);
    return NextResponse.json({ error: "Interaksi belum dapat disimpan. Periksa koneksi database." }, { status: 503 });
  }
}
