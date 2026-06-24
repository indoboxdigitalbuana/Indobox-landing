export const CONTACT = {
  email: "indoboxdigitalbuana@gmail.com",
  address: "Jl. Pejaten Raya No. 15, Jakarta Selatan",
} as const;

export const NAV_LINKS = [
  { href: "/produk", label: "Produk" },
  { href: "/harga", label: "Harga" },
  { href: "/syarat-ketentuan", label: "Syarat & Ketentuan" },
  { href: "/pengembalian-dana", label: "Pengembalian Dana" },
  { href: "/hubungi-kami", label: "Hubungi Kami" },
] as const;

export const AUDIENCES = [
  {
    title: "Penonton",
    description:
      "Nikmati pengalaman bioskop 4K dengan surround 7.1, harga tiket terjangkau mulai Rp 18.000 — layaknya CGV, di dekat rumah Anda.",
    cta: { label: "Lihat Harga Tiket", href: "/harga" },
    icon: "🎬",
  },
  {
    title: "Investor",
    description:
      "Miliki unit Cinema Box dengan modal ±Rp 1 Miliar. Operasional ditangani Indobox, bagi hasil transparan, payback 1–2,5 tahun.",
    cta: { label: "Peluang Investasi", href: "https://investor.indobox.id" },
    icon: "📈",
  },
  {
    title: "Production House",
    description:
      "Distribusikan film Anda ke jaringan layar di daerah yang belum terlayani bioskop konvensional melalui Indobox Kreasi Buana.",
    cta: { label: "Hubungi Kami", href: "/hubungi-kami" },
    icon: "🎞️",
  },
] as const;

export const PRODUCT_FEATURES = [
  {
    title: "Proyektor 4K",
    description: "Resolusi 4K dengan layar borderless 200 inci.",
  },
  {
    title: "Surround 7.1",
    description: "Tata suara bioskop penuh dalam unit modular.",
  },
  {
    title: "50 Kursi",
    description: "Kursi modular nyaman, layout efisien ≥500 m².",
  },
  {
    title: "Bangun 1–2 Minggu",
    description: "Konstruksi prefab vs 12–18 bulan bioskop konvensional.",
  },
] as const;

export const COMPARISON = [
  { factor: "CAPEX per layar", indobox: "± Rp 1 Miliar", conventional: "Rp 5–40 Miliar" },
  { factor: "Waktu pembangunan", indobox: "1–2 minggu", conventional: "12–18 bulan" },
  { factor: "Harga tiket", indobox: "Rp 18.000", conventional: "Rp 40.000–200.000" },
  {
    factor: "Target lokasi",
    indobox: "Daerah underserved, kawasan industri, transit hub",
    conventional: "Mal kota besar",
  },
] as const;

export const HOLDING = [
  {
    name: "Indobox Selera Buana",
    role: "F&B",
    description: "Cinematic café & konsesi makanan-minuman.",
  },
  {
    name: "Indobox Bangun Buana",
    role: "Konstruksi",
    description: "Pembangunan & akuisisi aset cinema.",
  },
  {
    name: "Indobox Digital Buana",
    role: "Teknologi",
    description: "Sistem, aplikasi, hardware & IT bioskop.",
  },
  {
    name: "Indobox Kreasi Buana",
    role: "Konten",
    description: "Distribusi & akuisisi film, produksi, iklan.",
  },
] as const;

export const STATS = [
  { value: "74%", label: "Kab/kota tanpa bioskop" },
  { value: "~7.500", label: "Layar yang kurang" },
  { value: "70%", label: "Terpusat di Jawa" },
] as const;

export const PARTNERS = ["Danantara", "Kementerian Ekraf", "Technohome"] as const;

export const FAQ = [
  {
    question: "Bagaimana cara membeli tiket?",
    answer:
      "Platform pembelian tiket Indobox akan segera hadir di website terpisah. Untuk sementara, silakan hubungi kami atau kunjungi lokasi Cinema Box terdekat.",
  },
  {
    question: "Berapa harga tiket bioskop Indobox?",
    answer:
      "Harga tiket mulai Rp 18.000 (weekday) dan Rp 20.000 (weekend), belum termasuk biaya sistem. Detail lengkap tersedia di halaman Harga.",
  },
  {
    question: "Berapa modal minimal untuk investasi Cinema Box?",
    answer:
      "Rp 1 Miliar untuk 1 Cinema Box, sudah termasuk Partnership Fee Rp 100 juta. Investor menyediakan lahan siap pakai minimal 500 m².",
  },
  {
    question: "Bagaimana skema bagi hasil investasi?",
    answer:
      "Sampai modal Rp 1 M kembali, 100% laba bersih unit menjadi milik investor. Setelah balik modal, bagi hasil menjadi 70% investor : 30% pengelola, dibayarkan setiap bulan.",
  },
  {
    question: "Apakah booking fee investor bisa dikembalikan?",
    answer:
      "Ya. Tanda jadi (LOI) sebesar Rp 25 juta bersifat refundable sesuai ketentuan pada halaman Pengembalian Dana.",
  },
] as const;

export const VIEWER_PRICING = [
  { label: "Weekday", price: "Rp 18.000", note: "Per tiket, belum termasuk biaya sistem" },
  { label: "Weekend", price: "Rp 20.000", note: "Per tiket, belum termasuk biaya sistem" },
  { label: "Biaya sistem", price: "Rp 3.000", note: "Per tiket" },
] as const;

export const INVESTOR_PRICING = [
  { label: "1 Cinema Box", price: "Rp 1 Miliar", note: "Termasuk Partnership Fee Rp 100 juta" },
  { label: "Booking fee (LOI)", price: "Rp 25 juta", note: "Refundable sesuai ketentuan" },
  { label: "Bagi hasil", price: "70 : 30", note: "Investor : pengelola setelah balik modal" },
] as const;
