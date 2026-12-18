const thumbnails = import.meta.glob("../assets/card-thumbnail-*.jpg", {
  eager: true,
  import: "default",
});

const instructors = import.meta.glob("../assets/card-instructor-*.png", {
  eager: true,
  import: "default",
});

export const getThumbnail = (num) =>
  thumbnails[`../assets/card-thumbnail-${num}.jpg`] ||
  thumbnails["../assets/card-thumbnail-1.jpg"];

export const getInstructor = (num) =>
  instructors[`../assets/card-instructor-${num}.png`] ||
  instructors["../assets/card-instructor-1.png"];

export const DEFAULT_THUMBNAIL = getThumbnail(1);
export const DEFAULT_INSTRUCTOR_AVATAR = getInstructor(1);

export const INITIAL_COURSES = [
  {
    id: 1,
    title: "Big 4 Auditor Financial Analyst",
    description:
      "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
    category: "Bisnis",
    instructorName: "Jenna Ortega",
    instructorRole: "Senior Accountant",
    instructorCompany: "Gojek",
    rating: 3.5,
    reviewCount: 86,
    price: 300000,
    thumbnail: getThumbnail(1),
    instructorAvatar: getInstructor(1),
  },
  {
    id: 2,
    title: "Digital Marketing & Performance Ads",
    description:
      "Pelajari strategi kampanye Meta Ads dan Google Ads yang terukur untuk meningkatkan konversi bisnis.",
    category: "Pemasaran",
    instructorName: "Nadia Larasati",
    instructorRole: "Performance Lead",
    instructorCompany: "Tokopedia",
    rating: 4.5,
    reviewCount: 124,
    price: 250000,
    thumbnail: getThumbnail(2),
    instructorAvatar: getInstructor(2),
  },
  {
    id: 3,
    title: "UI/UX Design System dengan Figma",
    description:
      "Bangun komponen UI yang konsisten, scalable, dan siap serah terima ke tim developer menggunakan Figma.",
    category: "Desain",
    instructorName: "Raka Pratama",
    instructorRole: "Lead Product Designer",
    instructorCompany: "Traveloka",
    rating: 5.0,
    reviewCount: 98,
    price: 350000,
    thumbnail: getThumbnail(3),
    instructorAvatar: getInstructor(3),
  },
  {
    id: 4,
    title: "Public Speaking & Presentasi Efektif",
    description:
      "Tingkatkan kepercayaan diri saat presentasi di depan klien maupun tim dengan teknik storytelling.",
    category: "Pengembangan Diri",
    instructorName: "Clara Wijaya",
    instructorRole: "Communication Coach",
    instructorCompany: "Ruangguru",
    rating: 4.0,
    reviewCount: 72,
    price: 180000,
    thumbnail: getThumbnail(4),
    instructorAvatar: getInstructor(4),
  },
  {
    id: 5,
    title: "Content Marketing & Copywriting Konversi",
    description:
      "Susun narasi brand dan landing page yang persuasif untuk menarik audiens organik secara konsisten.",
    category: "Pemasaran",
    instructorName: "Dimas Saputra",
    instructorRole: "Head of Content",
    instructorCompany: "Blibli",
    rating: 4.5,
    reviewCount: 64,
    price: 220000,
    thumbnail: getThumbnail(5),
    instructorAvatar: getInstructor(5),
  },
  {
    id: 6,
    title: "Motion Graphics Dasar untuk Media Sosial",
    description:
      "Ciptakan animasi visual yang menarik untuk kebutuhan konten promosi digital dan branding.",
    category: "Desain",
    instructorName: "Salsa Putri",
    instructorRole: "Visual Designer",
    instructorCompany: "Shopee",
    rating: 4.0,
    reviewCount: 51,
    price: 275000,
    thumbnail: getThumbnail(6),
    instructorAvatar: getInstructor(6),
  },
  {
    id: 7,
    title: "Manajemen Waktu & Produktivitas Karier",
    description:
      "Kelola prioritas kerja harian dengan metode terstruktur agar target proyek selesai tepat waktu.",
    category: "Pengembangan Diri",
    instructorName: "Bima Nugraha",
    instructorRole: "People Partner",
    instructorCompany: "Grab",
    rating: 4.5,
    reviewCount: 90,
    price: 150000,
    thumbnail: getThumbnail(7),
    instructorAvatar: getInstructor(7),
  },
  {
    id: 8,
    title: "Strategi Keuangan UMKM & Cashflow",
    description:
      "Pahami pencatatan arus kas, perhitungan margin, dan perencanaan anggaran bisnis berkelanjutan.",
    category: "Bisnis",
    instructorName: "Hana Kartika",
    instructorRole: "Finance Manager",
    instructorCompany: "Bukalapak",
    rating: 4.0,
    reviewCount: 67,
    price: 320000,
    thumbnail: getThumbnail(8),
    instructorAvatar: getInstructor(8),
  },
  {
    id: 9,
    title: "Branding Visual & Identitas Produk",
    description:
      "Rancang palet warna, tipografi, dan panduan visual agar produk mudah dikenali pasar.",
    category: "Desain",
    instructorName: "Kevin Santoso",
    instructorRole: "Brand Designer",
    instructorCompany: "Bibit",
    rating: 4.5,
    reviewCount: 83,
    price: 290000,
    thumbnail: getThumbnail(9),
    instructorAvatar: getInstructor(9),
  },
];

export const COURSE_CATEGORIES = [
  "Semua Kelas",
  "Pemasaran",
  "Desain",
  "Pengembangan Diri",
  "Bisnis",
];