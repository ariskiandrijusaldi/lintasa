export interface PlaceReview {
  id: string;
  author: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  role: string;
  date: string;
  rating: number;
  comment: string;
}

export interface PlaceFacility {
  label: string;
  icon: "wifi" | "mountain" | "plug" | "parking" | "camera" | "coffee" | "compass" | "utensils";
}

export interface PlaceDetailData {
  id: string;
  name: string;
  categoryLabel: string;
  breadcrumbLocation: string;
  openHours: string;
  updatedAt: string;
  distanceText: string;
  address: string;
  coordinates: string;
  googleMapsUrl: string;
  image: string;
  imageAlt: string;
  isPartner: boolean;
  googleRating: number;
  googleReviewCount: number;
  lintasaRating: number;
  lintasaMatchPercent: number;
  lintasaReviewCount: number;
  priceSymbol: "Rp" | "Rp Rp" | "Rp Rp Rp";
  priceStatus: "Hemat" | "Menengah" | "Premium";
  priceRangeText: string;
  priceNote: string;
  facilities: PlaceFacility[];
  recommendationSummary: string;
  recommendationPoints: string[];
  aboutDescription: string;
  atmosphere: string;
  highlights: string;
  visitorExperience: string;
  phoneNumber: string;
  initialReviews: PlaceReview[];
}

