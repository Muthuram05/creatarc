import './Logo.css'

// CreatARC brand lockup — the supplied logo artwork (mark + wordmark + tagline).
// The source PNG is on a black background; `mix-blend-mode: screen` in Logo.css
// drops that black out so only the gold/white artwork shows over the dark theme.
// `withTagline` is kept for API compatibility — the artwork already includes it.
export default function Logo({ withTagline = false, className = '' }) {
  return (
    <span className={`logo ${className}`} aria-label="CreatARC — Creativity For Sale">
      <img
        className="logo__img"
        src="/creatarc-logo.png"
        alt="CreatARC — Creativity For Sale"
        draggable="false"
      />
    </span>
  )
}
