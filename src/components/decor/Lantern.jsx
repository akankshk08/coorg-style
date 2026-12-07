/** Small line-art lantern with a glowing flame. */
export default function Lantern({ className = '' }) {
  return (
    <svg className={`lantern ${className}`} viewBox="0 0 40 70" aria-hidden="true" focusable="false">
      <path d="M20 2 V8 M13 8 H27 L30 14 H10 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <rect
        x="10"
        y="14"
        width="20"
        height="38"
        rx="2"
        fill="rgba(196,161,106,0.08)"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M10 52 H30 L27 58 H13 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <ellipse className="lantern__glow" cx="20" cy="36" rx="9" ry="12" fill="#F3C77A" opacity="0.28" />
      <path className="lantern__flame" d="M20 28 C24 34 23 39 20 41 C17 39 16 34 20 28Z" fill="#F3C77A" />
    </svg>
  );
}
