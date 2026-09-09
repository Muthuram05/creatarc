import './Logo.css'

// CreatARC monogram — ring + "A" arc mark — recreated as SVG so it stays
// crisp at any size and inherits the theme colors.
export default function Logo({ withTagline = false, className = '' }) {
  return (
    <span className={`logo ${className}`} aria-label="CreatARC">
      <svg
        className="logo__mark"
        viewBox="0 0 100 100"
        role="img"
        aria-hidden="true"
        focusable="false"
      >
        {/* outer ring with a gap at the top-right */}
        <circle
          cx="50"
          cy="50"
          r="34"
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray="176 38"
          transform="rotate(-58 50 50)"
        />
        {/* the "A" chevron */}
        <path
          d="M32 72 L50 27 L68 72"
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* crossbar */}
        <path
          d="M41 57 H59"
          fill="none"
          stroke="currentColor"
          strokeWidth="9"
          strokeLinecap="round"
        />
        {/* the "i" dot */}
        <circle cx="74" cy="21" r="6" fill="#ffffff" />
      </svg>

      <span className="logo__text">
        <span className="logo__word">
          <span className="logo__word-a">CREAT</span>
          <span className="logo__word-b">ARC</span>
          <span className="logo__tld">.in</span>
        </span>
        {withTagline && (
          <span className="logo__tagline">Creativity For Sale</span>
        )}
      </span>
    </span>
  )
}