export const PLACE_DETAILS: Record<string, PlaceDetailData> = {
  "kopi-ngarai-sianok": {
    id: "kopi-ngarai-sianok",
    name: "Kopi Ngarai Sianok, Bukittinggi",
    categoryLabel: "Kafe & Kerja",
    breadcrumbLocation: "Bukittinggi, Sumatera Barat",
    openHours: "Buka · 08.00–22.00",
    updatedAt: "Diperbarui 24 Des 2026",
    distanceText: "1,2 km dari Anda · 5 menit",
    address: "Jl. Panorama Baru No. 14, Bukittinggi, Sumatera Barat",
    coordinates: "-0.3055, 100.3692",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=-0.3055,100.3692",
    image: "/images/place-kopi-senja.jpg",
    imageAlt: "Teras kayu Kopi Ngarai Sianok menghadap perbukitan hijau di Bukittinggi",
    isPartner: true,
    googleRating: 4.7,
    googleReviewCount: 1240,
    lintasaRating: 4.9,
    lintasaMatchPercent: 96,
    lintasaReviewCount: 184,
    priceSymbol: "Rp Rp",
    priceStatus: "Menengah",
    priceRangeText: "Rp 25.000 – Rp 65.000",
    priceNote: "per orang · sudah termasuk pajak",
    facilities: [
      { label: "Wi-Fi Cepat", icon: "wifi" },
      { label: "Pemandangan Alam", icon: "mountain" },
      { label: "Instagramable", icon: "camera" },
      { label: "Stopkontak", icon: "plug" },
      { label: "Parkir Luas", icon: "parking" },
    ],
    recommendationSummary:
      "Cocok untuk kerja santai maupun bersama keluarga: Wi-Fi cepat stabil, banyak stopkontak di area semi-terbuka menghadap lembah Ngarai Sianok, serta pilihan sarapan hangat dan kopi arabika Minang dengan harga ramah.",
    recommendationPoints: [
      "Pemandangan alam lembah hijau yang menenangkan",
      "Suasana nyaman dan sejuk untuk bekerja atau bersantai",
      "Banyak stopkontak dan koneksi Wi-Fi stabil",
      "Banyak ulasan positif dari komunitas penjelajah Lintasa",
    ],
    aboutDescription:
      "Menghadap langsung ke tebing hijau Ngarai Sianok di dataran tinggi Bukittinggi, kafe ini memadukan teras kayu terbuka yang sejuk dengan seduhan kopi arabika Solok dan Sumatera Barat. Ideal untuk bekerja jarak jauh sejak pagi hari atau bersantai menikmati udara pegunungan Minangkabau.",
    atmosphere:
      "Terbagi menjadi area indoor bernuansa kayu hangat dan dek outdoor beratap kanopi yang menghadap langsung ke lembah. Alunan musik akustik pelan membuat obrolan dan sesi fokus tetap nyaman sepanjang hari.",
    highlights:
      "Daya tarik utamanya adalah golden hour sore saat kabut tipis mulai turun di antara tebing Ngarai Sianok, ditemani manual brew lokal serta camilan tradisional hangat.",
    visitorExperience:
      "Mayoritas pengunjung menyukai kecepatan layanan, keramahan barista, serta ketersediaan area parkir yang memadai baik untuk motor maupun mobil rombongan.",
    phoneNumber: "+62 812-3456-7890",
    initialReviews: [
      {
        id: "rev-1",
        author: "Raka Pratama",
        initials: "RP",
        avatarBg: "bg-[#E0ECFF]",
        avatarText: "text-[#1D4ED8]",
        role: "Penjelajah Lokal",
        date: "20 Des 2026",
        rating: 5,
        comment:
          "Pemandangan Ngarai Sianok dari teras kayunya tenang sekali untuk kerja seharian. Koneksi Wi-Fi stabil sampai sore, dan seduhan arabika Solok-nya konsisten enak.",
      },
      {
        id: "rev-2",
        author: "Nadia Kusuma",
        initials: "NK",
        avatarBg: "bg-[#E6F7EE]",
        avatarText: "text-[#15803D]",
        role: "Kontributor",
        date: "16 Des 2026",
        rating: 4.8,
        comment:
          "Datang sekitar jam 8 pagi udara Bukittinggi masih segar sekali. Area parkirnya luas dan stafnya ramah membantu cari meja yang dekat colokan.",
      },
    ],
  },
  "kopi-senja-pinus": {
    id: "kopi-senja-pinus",
    name: "Kopi Senja Pinus, Bandung",
    categoryLabel: "Kafe & Kerja",
    breadcrumbLocation: "Lembang, Bandung",
    openHours: "Buka · 08.00–21.00",
    updatedAt: "Diperbarui 24 Des 2026",
    distanceText: "1,2 km dari Anda · 5 menit",
    address: "Jl. Raya Tangkuban Parahu No. 88, Lembang, Bandung Barat",
    coordinates: "-6.8096, 107.6169",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=-6.8096,107.6169",
    image: "/images/place-kopi-senja.jpg",
    imageAlt: "Suasana kafe kayu outdoor di tengah hutan pinus Lembang, Bandung",
    isPartner: true,
    googleRating: 4.8,
    googleReviewCount: 1240,
    lintasaRating: 4.9,
    lintasaMatchPercent: 95,
    lintasaReviewCount: 152,
    priceSymbol: "Rp Rp",
    priceStatus: "Menengah",
    priceRangeText: "Rp 28.000 – Rp 68.000",
    priceNote: "per orang · sudah termasuk pajak",
    facilities: [
      { label: "Wi-Fi Cepat", icon: "wifi" },
      { label: "Pemandangan Pinus", icon: "mountain" },
      { label: "Instagramable", icon: "camera" },
      { label: "Parkir Luas", icon: "parking" },
    ],
    recommendationSummary:
      "Pilihan utama untuk menikmati kopi hangat di bawah rindangnya hutan pinus Lembang dengan suasana sejuk dan area duduk kayu yang luas.",
    recommendationPoints: [
      "Udara sejuk khas dataran tinggi Lembang",
      "Area teras kayu estetik dan nyaman untuk foto",
      "Tersedia Wi-Fi serta colokan di area semi-indoor",
      "Cocok untuk kumpul santai maupun kerja remote",
    ],
    aboutDescription:
      "Kopi Senja Pinus menghadirkan pengalaman ngopi di tengah pepohonan pinus yang asri. Teras kayu bertingkatnya menjadi spot favorit pengunjung untuk melepas penat dari hiruk-pikuk kota Bandung.",
    atmosphere:
      "Tenang, alami, dan ramah keluarga dengan pencahayaan hangat saat menjelang senja.",
    highlights:
      "Signature kopi susu gula aren dan pisang goreng kayu manis yang pas dinikmati saat udara mulai dingin.",
    visitorExperience:
      "Disarankan datang pagi hari di akhir pekan untuk mendapatkan spot terbaik menghadap hutan pinus.",
    phoneNumber: "+62 813-2233-4455",
    initialReviews: [
      {
        id: "rev-ks-1",
        author: "Dimas Saputra",
        initials: "DS",
        avatarBg: "bg-[#E0ECFF]",
        avatarText: "text-[#1D4ED8]",
        role: "Penjelajah Lokal",
        date: "22 Des 2026",
        rating: 5,
        comment:
          "Suasananya benar-benar adem di bawah pohon pinus. Kopi manual brew dan camilannya juga memuaskan.",
      },
      {
        id: "rev-ks-2",
        author: "Ayu Lestari",
        initials: "AL",
        avatarBg: "bg-[#F3E8FF]",
        avatarText: "text-[#7E22CE]",
        role: "Kontributor",
        date: "18 Des 2026",
        rating: 4.5,
        comment:
          "Tempatnya instagramable dan parkirannya cukup lega. Kalau weekend lumayan ramai tapi tetap nyaman.",
      },
    ],
  },
  "danau-beratan-bali": {
    id: "danau-beratan-bali",
    name: "Danau Beratan, Bali",
    categoryLabel: "Wisata Alam",
    breadcrumbLocation: "Bedugul, Bali",
    openHours: "Buka · 07.00–19.00",
    updatedAt: "Diperbarui 23 Des 2026",
    distanceText: "2,0 km dari Anda · 9 menit",
    address: "Candikuning, Baturiti, Kabupaten Tabanan, Bali",
    coordinates: "-8.2752, 115.1668",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=-8.2752,115.1668",
    image: "/images/place-danau-beratan.jpg",
    imageAlt: "Pura Ulun Danu Beratan di tepi Danau Beratan, Bedugul, Bali",
    isPartner: false,
    googleRating: 4.9,
    googleReviewCount: 2100,
    lintasaRating: 4.9,
    lintasaMatchPercent: 98,
    lintasaReviewCount: 312,
    priceSymbol: "Rp",
    priceStatus: "Hemat",
    priceRangeText: "Rp 30.000 – Rp 50.000",
    priceNote: "tiket masuk per pengunjung",
    facilities: [
      { label: "Pemandangan Danau", icon: "mountain" },
      { label: "Instagramable", icon: "camera" },
      { label: "Parkir Luas", icon: "parking" },
      { label: "Rute Mudah", icon: "compass" },
    ],
    recommendationSummary:
      "Ikon wisata dataran tinggi Bali dengan pantulan pura di atas danau berkabut tipis serta taman yang sangat terawat.",
    recommendationPoints: [
      "Pemandangan pura ikonik di tepi danau yang tenang",
      "Suhu udara sejuk sepanjang hari",
      "Akses jalan mulus dan ramah anak-anak maupun lansia",
      "Banyak spot foto berlatar pegunungan hijau",
    ],
    aboutDescription:
      "Danau Beratan terletak di kawasan Bedugul yang terkenal dengan udara sejuk dan keindahan alam pegunungan. Kompleks Pura Ulun Danu Beratan yang tampak mengapung di tepi air menjadi daya tarik utama wisatawan lokal maupun mancanegara.",
    atmosphere:
      "Damai dan megah dengan perpaduan taman bunga tropis, danau yang tenang, dan latar bukit hijau.",
    highlights:
      "Pagi hari sebelum jam 9 memberikan pantulan air paling jernih dengan kabut tipis di punggung bukit.",
    visitorExperience:
      "Pengunjung dapat berjalan santai mengelilingi taman tepi danau, menyewa perahu kecil, atau bersantai di area gazebo.",
    phoneNumber: "+62 368-2033-100",
    initialReviews: [
      {
        id: "rev-db-1",
        author: "Putu Mahendra",
        initials: "PM",
        avatarBg: "bg-[#E0ECFF]",
        avatarText: "text-[#1D4ED8]",
        role: "Penjelajah Lokal",
        date: "21 Des 2026",
        rating: 5,
        comment:
          "Selalu jadi destinasi favorit kalau ke Bedugul. Kebersihan taman dan area sekitarnya sangat terjaga.",
      },
      {
        id: "rev-db-2",
        author: "Sinta Wijaya",
        initials: "SW",
        avatarBg: "bg-[#E6F7EE]",
        avatarText: "text-[#15803D]",
        role: "Kontributor",
        date: "14 Des 2026",
        rating: 5,
        comment:
          "Berangkat pagi benar-benar sepadan! Air danaunya tenang seperti cermin dan udaranya segar banget.",
      },
    ],
  },
  "teluk-phinisi-labuan-bajo": {
    id: "teluk-phinisi-labuan-bajo",
    name: "Teluk Phinisi, Labuan Bajo",
    categoryLabel: "Wisata Bahari",
    breadcrumbLocation: "Labuan Bajo, NTT",
    openHours: "Buka · 06.00–18.00",
    updatedAt: "Diperbarui 22 Des 2026",
    distanceText: "4,5 km dari Anda · 14 menit",
    address: "Pelabuhan Marina, Labuan Bajo, Manggarai Barat, NTT",
    coordinates: "-8.4964, 119.8877",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=-8.4964,119.8877",
    image: "/images/place-teluk-phinisi.jpg",
    imageAlt: "Kapal kayu phinisi di perairan jernih Teluk Phinisi, Labuan Bajo",
    isPartner: true,
    googleRating: 4.9,
    googleReviewCount: 1540,
    lintasaRating: 4.9,
    lintasaMatchPercent: 97,
    lintasaReviewCount: 205,
    priceSymbol: "Rp Rp Rp",
    priceStatus: "Premium",
    priceRangeText: "Rp 450.000 – Rp 1.500.000",
    priceNote: "paket perjalanan laut per orang",
    facilities: [
      { label: "Pemandangan Laut", icon: "mountain" },
      { label: "Instagramable", icon: "camera" },
      { label: "Pemandu Lokal", icon: "compass" },
      { label: "Kafe Dek", icon: "coffee" },
    ],
    recommendationSummary:
      "Pengalaman berlayar melintasi perairan jernih Labuan Bajo dengan kapal kayu phinisi berstandar mitra resmi Lintasa.",
    recommendationPoints: [
      "Air laut biru jernih dengan panorama pulau eksotis",
      "Armada kapal phinisi terawat dan kru berpengalaman",
      "Momen matahari terbenam yang tak terlupakan",
      "Cocok untuk liburan rombongan maupun bulan madu",
    ],
    aboutDescription:
      "Teluk Phinisi menjadi titik keberangkatan terbaik untuk menjelajahi gugusan pulau di sekitar Labuan Bajo. Dari atas dek kapal kayu tradisional, Anda dapat menikmati gradasi laut biru jernih dan bukit sabana.",
    atmosphere:
      "Eksklusif, santai, dan dekat dengan keindahan laut timur Indonesia.",
    highlights:
      "Perjalanan sore menikmati angin laut dan pemandangan matahari terbenam langsung dari haluan kapal.",
    visitorExperience:
      "Seluruh mitra kapal telah dilengkapi perlengkapan keselamatan standar dan jadwal keberangkatan yang tepat waktu.",
    phoneNumber: "+62 811-5678-9900",
    initialReviews: [
      {
        id: "rev-tp-1",
        author: "Arif Hidayat",
        initials: "AH",
        avatarBg: "bg-[#E0ECFF]",
        avatarText: "text-[#1D4ED8]",
        role: "Penjelajah Lokal",
        date: "19 Des 2026",
        rating: 5,
        comment:
          "Pelayanan kru sangat ramah dan kapalnya bersih. Sunset dari dek atas benar-benar luar biasa!",
      },
      {
        id: "rev-tp-2",
        author: "Maya Sari",
        initials: "MS",
        avatarBg: "bg-[#F3E8FF]",
        avatarText: "text-[#7E22CE]",
        role: "Kontributor",
        date: "11 Des 2026",
        rating: 4.8,
        comment:
          "Jadwalnya rapi dan informasi harga di Lintasa sesuai dengan paket yang kami pilih di lokasi.",
      },
    ],
  },
  "pendopo-rasa-yogyakarta": {
    id: "pendopo-rasa-yogyakarta",
    name: "Pendopo Rasa, Yogyakarta",
    categoryLabel: "Kuliner Nusantara",
    breadcrumbLocation: "Yogyakarta",
    openHours: "Buka · 09.00–22.00",
    updatedAt: "Diperbarui 24 Des 2026",
    distanceText: "1,9 km dari Anda · 7 menit",
    address: "Jl. Kaliurang KM 7,5 No. 22, Sleman, Yogyakarta",
    coordinates: "-7.7478, 110.3879",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=-7.7478,110.3879",
    image: "/images/place-pendopo-rasa.jpg",
    imageAlt: "Restoran joglo kayu tradisional Pendopo Rasa dengan taman tropis di Yogyakarta",
    isPartner: false,
    googleRating: 4.7,
    googleReviewCount: 890,
    lintasaRating: 4.8,
    lintasaMatchPercent: 93,
    lintasaReviewCount: 118,
    priceSymbol: "Rp Rp",
    priceStatus: "Menengah",
    priceRangeText: "Rp 30.000 – Rp 75.000",
    priceNote: "per orang · tersedia paket keluarga",
    facilities: [
      { label: "Kuliner Lokal", icon: "utensils" },
      { label: "Parkir Luas", icon: "parking" },
      { label: "Instagramable", icon: "camera" },
      { label: "Wi-Fi Gratis", icon: "wifi" },
    ],
    recommendationSummary:
      "Rumah makan bernuansa joglo Jawa klasik dengan sajian Nusantara hangat, cocok untuk makan bersama keluarga maupun jamuan tamu.",
    recommendationPoints: [
      "Arsitektur pendopo kayu jati yang hangat dan otentik",
      "Pilihan menu Nusantara lengkap dengan porsi pas",
      "Halaman taman luas yang nyaman untuk anak-anak",
      "Pelayanan cepat dan ramah khas Yogyakarta",
    ],
    aboutDescription:
      "Pendopo Rasa menyajikan kekayaan kuliner Jawa dan Nusantara dalam bangunan joglo tradisional berhias taman tropis. Lampu-lampu gantung yang menyala saat malam menghadirkan suasana makan malam yang akrab dan tenang.",
    atmosphere:
      "Hangat, klasik, dan lapang dengan sirkulasi udara alami dari taman di sekeliling pendopo.",
    highlights:
      "Nasi liwet kendil, ayam panggang bumbu rujak, serta wedang uwuh hangat sebagai penutup.",
    visitorExperience:
      "Cocok untuk reservasi keluarga besar maupun makan siang santai bersama rekan perjalanan.",
    phoneNumber: "+62 274-5566-778",
    initialReviews: [
      {
        id: "rev-pr-1",
        author: "Bima Nugroho",
        initials: "BN",
        avatarBg: "bg-[#E0ECFF]",
        avatarText: "text-[#1D4ED8]",
        role: "Penjelajah Lokal",
        date: "20 Des 2026",
        rating: 5,
        comment:
          "Suasana joglonya bikin betah berlama-lama. Menu masakan Nusantaran-nya autentik dan harganya masih bersahabat.",
      },
      {
        id: "rev-pr-2",
        author: "Rina Wulandari",
        initials: "RW",
        avatarBg: "bg-[#E6F7EE]",
        avatarText: "text-[#15803D]",
        role: "Kontributor",
        date: "15 Des 2026",
        rating: 4.5,
        comment:
          "Sangat cocok buat makan malam keluarga. Parkiran luas dan stafnya cekatan membantu rombongan kami.",
      },
    ],
  },
};

export const DEFAULT_PLACE_ID = "kopi-ngarai-sianok";

export function getAllPlaceIds(): string[] {
  return Object.keys(PLACE_DETAILS);
}
