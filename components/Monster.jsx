const mataPos = {
  1: [[60, 62, 21]],
  2: [[42, 58, 16], [77, 64, 18]],
  3: [[33, 66, 12], [60, 52, 14], [87, 66, 12]],
};

// Monster digambar dengan SVG. Warna badan mengikuti `color` dari CSS.
export default function Monster({ mata = 2, atas = "tanduk", mulut = "gigi", className = "" }) {
  return (
    <svg className={`monster ${className}`} viewBox="0 0 120 130" aria-hidden="true">
      <g stroke="#111" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
        {atas === "tanduk" && (
          <path fill="currentColor" d="M22 44 14 12Q34 16 42 32ZM98 44 106 12Q86 16 78 32Z" />
        )}
        {atas === "antena" && (
          <>
            <path fill="none" d="M44 32 36 14M76 32 84 14" />
            <circle cx="35" cy="11" r="7" fill="currentColor" />
            <circle cx="85" cy="11" r="7" fill="currentColor" />
          </>
        )}
        {atas === "ikal" && (
          <path fill="none" d="M60 30C58 16 72 6 78 14 82 22 70 24 70 17" />
        )}
        <path fill="currentColor" d="M10 320V76a50 48 0 0 1 100 0v244Z" />
        {mulut === "gigi" ? (
          <>
            <path fill="#111" d="M34 92q26 7 52 0-4 24-26 24T34 92Z" />
            <path fill="#fff" strokeWidth="3" d="m43 95 5 9 6-8ZM66 96l6 8 5-9Z" />
          </>
        ) : (
          <path fill="none" d="M38 96q22 17 44 0" />
        )}
        {mataPos[mata].map(([x, y, r]) => (
          <g key={x} data-mata={r}>
            <circle cx={x} cy={y} r={r} fill="#fff" />
            <circle data-pupil cx={x} cy={y} r={r * 0.36} fill="#111" stroke="none" />
          </g>
        ))}
      </g>
    </svg>
  );
}
