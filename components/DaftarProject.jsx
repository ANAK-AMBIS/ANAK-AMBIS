"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Monster from "./Monster";
import { kategori, projects } from "@/data/projects";
import { foto, members } from "@/data/members";

const panggilan = Object.fromEntries(members.map((m) => [m.github, m.panggilan]));

export default function DaftarProject() {
  const [pilihan, setPilihan] = useState("semua");
  const [posisi, setPosisi] = useState(0);
  const deret = useRef(null);

  // Link project dari kartu anggota tetap jalan walau project-nya sedang tersaring.
  useEffect(() => {
    const buka = (e) => {
      const link = e.target.closest?.('a[href^="#"]');
      if (link && projects.some((p) => `#${p.id}` === link.hash)) flushSync(() => setPilihan("semua"));
    };
    document.addEventListener("click", buka, true);
    return () => document.removeEventListener("click", buka, true);
  }, []);

  // Kartu bergeser halus ke posisi barunya. Browser lama langsung berganti tanpa animasi.
  const saring = (id) => {
    if (id === pilihan) return;
    deret.current.scrollTo({ left: 0, behavior: "instant" });
    setPosisi(0);
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPilihan(id);
      return;
    }
    document.startViewTransition(() => flushSync(() => setPilihan(id)));
  };

  const tampil = projects.filter((p) => pilihan === "semua" || p.kategori === pilihan);

  // Khusus HP: daftar project menjadi kartu yang digeser ke samping.
  const jarakKartu = () => {
    const [a, b] = deret.current.children;
    return b ? b.offsetLeft - a.offsetLeft : 0;
  };
  const catatPosisi = () => {
    const el = deret.current;
    const jarak = jarakKartu();
    if (!jarak) return;
    const mentok = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    setPosisi(mentok ? tampil.length - 1 : Math.round(el.scrollLeft / jarak));
  };
  const geser = (arah) => {
    const halus = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    deret.current.scrollTo({ left: (posisi + arah) * jarakKartu(), behavior: halus ? "smooth" : "instant" });
  };

  return (
    <>
      <div className="filter" role="group" aria-label="Saring project">
        {[{ id: "semua", label: "Semua" }, ...kategori].map((k) => (
          <button key={k.id} type="button" aria-pressed={pilihan === k.id} onClick={(e) => {
            const tombol = e.currentTarget;
            // Di HP barisnya bisa digeser: bawa tombol yang dipilih ke tengah.
            tombol.parentElement.scrollTo({ left: tombol.offsetLeft - (tombol.parentElement.clientWidth - tombol.offsetWidth) / 2, behavior: "smooth" });
            saring(k.id);
          }}>
            {k.label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{tampil.length} project ditampilkan</p>

      <ul className="projects" ref={deret} onScroll={catatPosisi}>
        {tampil.map((p) => (
          <li key={p.id} id={p.id} className={`project k-${p.kategori}`} style={{ viewTransitionName: `project-${p.id}` }}>
            <div className="panggung">
              {p.gambar && <img src={p.gambar.src} alt={p.gambar.alt} width="960" height="600" loading="lazy" />}
              <Monster {...p.monster} />
            </div>
            <div className="isi">
              <h3>{p.nama}</h3>
              <p>{p.deskripsi}</p>
              <p className="teknologi">{p.teknologi.join(", ")}</p>
              {p.tim.length > 0 && (
                <ul className="wajah" aria-label="Kontributor">
                  {p.tim.map((g) => (
                    <li key={g}>
                      <img src={foto(g, 80)} alt={panggilan[g]} title={panggilan[g]} width="32" height="32" loading="lazy" />
                    </li>
                  ))}
                </ul>
              )}
              <div className="tautan">
                {p.situs && <a href={p.situs} aria-label={`Buka situs ${p.nama}`}>Buka situs</a>}
                {p.repo && <a href={p.repo} aria-label={`Lihat kode ${p.nama}`}>Lihat kode</a>}
                {!p.situs && !p.repo && <span>Repo masih privat</span>}
              </div>
            </div>
          </li>
        ))}
      </ul>

      {tampil.length > 1 && (
        <div className="geser">
          <button type="button" onClick={() => geser(-1)} disabled={posisi === 0} aria-label="Project sebelumnya">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <p>{posisi + 1} dari {tampil.length}</p>
          <button type="button" onClick={() => geser(1)} disabled={posisi >= tampil.length - 1} aria-label="Project berikutnya">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      )}
    </>
  );
}
