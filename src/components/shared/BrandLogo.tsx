interface BrandLogoProps {
  className?: string
}

export function BrandLogo({ className = 'h-10 w-10' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Adviser Test Prep Logo"
    >
      {/* Crisp circular badge */}
      <circle
        cx="24"
        cy="24"
        r="23"
        fill="#FFFFFF"
        stroke="#E5E5EA"
        strokeWidth="1.5"
      />

      {/* Bold "A" letterform */}
      <path
        d="M12.5 36.5L21.5 11.5H26.5L35.5 36.5H29.8L24 19.2L18.2 36.5H12.5Z"
        fill="#0F2544"
      />

      {/* Upward growth trend arrow cutting across the A */}
      <path
        d="M11 26.5L18.5 31L23.5 25.5L28 29.5L37.5 19"
        stroke="#FFFFFF"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 26.5L18.5 31L23.5 25.5L28 29.5L37.5 19"
        stroke="#EA6A0A"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Arrowhead */}
      <path
        d="M32.5 18.2H38.5V24.2"
        stroke="#EA6A0A"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
