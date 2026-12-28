/** Strokes stacked from wide and dark to thin and light, so each ring looks like a tube. */
const tube = [
  { width: 17, color: "color-mix(in srgb, var(--color-accent) 22%, #000)", shift: 0 },
  { width: 13, color: "color-mix(in srgb, var(--color-accent) 48%, #000)", shift: -0.8 },
  { width: 7, color: "var(--color-accent)", shift: -2 },
  { width: 1.8, color: "color-mix(in srgb, var(--color-accent) 35%, #fff)", shift: -4 },
];

/** The React atom, drawn as three glossy rings around a ball. Decoration only. */
const Atom = ({ className }: { className?: string }) => (
  <svg aria-hidden viewBox="-110 -110 220 220" className={className}>
    <defs>
      <radialGradient id="atom-ball" cx="0.35" cy="0.3" r="0.75">
        <stop offset="0" stopColor="color-mix(in srgb, var(--color-accent) 40%, #fff)" />
        <stop offset="0.4" stopColor="var(--color-accent)" />
        <stop offset="1" stopColor="color-mix(in srgb, var(--color-accent) 20%, #000)" />
      </radialGradient>
    </defs>
    <g className="atom">
      {[0, 60, 120].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`} fill="none">
          {tube.map(({ width, color, shift }) => (
            <ellipse
              key={width}
              rx={94 + shift / 2}
              ry={36 + shift / 2}
              stroke={color}
              strokeWidth={width}
            />
          ))}
        </g>
      ))}
      <circle r="19" fill="url(#atom-ball)" />
    </g>
  </svg>
);

export default Atom;
