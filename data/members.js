// Foto diambil otomatis dari profil GitHub.
// monster: tampil di halaman pertama, satu per anggota. Warna: ungu, hijau, koral, biru.
// peran dan situs boleh dihapus kalau belum ada.
export const members = [
  { github: "hanungdata-prog", nama: "Hanung Akbar Pramusintho", panggilan: "Hanung", peran: "Software Engineer", monster: { className: "ungu", mata: 2, atas: "tanduk", mulut: "gigi" } },
  { github: "arfaraditya28", nama: "Arfa Raditya", panggilan: "Arfa", peran: "Senior Developer", situs: "https://arfaraditya.my.id", monster: { className: "hijau", mata: 1, atas: "antena", mulut: "senyum" } },
  { github: "Jeremi16", nama: "Jeremi Pison Efrat Sianturi", panggilan: "Jeremi", peran: "Techtusiast", situs: "https://www.jeremi.my.id", monster: { className: "koral", mata: 2, atas: "ikal", mulut: "senyum" } },
  { github: "irfanramadhan123", nama: "Muhammad Irfan Ramadhan", panggilan: "Irfan", peran: "Full-Stack Developer", monster: { className: "biru", mata: 3, atas: "antena", mulut: "gigi" } },
  { github: "erzaaf", nama: "Erza Farandi", panggilan: "Erza", monster: { className: "ungu", mata: 1, atas: "ikal", mulut: "gigi" } },
  { github: "manczhdy", nama: "Dimas Alhamdy", panggilan: "Dimas", monster: { className: "hijau", mata: 2, atas: "tanduk", mulut: "senyum" } },
  { github: "fvndee", nama: "Rajendra Rifandy", panggilan: "Rajendra", monster: { className: "koral", mata: 3, atas: "antena", mulut: "gigi" } },
];

export const foto = (github, ukuran = 240) => `https://github.com/${github}.png?size=${ukuran}`;
