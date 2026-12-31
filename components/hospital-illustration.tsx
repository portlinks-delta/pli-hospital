// Simple hospital drawing used in the home page hero
export function HospitalIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 380" className={className} aria-hidden="true">
      {/* Background circle */}
      <circle cx="260" cy="190" r="180" className="fill-emerald-900" />

      {/* Side wings */}
      <rect x="50" y="170" width="130" height="160" rx="8" className="fill-emerald-200" />
      <rect x="340" y="170" width="130" height="160" rx="8" className="fill-emerald-200" />
      {[72, 107, 142, 362, 397, 432].map((x) =>
        [192, 236, 280].map((y) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="18"
            height="26"
            rx="3"
            className={(x + y) % 4 === 0 ? "fill-amber-200" : "fill-emerald-700"}
          />
        ))
      )}

      {/* Main building */}
      <rect x="165" y="80" width="190" height="250" rx="10" className="fill-white" />
      <rect x="165" y="80" width="190" height="14" rx="7" className="fill-emerald-500" />
      <circle cx="260" cy="146" r="34" className="fill-emerald-600" />
      <path d="M252 126h16v12h12v16h-12v12h-16v-12h-12v-16h12z" className="fill-white" />
      {[185, 221, 275, 311].map((x) => (
        <rect key={x} x={x} y="200" width="24" height="30" rx="3" className="fill-emerald-100" />
      ))}

      {/* Entrance */}
      <rect x="212" y="252" width="96" height="12" rx="4" className="fill-emerald-500" />
      <rect x="224" y="264" width="34" height="66" className="fill-emerald-800" />
      <rect x="262" y="264" width="34" height="66" className="fill-emerald-800" />

      {/* Trees */}
      <rect x="27" y="290" width="6" height="40" className="fill-emerald-700" />
      <circle cx="30" cy="278" r="24" className="fill-emerald-500" />
      <rect x="487" y="290" width="6" height="40" className="fill-emerald-700" />
      <circle cx="490" cy="278" r="24" className="fill-emerald-500" />

      {/* Ground */}
      <rect x="0" y="330" width="520" height="8" rx="4" className="fill-emerald-400" />

      {/* Ambulance */}
      <path d="M334 292h74v46h-74z" className="fill-white" />
      <path d="M408 304h20l16 18v16h-36z" className="fill-emerald-100" />
      <path d="M414 309h11l10 12h-21z" className="fill-emerald-800" />
      <rect x="334" y="322" width="110" height="5" className="fill-red-500" />
      <path d="M367 298h8v6h6v8h-6v6h-8v-6h-6v-8h6z" className="fill-red-500" />
      <rect x="392" y="286" width="12" height="6" rx="2" className="fill-red-500" />
      {[356, 422].map((x) => (
        <g key={x}>
          <circle cx={x} cy="340" r="11" className="fill-emerald-950" />
          <circle cx={x} cy="340" r="5" className="fill-emerald-200" />
        </g>
      ))}
    </svg>
  );
}
