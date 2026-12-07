import { monogram } from '../../lib/wedding.js';

/** Brown wax seal stamped with the couple's initials (from the config). */
export default function WaxSeal({ className = '' }) {
  const blob =
    'M50 3 C60 4 63 9 72 9 C81 11 82 18 89 24 C96 31 93 38 97 47 C99 57 93 61 93 70 C91 80 83 81 77 88 C70 95 62 92 53 97 C43 99 39 93 30 92 C20 90 19 82 12 76 C5 69 8 62 4 53 C1 43 7 39 8 30 C10 20 18 19 24 12 C31 5 39 8 50 3Z';
  return (
    <svg className={`seal ${className}`} viewBox="0 0 100 100" role="img" aria-label="Wax seal">
      <defs>
        <radialGradient id="sealGrad" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#8a5a3c" />
          <stop offset="0.55" stopColor="#68432E" />
          <stop offset="1" stopColor="#3B241B" />
        </radialGradient>
      </defs>
      <path d={blob} fill="url(#sealGrad)" />
      <circle cx="50" cy="50" r="31" fill="none" stroke="#3B241B" strokeOpacity="0.55" strokeWidth="2.4" />
      <circle cx="50" cy="50" r="31" fill="none" stroke="#C4A16A" strokeOpacity="0.45" strokeWidth="0.8" />
      <text
        x="50"
        y="58"
        textAnchor="middle"
        fontFamily="'Playfair Display', serif"
        fontStyle="italic"
        fontSize="22"
        fill="#E2C792"
        fillOpacity="0.9"
      >
        {monogram.split('').join('·')}
      </text>
    </svg>
  );
}
