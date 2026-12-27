import { NextResponse } from "next/server";
import { z } from "zod";
import { pool } from "@/lib/db";
import { jarakKm } from "@/lib/jarak";
import { getPlaceRatings } from "@/lib/places";
import { allowRequest, clientKey } from "@/lib/rate-limit";
import { hitungSkor, type Mode } from "@/lib/skor";
import type { RowDataPacket } from "mysql2";

const inputSchema = z.object({
  lat: z.number().finite().min(-90).max(90),
  lng: z.number().finite().min(-180).max(180),
  kategori: z.enum(["wisata", "makan", "menginap"]),
  mode: z.enum(["dekat", "terbaik", "pas"]).optional(),
  anggaran: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
  penggunaId: z.number().int().positive().safe().optional(),
}).strict();

interface Candidate extends RowDataPacket {
  id: number;
  nama: string;
  latitude: number;
  longitude: number;
  tingkatHarga: number;
  placeId: string | null;
  isMitra: number;
  ratingLokal: number | string | null;
  ulasanLokal: number | string;
}

function alasan(mode: Mode, jarak: number, rating: number, isMitra: boolean): string {
  const bagian = mode === "dekat"
    ? `Dipilih karena dekat (${jarak.toFixed(1)} km)`
    : mode === "terbaik"
      ? `Dipilih berdasarkan rating ${rating.toFixed(1)}/5`
      : `Pilihan seimbang, berjarak ${jarak.toFixed(1)} km dengan rating ${rating.toFixed(1)}/5`;
  return `${bagian}${isMitra ? " dan merupakan mitra Lintasa." : "."}`;
}

function mapsSearchUri(latitude: number, longitude: number, placeId: string | null): string {
  const query = encodeURIComponent(`${latitude},${longitude}`);
  const place = placeId ? `&query_place_id=${encodeURIComponent(placeId)}` : "";
  return `https://www.google.com/maps/search/?api=1&query=${query}${place}`;
}

export async function POST(request: Request) {
  if (!allowRequest(`rekomendasi:${clientKey(request)}`, 20, 60_000)) {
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
    const { lat, lng, kategori, anggaran, penggunaId } = parsed.data;
    const mode = parsed.data.mode ?? "pas";
    const [rows] = await pool.execute<Candidate[]>(
      `SELECT t.id, t.nama, t.latitude, t.longitude, t.level_harga AS tingkatHarga,
              t.google_place_id AS placeId, t.is_mitra AS isMitra,
              COALESCE(AVG(u.bintang), t.rating_contoh, 0) AS ratingLokal,
              CASE WHEN COUNT(u.id) > 0 THEN COUNT(u.id) ELSE COALESCE(t.ulasan_contoh, 0) END AS ulasanLokal
       FROM tempat t
       LEFT JOIN ulasan u ON u.tempat_id = t.id
       WHERE t.kategori = ?
       GROUP BY t.id, t.nama, t.latitude, t.longitude, t.level_harga, t.google_place_id,
                t.is_mitra, t.rating_contoh, t.ulasan_contoh`,
      [kategori],
    );

    let anggaranSkor = anggaran;
    if (anggaranSkor === undefined && penggunaId !== undefined) {
      const [preferensi] = await pool.execute<(RowDataPacket & { hargaFavorit: number | null })[]>(
        `SELECT ROUND(
         SUM(t.level_harga * CASE i.aksi WHEN 'simpan' THEN 3 WHEN 'kunjungi' THEN 2 ELSE 1 END)
           / SUM(CASE i.aksi WHEN 'simpan' THEN 3 WHEN 'kunjungi' THEN 2 ELSE 1 END)
         ) AS hargaFavorit
         FROM interaksi i
         INNER JOIN tempat t ON t.id = i.tempat_id
         WHERE i.pengguna_id = ? AND t.kategori = ?`,
        [penggunaId, kategori],
      );
      const inferredBudget = Number(preferensi[0]?.hargaFavorit);
      if (Number.isInteger(inferredBudget) && inferredBudget >= 1 && inferredBudget <= 3) {
        anggaranSkor = inferredBudget as 1 | 2 | 3;
      }
    }

    const candidates = rows.map((row) => ({
      row,
      jarak: jarakKm(lat, lng, Number(row.latitude), Number(row.longitude)),
    })).sort((a, b) => a.jarak - b.jarak).slice(0, 12);
    const ratingsGoogle = await getPlaceRatings(
      candidates.flatMap(({ row }) => row.placeId ? [row.placeId] : []),
    );
    const results = candidates.map(({ row, jarak }) => {
      const google = row.placeId ? ratingsGoogle.get(row.placeId) : undefined;
      const rating = google?.rating ?? Number(row.ratingLokal ?? 0);
      const ulasan = google?.ulasan ?? Number(row.ulasanLokal);
      return {
        id: Number(row.id),
        nama: row.nama,
        latitude: Number(row.latitude),
        longitude: Number(row.longitude),
        jarakKm: Number(jarak.toFixed(2)),
        rating: Number(rating.toFixed(1)),
        ulasan,
        sumberRating: google ? "google" as const : "lokal" as const,
        mapsUri: google?.mapsUri ?? mapsSearchUri(Number(row.latitude), Number(row.longitude), row.placeId),
        isMitra: Boolean(row.isMitra),
        alasan: alasan(mode, jarak, rating, Boolean(row.isMitra)),
        tingkatHarga: Number(row.tingkatHarga),
      };
    });
    const globalRating = results.length
      ? results.reduce((sum, item) => sum + item.rating, 0) / results.length
      : 4;
    const hasil = results
      .map((item) => ({
        ...item,
        _skor: hitungSkor({
          rating: item.rating,
          ulasan: item.ulasan,
          jarakKm: item.jarakKm,
          tingkatHarga: item.tingkatHarga,
        }, mode, anggaranSkor, globalRating),
      }))
      .sort((a, b) => b._skor - a._skor)
      .slice(0, 5)
      .map(({ tingkatHarga: _tingkatHarga, _skor: _skor, ...item }) => item);

    return NextResponse.json({ hasil });
  } catch (error) {
    console.error("Gagal membuat rekomendasi:", error);
    return NextResponse.json({ error: "Rekomendasi belum dapat dimuat. Periksa koneksi database." }, { status: 503 });
  }
}
