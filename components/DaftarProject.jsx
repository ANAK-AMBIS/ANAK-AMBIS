"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import Monster from "./Monster";
import { kategori, projects } from "@/data/projects";
import { foto, members } from "@/data/members";

const panggilan = Object.fromEntries(members.map((m) => [m.github, m.panggilan]));

export default function DaftarProject() {
  const [pilihan, setPilihan] = useState("semua");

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
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPilihan(id);
      return;
    }
    document.startViewTransition(() => flushSync(() => setPilihan(id)));
  };

  const tampil = projects.filter((p) => pilihan === "semua" || p.kategori === pilihan);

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

      <ul className="projects">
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
    </>
  );
}
