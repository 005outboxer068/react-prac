export default function Logo({ size = 32, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e40af" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>

      <rect
        width="48"
        height="48"
        rx="12"
        fill="url(#logoGradient)"
      />

      <path
        d="M14 18h20v3H14v-3zm0 6h20v3H14v-3zm0 6h12v3H14v-3z"
        fill="white"
        opacity="0.9"
      />

      <circle
        cx="32"
        cy="32"
        r="3"
        fill="#fbbf24"
      />

      <path
        d="M24 12l-2 4h4l-2-4z"
        fill="white"
        opacity="0.7"
      />
    </svg>
  )
}
