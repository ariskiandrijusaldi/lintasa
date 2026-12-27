export type Mode = "dekat" | "terbaik" | "pas";

export interface RatingInput {
  rating: number;
  ulasan: number;
  jarakKm: number;
  tingkatHarga: number;
}

const BOBOT: Record<Mode, [number, number, number]> = {
  dekat: [0.2, 0.7, 0.1],
  terbaik: [0.7, 0.2, 0.1],
  pas: [0.5, 0.3, 0.2],
};

export function ratingAdil(rating: number, ulasan: number, rataRataGlobal: number): number {
  const v = Math.max(0, ulasan);
  return (v / (v + 50)) * rating + (50 / (v + 50)) * rataRataGlobal;
}

export function hitungSkor(
  tempat: RatingInput,
  mode: Mode,
  anggaran?: 1 | 2 | 3,
  rataRataGlobal = 4,
): number {
  const [bRating, bJarak, bHarga] = BOBOT[mode];
  const dekat = Math.max(0, 1 - Math.min(tempat.jarakKm, 100) / 100);
  const cocokHarga = anggaran === undefined
    ? 1
    : Math.max(0, 1 - Math.abs(tempat.tingkatHarga - anggaran) / 2);
  return bRating * (ratingAdil(tempat.rating, tempat.ulasan, rataRataGlobal) / 5)
    + bJarak * dekat
    + bHarga * cocokHarga;
}
