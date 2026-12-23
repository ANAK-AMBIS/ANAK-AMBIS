import { readdirSync } from "node:fs";
import { join } from "node:path";

// Kecepatan joget monster (ketukan per menit). Naikkan kalau lagunya cepat.
export const bpm = 90;

// Lagu dibaca otomatis dari folder public/lagu/. Nama file menjadi judul lagu.
export function daftarLagu() {
  let isi = [];
  try {
    isi = readdirSync(join(process.cwd(), "public", "lagu"));
  } catch {
    // Folder belum ada: tombol lagu tidak ditampilkan.
  }
  return isi
    .filter((nama) => /\.(mp3|m4a|ogg|wav)$/i.test(nama))
    .sort((a, b) => a.localeCompare(b, "id", { numeric: true }))
    .map((nama) => ({ judul: nama.replace(/\.[^.]+$/, ""), file: `/lagu/${encodeURIComponent(nama)}` }));
}
