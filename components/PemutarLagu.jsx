"use client";

import { useEffect, useRef, useState } from "react";
import Monster from "./Monster";

export default function PemutarLagu({ lagu, bpm }) {
  const audio = useRef(null);
  const [nomor, setNomor] = useState(0);
  const [main, setMain] = useState(false);
  const [gagal, setGagal] = useState(false);
  const kini = lagu[nomor];

  // Beri tahu CSS supaya semua monster joget sesuai ketukan.
  useEffect(() => {
    const html = document.documentElement;
    html.toggleAttribute("data-joget", main);
    html.style.setProperty("--ketuk", `${60 / bpm}s`);
  }, [main, bpm]);

  const putar = () => {
    setGagal(false);
    audio.current.volume = 0.6;
    audio.current.play().catch((e) => {
      if (e.name === "AbortError") return;
      setMain(false);
      setGagal(true);
    });
  };

  const lanjut = () => {
    const berikut = (nomor + 1) % lagu.length;
    setNomor(berikut);
    audio.current.src = lagu[berikut].file;
    putar();
  };

  return (
    <aside className="pemutar" aria-label="Pemutar lagu">
      <audio
        ref={audio}
        src={lagu[0].file}
        preload="none"
        loop={lagu.length === 1}
        onPlay={() => setMain(true)}
        onPause={() => setMain(false)}
        onEnded={lanjut}
      />
      <button type="button" className="putar" onClick={() => (main ? audio.current.pause() : putar())} aria-label={`${main ? "Jeda" : "Putar"} lagu ${kini.judul}`}>
        <span className="kepala"><Monster className="ungu" mata={2} atas="antena" mulut="gigi" /></span>
        <span className={`judul-lagu ${gagal ? "wajib" : ""}`} role="status">{gagal ? "Lagu gagal, coba lagi" : main ? kini.judul : "Putar lagu"}</span>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          {main ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 3.5v17L21 12z" />}
        </svg>
      </button>
      {lagu.length > 1 && (
        <button type="button" className="lanjut" onClick={lanjut} aria-label="Lagu berikutnya">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M4 4v16l11-8zM16 4h4v16h-4z" /></svg>
        </button>
      )}
    </aside>
  );
}
