import { useId } from "react";

/** Diagonal beams of light behind a section. The parent needs `relative isolate`. */
const Beams = () => {
  const id = useId();
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 -z-10 size-full text-glow"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0" />
          <stop offset="1" stopColor="currentColor" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        <path d="M0 80 1300 900H620L0 460Z" opacity="0.4" />
        <path d="M330 0h560l550 330v390Z" opacity="0.34" />
        <path d="M1440 420v480H720Z" opacity="0.3" />
      </g>
    </svg>
  );
};

export default Beams;
