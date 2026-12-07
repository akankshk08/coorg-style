const LEAF = 'M0 0 C12 -13 33 -13 46 0 C33 13 12 13 0 0Z';
const leaves = [
  [34, 66, -52, 0.8],
  [34, 67, 38, 0.75],
  [78, 60, -42, 1],
  [84, 60, 28, 0.95],
  [128, 52, -36, 1.05],
  [136, 52, 24, 1],
  [178, 46, -30, 0.9],
  [184, 45, 20, 0.85],
  [214, 41, -8, 0.7],
];
const cherries = [
  [62, 68, 5],
  [70, 71, 4.4],
  [66, 76, 4],
  [114, 61, 5],
  [121, 64, 4.4],
  [162, 53, 4.6],
  [169, 56, 4],
];

/**
 * Line-art coffee branch with ripe cherries. Purely decorative (aria-hidden).
 * tone: "gold" on dark backgrounds, "brown" on cream paper.
 */
export default function CoffeeSprig({ tone = 'gold', className = '', flip = false }) {
  const stroke = tone === 'gold' ? '#C4A16A' : '#68432E';
  const leafFill = tone === 'gold' ? 'rgba(196,161,106,0.08)' : 'rgba(52,71,53,0.10)';
  return (
    <svg className={`sprig ${className}`} viewBox="0 0 240 110" aria-hidden="true" focusable="false">
      <g transform={flip ? 'translate(240 0) scale(-1 1)' : undefined}>
        <path
          d="M8 72 C60 64 120 54 232 38"
          fill="none"
          stroke={stroke}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        {leaves.map(([x, y, r, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
            <path d={LEAF} fill={leafFill} stroke={stroke} strokeWidth="1.1" />
            <path d="M3 0 C16 -1 30 -1 43 0" fill="none" stroke={stroke} strokeWidth="0.7" opacity="0.8" />
          </g>
        ))}
        {cherries.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#8C3A2B" stroke={stroke} strokeWidth="0.8" />
        ))}
      </g>
    </svg>
  );
}
