import type { SVGProps } from 'react'

export interface BadgeExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A seal stamped into wax: the badge is lifted toward you with a little twist, slammed down flat,
// impact lines burst from the corners, and it jiggles like soft wax before it sets.
// The slam sets the exclamation mark off like an alarm: it rattles side to side on its dot, hard at first
// and dying away.
const css = `
.la-badge-exclamation-point .la-badge-exclamation-point__seal { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-exclamation-point .la-badge-exclamation-point__fx-tick { opacity: 0; }
.la-badge-exclamation-point:hover .la-badge-exclamation-point__seal, .la-badge-exclamation-point.la-on .la-badge-exclamation-point__seal { animation: la-badge-exclamation-point-seal 1.1s both; }
.la-badge-exclamation-point:hover .la-badge-exclamation-point__fx-tick, .la-badge-exclamation-point.la-on .la-badge-exclamation-point__fx-tick { animation: la-badge-exclamation-point-tick 1.1s ease-out both; }
.la-badge-exclamation-point .la-badge-exclamation-point__alarm { transform-box: view-box; transform-origin: 12px 16px; }
.la-badge-exclamation-point:hover .la-badge-exclamation-point__alarm, .la-badge-exclamation-point.la-on .la-badge-exclamation-point__alarm { animation: la-badge-exclamation-point-alarm 1.1s both; }
@keyframes la-badge-exclamation-point-seal {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.18% { transform: scale(1.07) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.45% { transform: scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.36% { transform: scale(1.09, .91); animation-timing-function: ease-in-out; }
  37.73% { transform: scale(.95, 1.05); animation-timing-function: ease-in-out; }
  44.09% { transform: scale(1.03, .97); animation-timing-function: ease-in-out; }
  50.45% { transform: scale(.99, 1.01); animation-timing-function: ease-in-out; }
  56.82%, 100% { transform: none; }
}
@keyframes la-badge-exclamation-point-tick {
  0%, 24.55% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  26.36% { opacity: 1; }
  34.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  47.27%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-badge-exclamation-point-alarm {
  0%, 27.27% { transform: none; animation-timing-function: ease-out; }
  32.73% { transform: rotate(-16deg); animation-timing-function: ease-in-out; }
  39.09% { transform: rotate(15deg); animation-timing-function: ease-in-out; }
  45.45% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  51.82% { transform: rotate(11deg); animation-timing-function: ease-in-out; }
  58.18% { transform: rotate(-8deg); animation-timing-function: ease-in-out; }
  64.55% { transform: rotate(6deg); animation-timing-function: ease-in-out; }
  71.82% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  79.09% { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  85.45%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-exclamation-point .la-badge-exclamation-point__seal, .la-badge-exclamation-point .la-badge-exclamation-point__fx-tick, .la-badge-exclamation-point .la-badge-exclamation-point__alarm { animation: none !important; } }
`

export function BadgeExclamationPointIcon({ size = 24, animate, className, ...props }: BadgeExclamationPointIconProps) {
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
      className={`la-badge-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-exclamation-point__seal">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        <g className="la-badge-exclamation-point__alarm">
          <line x1="12" x2="12" y1="8" y2="12" />
          <line x1="12" x2="12.01" y1="16" y2="16" />
        </g>
      </g>
      <path className="la-badge-exclamation-point__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 3.1l1.4-1.4" />
      <path className="la-badge-exclamation-point__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 3.1 1.7 1.7" />
      <path className="la-badge-exclamation-point__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 20.9l1.4 1.4" />
      <path className="la-badge-exclamation-point__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 20.9l-1.4 1.4" />
    </svg>
  )
}

export default BadgeExclamationPointIcon
