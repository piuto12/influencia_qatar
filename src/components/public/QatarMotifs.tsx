/** Decorative Qatar-inspired SVG motifs: the serrated flag edge, a Doha-style skyline and an eight-point star pattern.
 *  Purely visual (aria-hidden), no data, safe to render on the server or the client. */

export function ZigzagEdge({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" className={className} width="100%" height="24" preserveAspectRatio="none">
      <defs>
        <pattern id="zig-edge" width="48" height="24" patternUnits="userSpaceOnUse"><path d="M0 24L24 0L48 24Z" fill="currentColor" /></pattern>
      </defs>
      <rect width="100%" height="24" fill="url(#zig-edge)" />
    </svg>
  );
}

export function Skyline({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 600 160" preserveAspectRatio="xMidYMax slice">
      <g fill="currentColor">
        <rect x="0" y="150" width="600" height="10" />
        <rect x="20" y="92" width="40" height="58" />
        <polygon points="70,62 100,50 100,150 70,150" />
        <path d="M150 150C140 100 150 40 160 18C170 40 180 100 170 150Z" />
        <rect x="204" y="38" width="46" height="112" rx="23" />
        <rect x="268" y="82" width="36" height="68" />
        <polygon points="326,150 326,64 348,16 370,64 370,150" />
        <rect x="386" y="102" width="50" height="48" />
        <rect x="446" y="70" width="28" height="80" />
        <rect x="486" y="96" width="40" height="54" />
        <polygon points="536,150 536,86 560,58 584,86 584,150" />
      </g>
    </svg>
  );
}

export function StarPattern({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" className={className}>
      <defs>
        <pattern id="star-pattern" width="64" height="64" patternUnits="userSpaceOnUse">
          <path d="M12 12h40v40H12ZM32 4l28 28-28 28L4 32Z" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#star-pattern)" />
    </svg>
  );
}
