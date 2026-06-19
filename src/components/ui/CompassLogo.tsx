interface CompassLogoProps {
  size?: number
  className?: string
}

export function CompassLogo({ size = 36, className = '' }: CompassLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Outer ring */}
      <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
      {/* Inner ring */}
      <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="0.4" opacity="0.3" />
      {/* North point */}
      <path d="M20 2L22 17.5H18L20 2Z" fill="currentColor" />
      {/* South point */}
      <path d="M20 38L18 22.5H22L20 38Z" fill="currentColor" />
      {/* East point */}
      <path d="M38 20L22.5 18V22L38 20Z" fill="currentColor" />
      {/* West point */}
      <path d="M2 20L17.5 22V18L2 20Z" fill="currentColor" />
      {/* NE diagonal */}
      <path d="M29.5 10.5L21.5 18.5L20 17L28 9L29.5 10.5Z" fill="currentColor" opacity="0.55" />
      {/* NW diagonal */}
      <path d="M10.5 10.5L18.5 18.5L20 17L12 9L10.5 10.5Z" fill="currentColor" opacity="0.55" />
      {/* SE diagonal */}
      <path d="M29.5 29.5L21.5 21.5L20 23L28 31L29.5 29.5Z" fill="currentColor" opacity="0.55" />
      {/* SW diagonal */}
      <path d="M10.5 29.5L18.5 21.5L20 23L12 31L10.5 29.5Z" fill="currentColor" opacity="0.55" />
      {/* Centre dot */}
      <circle cx="20" cy="20" r="1.8" fill="currentColor" />
    </svg>
  )
}
