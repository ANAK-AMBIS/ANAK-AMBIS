// Tambah project baru: salin satu objek, lalu ubah isinya.
// kategori: "masyarakat" | "ai" | "kuliah" | "kami"
// tim: username GitHub yang ada di data/members.js
// gambar: simpan di public/projects/, ukuran 960x600
// situs / repo: hapus barisnya kalau belum ada atau repo masih privat
const org = "https://github.com/ANAK-AMBIS";

export const kategori = [
  { id: "masyarakat", label: "Masyarakat" },
  { id: "ai", label: "AI dan tools" },
  { id: "kuliah", label: "Kuliah" },
  { id: "kami", label: "Tentang kami" },
];

export const projects = [
  {
    id: "balamwifi",
    gambar: { src: "/projects/balamwifi.webp", alt: "Halaman depan BalamWiFi" },
    nama: "BalamWiFi",
    kategori: "masyarakat",
    deskripsi:
      "Cari tempat dengan WiFi publik di Bandar Lampung, lengkap dengan laporan kecepatan, colokan, dan ulasan.",
    teknologi: ["Next.js", "Express", "Kotlin"],
    situs: "https://balamwifi.my.id",
    repo: `${org}/LampungWifi`,
    tim: ["Jeremi16", "irfanramadhan123", "hanungdata-prog", "arfaraditya28"],
    monster: { mata: 2, atas: "antena", mulut: "gigi" },
  },
  {
    id: "umkm-way-huwi",
    gambar: { src: "/projects/umkm-way-huwi.webp", alt: "Halaman depan direktori UMKM Way Huwi" },
    nama: "Panel UMKM Way Huwi",
    kategori: "masyarakat",
    deskripsi:
      "Direktori UMKM Dusun 6, Desa Way Huwi, sekaligus panel untuk mengelola data usaha dan iuran bulanan.",
    teknologi: ["Next.js", "PostgreSQL"],
    situs: "https://kapita-selekta-mu.vercel.app",
    repo: `${org}/Kapita-Selekta`,
    tim: ["erzaaf", "arfaraditya28", "Jeremi16", "irfanramadhan123", "manczhdy", "hanungdata-prog"],
    monster: { mata: 1, atas: "ikal", mulut: "senyum" },
  },
  {
    id: "ambisrouter",
    gambar: { src: "/projects/ambisrouter.webp", alt: "Dashboard AmbisRouter" },
    nama: "AmbisRouter",
    kategori: "ai",
    deskripsi:
      "Satu alamat API untuk banyak provider AI. Dijalankan sendiri sebagai satu binary Rust, lengkap dengan dashboard.",
    teknologi: ["Rust", "Svelte"],
    repo: `${org}/AmbisRouter`,
    tim: ["Jeremi16", "irfanramadhan123"],
    monster: { mata: 3, atas: "tanduk", mulut: "gigi" },
  },
  {
    id: "ambisrouter-web",
    gambar: { src: "/projects/ambisrouter-web.webp", alt: "Halaman depan AmbisRouter Web" },
    nama: "AmbisRouter Web",
    kategori: "ai",
    deskripsi:
      "AmbisRouter versi hosted. Banyak tenant dalam satu layanan, masing-masing dengan API key dan kuota sendiri.",
    teknologi: ["Rust", "Next.js", "PostgreSQL"],
    tim: [],
    monster: { mata: 2, atas: "tanduk", mulut: "senyum" },
  },
  {
    id: "ambistex",
    gambar: { src: "/projects/ambistex.webp", alt: "Halaman masuk AmbisTex" },
    nama: "AmbisTex",
    kategori: "ai",
    deskripsi:
      "Editor LaTeX di browser untuk ditulis bersama secara realtime, lalu dikompilasi langsung ke PDF.",
    teknologi: ["React", "Fastify", "Rust"],
    tim: [],
    monster: { mata: 1, atas: "antena", mulut: "gigi" },
  },
  {
    id: "ai-tulis",
    gambar: { src: "/projects/ai-tulis.webp", alt: "Contoh resume tulisan tangan buatan AI Tulis" },
    nama: "AI Tulis",
    kategori: "kuliah",
    deskripsi:
      "Ubah materi kuliah menjadi resume buatan AI, digambar dengan font tulisan tanganmu di atas kertas pilihan.",
    teknologi: ["Python"],
    repo: `${org}/AI-TULIS`,
    tim: ["hanungdata-prog", "fvndee"],
    monster: { mata: 2, atas: "ikal", mulut: "gigi" },
  },
  {
    id: "mcp-cisco",
    gambar: { src: "/projects/mcp-cisco.webp", alt: "Ekstensi MCP Builder terpasang di Packet Tracer" },
    nama: "MCP AI Cisco Trace",
    kategori: "kuliah",
    deskripsi:
      "Konfigurasi agar AI bisa membaca, membangun, dan menguji topologi di Cisco Packet Tracer.",
    teknologi: ["MCP"],
    repo: `${org}/mcp-ai-cisco-trace`,
    tim: ["hanungdata-prog"],
    monster: { mata: 1, atas: "tanduk", mulut: "senyum" },
  },
  {
    id: "template-jarkom",
    gambar: { src: "/projects/template-jarkom.webp", alt: "Sampul dan isi template laporan" },
    nama: "Template Laporan Jarkom",
    kategori: "kuliah",
    deskripsi:
      "Template LaTeX untuk laporan Praktikum Jaringan Komputer ITERA, disamakan dengan template Word resmi.",
    teknologi: ["LaTeX"],
    repo: `${org}/LaTex-Praktikum-Jaringan-Komputer`,
    tim: ["Jeremi16", "hanungdata-prog"],
    monster: { mata: 3, atas: "antena", mulut: "senyum" },
  },
  {
    id: "we-are-haji",
    gambar: { src: "/projects/we-are-haji.webp", alt: "Halaman perkenalan tim HAJI" },
    nama: "We Are HAJI",
    kategori: "kami",
    deskripsi: "Halaman perkenalan tim KKN HAJI: Hanung, Arfa, Jeremi, dan Irfan.",
    teknologi: ["Next.js", "TypeScript"],
    situs: "https://we-are-haji.vercel.app",
    repo: `${org}/WE-ARE-HAJI`,
    tim: ["irfanramadhan123", "Jeremi16", "hanungdata-prog", "arfaraditya28"],
    monster: { mata: 2, atas: "tanduk", mulut: "gigi" },
  },
];
