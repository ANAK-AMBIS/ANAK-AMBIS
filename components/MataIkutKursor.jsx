"use client";

import { useEffect } from "react";

// Satu listener untuk semua monster: geser pupil ke arah kursor.
export default function MataIkutKursor() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const gerak = (e) => {
      if (e.pointerType === "touch") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const posisi = [...document.querySelectorAll("[data-mata]")].map((el) => [
          el,
          el.getBoundingClientRect(),
          // Monster yang muncul dari samping diputar lewat CSS, jadi arah pupilnya harus diputar balik.
          (parseFloat(getComputedStyle(el.closest("svg")).rotate) || 0) * (Math.PI / 180),
        ]);
        for (const [el, kotak, miring] of posisi) {
          const dx = e.clientX - (kotak.left + kotak.width / 2);
          const dy = e.clientY - (kotak.top + kotak.height / 2);
          const jarak = Math.hypot(dx, dy) || 1;
          const arah = Math.atan2(dy, dx) - miring;
          const geser = Math.min(1, jarak / 80) * Number(el.dataset.mata) * 0.42;
          el.querySelector("[data-pupil]").style.transform =
            `translate(${Math.cos(arah) * geser}px, ${Math.sin(arah) * geser}px)`;
        }
      });
    };
    window.addEventListener("pointermove", gerak, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", gerak);
    };
  }, []);
  return null;
}
