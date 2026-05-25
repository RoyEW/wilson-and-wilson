type Props = { className?: string };

export default function Logo({ className = "h-9 w-9" }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Wilson & Wilson"
    >
      <defs>
        <linearGradient id="ww-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#59b6ff" />
          <stop offset="55%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#f472b6" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#ww-grad)" />
      <path
        d="M10 16 L16 34 L20 24 L24 34 L28 24 L32 34 L38 16"
        stroke="white"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="10" cy="16" r="1.8" fill="white" />
      <circle cx="38" cy="16" r="1.8" fill="white" />
    </svg>
  );
}
