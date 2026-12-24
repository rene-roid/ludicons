import { type SVGProps } from 'react'

export interface TvMinimalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: a line of light runs out across the middle and opens up until the whole screen is lit; it stays on for
// a moment, folds back into the line, and the line draws in and goes out.
const css = `
.la-tv-minimal .la-tv-minimal__fx-light { opacity: 0; transform-box: view-box; transform-origin: 12px 10px; }
.la-tv-minimal:hover .la-tv-minimal__fx-light, .la-tv-minimal.la-on .la-tv-minimal__fx-light { animation: la-tv-minimal-light 0.98s both; }
@keyframes la-tv-minimal-light {
  0% { opacity: 1; transform: scale(0, 0.05); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  15.31% { opacity: 1; transform: scale(1, 0.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.71%, 60.2% { opacity: 1; transform: scale(1, 1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.57% { opacity: 1; transform: scale(1, 0.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.96% { opacity: 1; transform: scale(0, 0.05); animation-timing-function: steps(1, end); }
  98.06%, 100% { opacity: 0; transform: scale(0, .05); }
}
@media (prefers-reduced-motion: reduce) { .la-tv-minimal .la-tv-minimal__fx-light { animation: none !important; } }
`

export function TvMinimalIcon({ size = 24, animate, className, ...props }: TvMinimalIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-tv-minimal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-tv-minimal__fx-light" x="2.5" y="3.5" width="19" height="13" rx="1.5" fill="currentColor" stroke="none" />
      <path d="M7 21h10" />
      <rect width="20" height="14" x="2" y="3" rx="2" />
    </svg>
  )
}

export default TvMinimalIcon
