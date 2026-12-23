import { Lilita_One, Onest } from "next/font/google";
import "./globals.css";

const judul = Lilita_One({ weight: "400", subsets: ["latin"], variable: "--font-judul" });
const teks = Onest({ subsets: ["latin"], variable: "--font-teks" });

export const metadata = {
  title: "Anak Ambis: project dan orang-orangnya",
  description: "Sekelompok teman dari Lampung yang membangun project bersama. Lihat siapa kami dan apa saja yang sudah kami buat.",
};

export const viewport = { themeColor: "#35707f" };

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${judul.variable} ${teks.variable}`}>
      <body>{children}</body>
    </html>
  );
}
