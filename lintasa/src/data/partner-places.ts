export interface PartnerPlace {
  id: string;
  name: string;
  googlePlaceId: string;
  category: string;
  priceLabel: "Rp" | "Rp Rp" | "Rp Rp Rp";
  rating: number;
  reviewCount: number;
  status: "Mitra Aktif" | "Menunggu Verifikasi";
  detailHref: string;
}

export const INITIAL_PARTNER_PLACES: PartnerPlace[] = [
  {
    id: "kopi-senja-pinus",
    name: "Kopi Senja Pinus, Bandung",
    googlePlaceId: "ChIJx9...88bdg",
    category: "Kafe & Kerja",
    priceLabel: "Rp Rp",
    rating: 4.8,
    reviewCount: 1240,
    status: "Mitra Aktif",
    detailHref: "/tempat/kopi-senja-pinus",
  },
  {
    id: "teluk-phinisi-labuan-bajo",
    name: "Teluk Phinisi, Labuan Bajo",
    googlePlaceId: "ChIJw2...41ljo",
    category: "Wisata Bahari",
    priceLabel: "Rp Rp Rp",
    rating: 4.9,
    reviewCount: 1540,
    status: "Mitra Aktif",
    detailHref: "/tempat/teluk-phinisi-labuan-bajo",
  },
];

export const CATEGORY_CHOICES = [
  "Kafe & Kerja",
  "Wisata Bahari",
  "Wisata Alam",
  "Kuliner Nusantara",
  "Penginapan",
];

export const PRICE_CHOICES: PartnerPlace["priceLabel"][] = [
  "Rp",
  "Rp Rp",
  "Rp Rp Rp",
];
