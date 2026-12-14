export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="mist-g" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4F6DFF" />
          <stop offset="1" stopColor="#7C4DFF" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="52" height="52" rx="18" fill="url(#mist-g)" />
      <path d="M20 40V24l12 11 12-11v16" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 24c0-2 1.5-3 3-3h18c1.5 0 3 1 3 3" stroke="white" strokeWidth="3" strokeLinecap="round" opacity=".55" />
    </svg>
  )
}
