import React from 'react';

interface StarburstMarkProps {
  className?: string;
  fill?: string;
  coreColor?: string;
  monogram?: boolean;
}

export const StarburstMark: React.FC<StarburstMarkProps> = ({
  className = 'w-10 h-10',
  fill = '#F4F3EF',
  coreColor = '#050505',
  monogram = false,
}) => {
  const points = 14;
  const outer = 48;
  const inner = 34;
  const cx = 50;
  const cy = 50;

  let d = '';
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    d += `${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)} `;
  }
  d += 'Z';

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path d={d} fill={fill} />
      {monogram ? (
        <text
          x="50"
          y="58"
          textAnchor="middle"
          fill={coreColor}
          fontFamily="Anton, Impact, sans-serif"
          fontSize="26"
          letterSpacing="-1"
        >
          HD
        </text>
      ) : (
        <g stroke={coreColor} strokeWidth="5" strokeLinecap="square">
          <line x1="36" y1="50" x2="64" y2="50" />
          <line x1="50" y1="36" x2="50" y2="64" />
          <circle cx="50" cy="50" r="8" fill={fill} stroke={coreColor} strokeWidth="4" />
        </g>
      )}
    </svg>
  );
};
