export interface Product {
  id: string;
  title: string;
  description: string;
  originalPrice: number;
  promoPrice: number;
  features: string[];
  badge?: string;
  popular?: boolean;
  image?: string;
}

export const products: Product[] = [
  {
    id: "paket-250",
    title: "250+ Desain Rumah Lengkap",
    description: "Fasad, Denah, RAB Dll + Bonus",
    originalPrice: 1000000,
    promoPrice: 99000,
    features: ["250+ File Desain", "Fasad & Denah", "RAB Lengkap", "Bonus Video Tutorial"],
    badge: "BEST SELLER",
    popular: true,
  },
  {
    id: "paket-100",
    title: "100+ Desain Rumah Lengkap",
    description: "Fasad, Denah, RAB Dll",
    originalPrice: 690000,
    promoPrice: 49000,
    features: ["100+ File Desain", "Fasad & Denah", "RAB Lengkap"],
  },
  {
    id: "paket-101",
    title: "101 Desain Rumah",
    description: "Fasad, Denah, RAB Dll",
    originalPrice: 590000,
    promoPrice: 45000,
    features: ["101 File Desain", "Fasad & Denah", "RAB Lengkap"],
  },
  {
    id: "paket-70",
    title: "70+ Desain Rumah",
    description: "Fasad, Denah, RAB Dll",
    originalPrice: 490000,
    promoPrice: 40000,
    features: ["70+ File Desain", "Fasad & Denah", "RAB Lengkap"],
  },
  {
    id: "paket-100-pilihan",
    title: "100 Desain Rumah Pilihan",
    description: "Fasad, Denah Dll (PDF Siap Cetak)",
    originalPrice: 79000,
    promoPrice: 25000,
    features: ["100 File Desain", "PDF Siap Cetak", "Fasad & Denah"],
  },
  {
    id: "desain-5x8",
    title: "Desain Rumah 5x8 | (L1RA001)",
    description: "Fasad, Denah, RAB Dll",
    originalPrice: 499000,
    promoPrice: 59000,
    features: ["Desain Khusus 5x8m", "Fasad & Denah", "RAB Lengkap", "Gambar Kerja"],
  },
  {
    id: "paket-50",
    title: "50+ Desain Rumah Lengkap",
    description: "Fasad, Denah, RAB Dll",
    originalPrice: 390000,
    promoPrice: 30000,
    features: ["50+ File Desain", "Fasad & Denah", "RAB Lengkap"],
  },
  {
    id: "paket-30",
    title: "30+ Desain Rumah Lengkap",
    description: "Fasad, Denah, RAB Dll",
    originalPrice: 290000,
    promoPrice: 25000,
    features: ["30+ File Desain", "Fasad & Denah", "RAB Lengkap"],
  },
  {
    id: "desain-8x85",
    title: "Desain Rumah 8X8.5 M",
    description: "Fasad, Denah, RAB Dll",
    originalPrice: 499000,
    promoPrice: 59000,
    features: ["Desain Khusus 8x8.5m", "Fasad & Denah", "RAB Lengkap", "Gambar Kerja"],
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Anita Sari",
    location: "Jakarta",
    rating: 5,
    text: "Paket desainnya sangat lengkap! Langsung bisa kasih ke tukang untuk referensi. Hemat banget dibanding konsultasi arsitek.",
    avatar: "A",
  },
  {
    id: 2,
    name: "Maya Putri",
    location: "Bandung",
    rating: 5,
    text: "Harga terjangkau tapi kualitas oke. File PDF-nya rapi dan gampang dipahami. Recommended!",
    avatar: "M",
  },
  {
    id: 3,
    name: "Hendra Wijaya",
    location: "Surabaya",
    rating: 5,
    text: "Praktis! Gak perlu repot konsultasi lama-lama. Tinggal pilih desain yang cocok, langsung jadi referensi pembangunan.",
    avatar: "H",
  },
];

export const faqs = [
  {
    category: "Kumpulan Desain Rumah (Produk Digital)",
    items: [
      {
        question: "Apa itu produk digital kumpulan desain rumah?",
        answer: "File desain rumah siap pakai (denah, fasad, gambar kerja) untuk referensi ke tukang/kontraktor.",
      },
      {
        question: "Apa saja yang saya dapatkan?",
        answer: "Denah 2D, Denah 3D, Tampak depan/samping/belakang, Tata letak ruangan, File PDF/JPG/DWG.",
      },
      {
        question: "Apakah bisa langsung dibangun?",
        answer: "Ya sebagai referensi. Tapi disarankan tetap konsultasi dengan kontraktor setempat untuk menyesuaikan kondisi lahan dan regulasi.",
      },
      {
        question: "Apakah bisa request revisi?",
        answer: "Tidak. Sifatnya siap pakai. Jika butuh revisi, silakan gunakan jasa desain custom.",
      },
      {
        question: "Apakah dikirim dalam bentuk cetak/fisik?",
        answer: "Tidak. Dikirim via email atau link download (file digital).",
      },
    ],
  },
  {
    category: "Jasa Desain Rumah (Custom)",
    items: [
      {
        question: "Apa itu jasa desain rumah?",
        answer: "Perancangan rumah dari nol secara profesional.",
      },
      {
        question: "Apa yang didapatkan?",
        answer: "Denah custom, fasad, gambar 3D, gambar kerja, RAB.",
      },
      {
        question: "Apakah menyesuaikan ukuran tanah?",
        answer: "Ya, 100% disesuaikan ukuran tanah, arah angin, dan keinginan.",
      },
      {
        question: "Alur kerjanya?",
        answer: "Konsultasi → Proses (7-21 hari) → Revisi (maks 2x) → Kirim File.",
      },
    ],
  },
];

export const articles = [
  {
    title: "Cara Menghitung Kubikasi Beton",
    slug: "cara-menghitung-kubikasi-beton",
  },
  {
    title: "Kebutuhan Hebel untuk Rumah",
    slug: "kebutuhan-hebel-rumah",
  },
  {
    title: "Tips Memilih Material Bangunan",
    slug: "tips-memilih-material",
  },
  {
    title: "Panduan Membangun Rumah Hemat",
    slug: "panduan-membangun-hemat",
  },
];
