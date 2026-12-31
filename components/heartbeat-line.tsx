// ECG line that draws itself once when the page opens
export function HeartbeatLine({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 120"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 70 H250 L270 55 L290 70 H330 L345 85 L370 10 L395 112 L415 70 H455 L480 50 L505 70 H760 L780 55 L800 70 H840 L855 85 L880 10 L905 112 L925 70 H965 L990 50 L1015 70 H1200"
        pathLength={1}
        stroke="currentColor"
        strokeWidth={3}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="motion-safe:animate-heartbeat"
      />
    </svg>
  );
}
