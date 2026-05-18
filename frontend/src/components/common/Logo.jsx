export default function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="80" height="80" rx="20" fill="url(#fg)"/>
      <rect x="17" y="14" width="8" height="44" rx="2.5" fill="white" fillOpacity="0.96"/>
      <rect x="17" y="14" width="30" height="8" rx="2.5" fill="white" fillOpacity="0.96"/>
      <rect x="17" y="32" width="22" height="7" rx="2.5" fill="white" fillOpacity="0.96"/>
      <circle cx="58" cy="58" r="8" fill="white" fillOpacity="0.72"/>
      <defs>
        <linearGradient id="fg" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2d6ef5"/>
          <stop offset="1" stopColor="#7c3aed"/>
        </linearGradient>
      </defs>
    </svg>
  )
}
