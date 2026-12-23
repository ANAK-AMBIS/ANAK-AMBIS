"use client";

import { useState } from "react";

const BATAS_HP = 2;

// Di HP hanya 2 project pertama yang tampil (diatur di CSS), sisanya dibuka lewat tombol.
export default function KaryaAnggota({ nama, karya }) {
  const [buka, setBuka] = useState(false);
  const sisa = karya.length - BATAS_HP;

  return (
    <div className={`karya ${buka ? "terbuka" : ""}`}>
      <ul aria-label={`Project yang dikerjakan ${nama}`}>
        {karya.map((p) => (
          <li key={p.id}><a href={`#${p.id}`}>{p.nama}</a></li>
        ))}
      </ul>
      {sisa > 0 && (
        <button type="button" aria-expanded={buka} aria-label={`${buka ? "Sembunyikan" : "Tampilkan"} ${sisa} project lain ${nama}`} onClick={() => setBuka(!buka)}>
          {buka ? "Sembunyikan" : `+${sisa} lainnya`}
        </button>
      )}
    </div>
  );
}
