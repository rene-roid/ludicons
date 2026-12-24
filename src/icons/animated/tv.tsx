import { type SVGProps } from 'react'

export interface TvIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the aerial is spread wide as a line of light runs out across the middle and opens up until the whole
// screen is lit; it stays on for a moment, folds back into the line and goes out, and the aerial closes again.
const css = `
.la-tv .la-tv__fx-light { opacity: 0; transform-box: view-box; transform-origin: 12px 14.5px; }
.la-tv .la-tv__fx-left, .la-tv .la-tv__fx-right { opacity: 0; transform-box: view-box; transform-origin: 12px 7px; }
.la-tv:hover .la-tv__fx-light, .la-tv.la-on .la-tv__fx-light { animation: la-tv-light 0.98s both; }
.la-tv:hover .la-tv__aerial, .la-tv.la-on .la-tv__aerial { animation: la-tv-aerial 0.98s both; }
.la-tv:hover .la-tv__fx-left, .la-tv.la-on .la-tv__fx-left { animation: la-tv-left 0.98s both; }
.la-tv:hover .la-tv__fx-right, .la-tv.la-on .la-tv__fx-right { animation: la-tv-right 0.98s both; }
@keyframes la-tv-light {
  0% { opacity: 1; transform: scale(0, 0.05); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  15.31% { opacity: 1; transform: scale(1, 0.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.71%, 60.2% { opacity: 1; transform: scale(1, 1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.57% { opacity: 1; transform: scale(1, 0.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.96% { opacity: 1; transform: scale(0, 0.05); animation-timing-function: steps(1, end); }
  98.06%, 100% { opacity: 0; transform: scale(0, .05); }
}
@keyframes la-tv-aerial {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  98.06%, 100% { opacity: 1; }
}
@keyframes la-tv-left {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.67%, 61.22% { opacity: 1; transform: rotate(-15deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.94% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  98.06%, 100% { opacity: 0; transform: none; }
}
@keyframes la-tv-right {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.67%, 61.22% { opacity: 1; transform: rotate(15deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.94% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  98.06%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tv .la-tv__fx-light, .la-tv .la-tv__aerial, .la-tv .la-tv__fx-left, .la-tv .la-tv__fx-right { animation: none !important; } }
`

export function TvIcon({ size = 24, animate, className, ...props }: TvIconProps) {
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
      className={`la-tv${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-tv__fx-light" x="2.5" y="7.5" width="19" height="14" rx="1.5" fill="currentColor" stroke="none" />
      <path className="la-tv__aerial" d="m17 2-5 5-5-5" />
      <path className="la-tv__fx-left" d="m12 7-5-5" />
      <path className="la-tv__fx-right" d="m12 7 5-5" />
      <rect width="20" height="15" x="2" y="7" rx="2" />
    </svg>
  )
}

export default TvIcon
