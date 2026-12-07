/** Thin gold divider with a coffee-bean centre. */
export default function Ornament({ className = '' }) {
  return (
    <svg className={`ornament ${className}`} viewBox="0 0 220 20" aria-hidden="true" focusable="false">
      <path d="M0 10 H90 M130 10 H220" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="84" cy="10" r="1.6" fill="currentColor" />
      <circle cx="136" cy="10" r="1.6" fill="currentColor" />
      <ellipse cx="110" cy="10" rx="9" ry="6" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M103 8 C108 12 112 8 117 12" fill="none" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}
