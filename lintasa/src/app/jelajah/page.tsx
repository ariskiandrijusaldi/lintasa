import type { Metadata } from "next";
import { ExplorePageClient } from "@/components/explore/ExplorePageClient";

export const metadata: Metadata = {
  title: "Jelajah Tempat & Peta Sumatera Barat | Lintasa",
  description:
    "Jelajahi tempat wisata, kuliner, dan destinasi menarik di Sumatera Barat lengkap dengan peta interaktif Leaflet dan filter cerdas.",
};

export default function JelajahPage() {
  return <ExplorePageClient />;
}
