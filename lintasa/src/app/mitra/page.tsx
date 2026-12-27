import type { Metadata } from "next";
import { MitraDashboardClient } from "@/components/mitra/MitraDashboardClient";

export const metadata: Metadata = {
  title: "Dasbor Mitra | Lintasa",
  description:
    "Panel pengelola mitra Lintasa untuk mengelola tempat terdaftar, memantau rata-rata rating, dan jumlah ulasan pengunjung.",
};

export default function MitraPage() {
  return <MitraDashboardClient />;
}
