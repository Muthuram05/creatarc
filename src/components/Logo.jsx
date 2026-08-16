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
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="176 38"
          transform="rotate(-58 50 50)"
        />
        {/* the "A" chevron */}
        <path
          d="M33 71 L50 29 L67 71"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* crossbar */}
        <path
          d="M41 56 H59"
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
        />
        {/* the "i" dot */}
        <circle cx="73" cy="22" r="5.5" fill="#ffffff" />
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
