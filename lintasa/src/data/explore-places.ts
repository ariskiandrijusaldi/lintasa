export type ExploreCategory = "semua" | "wisata" | "makan" | "menginap";
export type ExploreMode = "dekat" | "terbaik" | "pas";
export type BudgetFilter = "semua" | "hemat" | "menengah" | "premium";

export interface ExplorePlace {
  id: string;
  name: string;
  shortName: string;
  category: Exclude<ExploreCategory, "semua">;
  categoryLabel: string;
  city: string;
  distanceKm: number;
  distanceText: string;
  durationText: string;
  description: string;
  rating: number;
  reviewCount: number;
  priceLabel: "Rp" | "Rp Rp" | "Rp Rp Rp";
  budget: Exclude<BudgetFilter, "semua">;
  isPartner: boolean;
  image: string;
  imageAlt: string;
  lat: number;
  lng: number;
  detailHref: string;
}

export const SUMBAR_CENTER: [number, number] = [-0.3055, 100.3692];

export const EXPLORE_PLACES: ExplorePlace[] = [
  {
    id: "jam-gadang-bukittinggi",
    name: "Jam Gadang, Bukittinggi",
    shortName: "Jam Gadang",
    category: "wisata",
    categoryLabel: "Wisata",
    city: "Bukittinggi",
    distanceKm: 1.2,
    distanceText: "1,2 km",
    durationText: "5 menit",
    description:
      "Ikon bersejarah di pusat Bukittinggi, ramai dan mudah dijangkau jalan kaki.",
    rating: 4.8,
    reviewCount: 3420,
    priceLabel: "Rp",
    budget: "hemat",
    isPartner: true,
    image: "/images/place-pendopo-rasa.jpg",
    imageAlt: "Jam Gadang dan suasana arsitektur khas di Bukittinggi, Sumatera Barat",
    lat: -0.3052,
    lng: 100.3695,
    detailHref: "/detail-tempat",
  },
  {
    id: "danau-maninjau-agam",
    name: "Danau Maninjau, Agam",
    shortName: "Danau Maninjau",
    category: "menginap",
    categoryLabel: "Menginap",
    city: "Agam",
    distanceKm: 36,
    distanceText: "36 km",
    durationText: "50 menit",
    description:
      "Penginapan tepi danau kaldera yang tenang dengan udara sejuk pegunungan.",
    rating: 4.8,
    reviewCount: 1850,
    priceLabel: "Rp",
    budget: "menengah",
    isPartner: true,
    image: "/images/place-danau-beratan.jpg",
    imageAlt: "Pemandangan danau pegunungan yang tenang di Danau Maninjau, Agam",
    lat: -0.3189,
    lng: 100.1932,
    detailHref: "/tempat/danau-beratan-bali",
  },
  {
    id: "lembah-harau-lima-puluh-kota",
    name: "Lembah Harau, Lima Puluh Kota",
    shortName: "Lembah Harau",
    category: "wisata",
    categoryLabel: "Wisata",
    city: "Lima Puluh Kota",
    distanceKm: 42,
    distanceText: "42 km",
    durationText: "55 menit",
    description:
      "Lembah tebing granit dan air terjun sejuk, ideal untuk piknik keluarga.",
    rating: 4.9,
    reviewCount: 2190,
    priceLabel: "Rp",
    budget: "hemat",
    isPartner: false,
    image: "/images/place-kopi-senja.jpg",
    imageAlt: "Nuansa alam hijau pegunungan di Lembah Harau, Lima Puluh Kota",
    lat: -0.1066,
    lng: 100.6669,
    detailHref: "/tempat/kopi-senja-pinus",
  },
  {
    id: "pantai-air-manis-padang",
    name: "Pantai Air Manis, Padang",
    shortName: "Pantai Air Manis",
    category: "makan",
    categoryLabel: "Makan",
    city: "Padang",
    distanceKm: 94,
    distanceText: "94 km",
    durationText: "2 jam 10 mnt",
    description:
      "Santap ikan bakar segar di tepi pantai berombak tenang saat senja.",
    rating: 4.6,
    reviewCount: 1640,
    priceLabel: "Rp",
    budget: "menengah",
    isPartner: false,
    image: "/images/place-teluk-phinisi.jpg",
    imageAlt: "Pemandangan pesisir pantai berombak tenang di Pantai Air Manis, Padang",
    lat: -0.9857,
    lng: 100.3612,
    detailHref: "/tempat/teluk-phinisi-labuan-bajo",
  },
];

export const BUDGET_OPTIONS: { value: BudgetFilter; label: string }[] = [
  { value: "semua", label: "Semua Anggaran" },
  { value: "hemat", label: "Hemat (Rp)" },
  { value: "menengah", label: "Menengah (Rp Rp)" },
  { value: "premium", label: "Premium (Rp Rp Rp)" },
];

export const MODE_OPTIONS: { value: ExploreMode; label: string }[] = [
  { value: "dekat", label: "Lintas Dekat" },
  { value: "terbaik", label: "Lintas Terbaik" },
  { value: "pas", label: "Lintas Pas" },
];

export const CATEGORY_FILTER_OPTIONS: {
  value: ExploreCategory;
  label: string;
}[] = [
  { value: "semua", label: "Semua" },
  { value: "wisata", label: "Wisata" },
  { value: "makan", label: "Makan" },
  { value: "menginap", label: "Menginap" },
];
