export type CategoryId = "all" | "wisata" | "kuliner" | "kafe" | "penginapan";
export type FilterId = "dekat" | "terbaik" | "pas";
export type PriceLevel = "all" | "murah" | "menengah" | "mahal";

export interface PlaceItem {
  id: string;
  name: string;
  categoryLabel: string;
  categoryId: Exclude<CategoryId, "all">;
  location: string;
  distanceKm: number;
  distanceLabel: string;
  durationLabel: string;
  rating: number;
  reviewCount: number;
  priceLabel: "Rp" | "Rp Rp" | "Rp Rp Rp";
  priceLevel: Exclude<PriceLevel, "all">;
  isPartner: boolean;
  image: string;
  imageAlt: string;
  description: string;
  highlights: string[];
}

export const CATEGORY_OPTIONS: {
  id: Exclude<CategoryId, "all">;
  label: string;
}[] = [
  { id: "wisata", label: "Wisata" },
  { id: "kuliner", label: "Kuliner" },
  { id: "kafe", label: "Kafe & Kerja" },
  { id: "penginapan", label: "Penginapan" },
];

export const FILTER_OPTIONS: {
  id: FilterId;
  label: string;
}[] = [
  { id: "dekat", label: "Lintas Dekat" },
  { id: "terbaik", label: "Terbaik" },
  { id: "pas", label: "Pas" },
];

export const PRICE_OPTIONS: {
  value: PriceLevel;
  label: string;
}[] = [
  { value: "all", label: "Semua Harga" },
  { value: "murah", label: "Murah" },
  { value: "menengah", label: "Menengah" },
  { value: "mahal", label: "Mahal" },
];

export const POPULAR_PLACES: PlaceItem[] = [
  {
    id: "kopi-senja-pinus",
    name: "Kopi Senja Pinus, Bandung",
    categoryLabel: "Kafe & Kerja",
    categoryId: "kafe",
    location: "Lembang, Bandung",
    distanceKm: 1.2,
    distanceLabel: "1,2 km",
    durationLabel: "5 menit",
    rating: 4.8,
    reviewCount: 1240,
    priceLabel: "Rp Rp",
    priceLevel: "menengah",
    isPartner: true,
    image: "/images/place-kopi-senja.jpg",
    imageAlt: "Suasana kafe kayu outdoor di tengah hutan pinus Lembang, Bandung",
    description:
      "Kafe bernuansa alam di kawasan hutan pinus Lembang dengan area teras kayu yang nyaman untuk bersantai maupun bekerja jarak jauh.",
    highlights: ["Area Outdoor", "Wi-Fi Tersedia", "Mitra Resmi", "Ramah Keluarga"],
  },
  {
    id: "danau-beratan-bali",
    name: "Danau Beratan, Bali",
    categoryLabel: "Wisata Alam",
    categoryId: "wisata",
    location: "Bedugul, Bali",
    distanceKm: 2.0,
    distanceLabel: "2,0 km",
    durationLabel: "9 menit",
    rating: 4.9,
    reviewCount: 2100,
    priceLabel: "Rp",
    priceLevel: "murah",
    isPartner: false,
    image: "/images/place-danau-beratan.jpg",
    imageAlt: "Pura Ulun Danu Beratan di tepi Danau Beratan, Bedugul, Bali",
    description:
      "Destinasi danau pegunungan yang ikonik dengan udara sejuk dan pemandangan pura berlatar perbukitan hijau yang menenangkan.",
    highlights: ["Spot Foto", "Udara Sejuk", "Wisata Keluarga", "Akses Mudah"],
  },
  {
    id: "teluk-phinisi-labuan-bajo",
    name: "Teluk Phinisi, Labuan Bajo",
    categoryLabel: "Wisata Bahari",
    categoryId: "wisata",
    location: "Labuan Bajo",
    distanceKm: 4.5,
    distanceLabel: "4,5 km",
    durationLabel: "14 menit",
    rating: 4.9,
    reviewCount: 1540,
    priceLabel: "Rp Rp Rp",
    priceLevel: "mahal",
    isPartner: true,
    image: "/images/place-teluk-phinisi.jpg",
    imageAlt: "Kapal kayu phinisi di perairan jernih Teluk Phinisi, Labuan Bajo",
    description:
      "Pengalaman bahari berlayar melintasi perairan jernih Labuan Bajo dengan panorama perbukitan kepulauan yang memukau.",
    highlights: ["Wisata Laut", "Mitra Resmi", "Sunset View", "Pemandu Lokal"],
  },
  {
    id: "pendopo-rasa-yogyakarta",
    name: "Pendopo Rasa, Yogyakarta",
    categoryLabel: "Kuliner Nusantara",
    categoryId: "kuliner",
    location: "Yogyakarta",
    distanceKm: 1.9,
    distanceLabel: "1,9 km",
    durationLabel: "7 menit",
    rating: 4.7,
    reviewCount: 890,
    priceLabel: "Rp Rp",
    priceLevel: "menengah",
    isPartner: false,
    image: "/images/place-pendopo-rasa.jpg",
    imageAlt: "Restoran joglo kayu tradisional Pendopo Rasa dengan taman tropis di Yogyakarta",
    description:
      "Rumah makan bernuansa pendopo Jawa dengan sajian kuliner khas Nusantara dalam suasana halaman hijau yang hangat.",
    highlights: ["Kuliner Lokal", "Suasana Tradisional", "Parkir Luas", "Cocok Rombongan"],
  },
];

export function formatReviewCount(count: number): string {
  return count.toLocaleString("id-ID");
}
