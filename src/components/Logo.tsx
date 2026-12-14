import { useState } from 'react'

export function MistLogo({ size = 34 }: { size?: number }) {
  const [broken, setBroken] = useState(false)
  // Place the provided official MIST logo at /logos/mist-logo.png (or .svg) to use it automatically.
  if (!broken) {
    return <img src={`${import.meta.env.BASE_URL}logos/mist-logo.png`} width={size} height={size} alt="MIST" className="object-contain" onError={() => setBroken(true)} />
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-label="MIST">
      <defs>
        <linearGradient id="mist-g" x1="8" y1="10" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0866FF" />
          <stop offset=".55" stopColor="#20D4F2" />
          <stop offset="1" stopColor="#812BFF" />
        </linearGradient>
      </defs>
      <path d="M14 50V18c0-2.8 2.2-5 5-5h2.2c1.7 0 3.3.9 4.2 2.3L32 27l6.6-11.7A4.8 4.8 0 0 1 42.8 13H45c2.8 0 5 2.2 5 5v32" stroke="url(#mist-g)" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 50h10l8-12 8 12h10" stroke="url(#mist-g)" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function MistOfficeLogo({ size = 34 }: { size?: number }) {
  const [broken, setBroken] = useState(false)
  // Place the provided official MIST Office logo at /logos/mist-office-logo.png (or .svg).
  if (!broken) {
    return <img src={`${import.meta.env.BASE_URL}logos/mist-office-logo.png`} width={size} height={size} alt="MIST Office" className="object-contain" onError={() => setBroken(true)} />
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-label="MIST Office">
      <defs>
        <linearGradient id="o1" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#0866FF"/><stop offset="1" stopColor="#20D4F2"/></linearGradient>
        <linearGradient id="o2" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#20D4F2"/><stop offset="1" stopColor="#812BFF"/></linearGradient>
      </defs>
      <rect x="10" y="10" width="18" height="18" rx="6" fill="url(#o1)" />
      <rect x="36" y="10" width="18" height="18" rx="6" fill="url(#o2)" opacity=".9" />
      <rect x="10" y="36" width="18" height="18" rx="6" fill="url(#o2)" opacity=".9" />
      <rect x="36" y="36" width="18" height="18" rx="6" fill="url(#o1)" />
    </svg>
  )
}
