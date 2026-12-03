import type { SVGProps } from 'react'

export interface BadgeDollarSignIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A seal stamped into wax: the badge is lifted toward you with a little twist, slammed down flat,
// impact lines burst from the corners, and it jiggles like soft wax before it sets.
// Then the dollar sign is tossed like a coin: it crouches, hops up spinning a full turn, lands with a squash
// (the badge dips under it) and settles.
const css = `
.la-badge-dollar-sign .la-badge-dollar-sign__seal { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-dollar-sign .la-badge-dollar-sign__fx-tick { opacity: 0; }
.la-badge-dollar-sign:hover .la-badge-dollar-sign__seal, .la-badge-dollar-sign.la-on .la-badge-dollar-sign__seal { animation: la-badge-dollar-sign-seal 1.1s both; }
.la-badge-dollar-sign:hover .la-badge-dollar-sign__fx-tick, .la-badge-dollar-sign.la-on .la-badge-dollar-sign__fx-tick { animation: la-badge-dollar-sign-tick 1.1s ease-out both; }
.la-badge-dollar-sign .la-badge-dollar-sign__coin { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-dollar-sign:hover .la-badge-dollar-sign__coin, .la-badge-dollar-sign.la-on .la-badge-dollar-sign__coin { animation: la-badge-dollar-sign-toss 1.1s both; }
@keyframes la-badge-dollar-sign-seal {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.18% { transform: scale(1.07) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.45% { transform: scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.36% { transform: scale(1.09, .91); animation-timing-function: ease-in-out; }
  37.73% { transform: scale(.95, 1.05); animation-timing-function: ease-in-out; }
  44.09% { transform: scale(1.03, .97); animation-timing-function: ease-in-out; }
  50.45% { transform: scale(.99, 1.01); animation-timing-function: ease-in-out; }
  56.82%, 75.45% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.18% { transform: scale(.95); animation-timing-function: ease-out; }
  85.45% { transform: scale(1.015); animation-timing-function: ease-in-out; }
  91.82%, 100% { transform: none; }
}
@keyframes la-badge-dollar-sign-tick {
  0%, 24.55% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  26.36% { opacity: 1; }
  34.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  47.27%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-badge-dollar-sign-toss {
  0%, 50.91% { transform: none; animation-timing-function: ease-in-out; }
  56.36% { transform: translateY(.6px) scale(1.12, .85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.27% { transform: translateY(-1.6px) rotate(-200deg) scale(.92); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  77.27% { transform: translateY(.5px) rotate(-360deg) scale(1.14, .86); animation-timing-function: ease-in-out; }
  84.55% { transform: translateY(-.3px) rotate(-360deg) scale(.96, 1.04); animation-timing-function: ease-in-out; }
  91.82% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  92.73% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-dollar-sign .la-badge-dollar-sign__seal, .la-badge-dollar-sign .la-badge-dollar-sign__fx-tick, .la-badge-dollar-sign .la-badge-dollar-sign__coin { animation: none !important; } }
`

export function BadgeDollarSignIcon({ size = 24, animate, className, ...props }: BadgeDollarSignIconProps) {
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
      className={`la-badge-dollar-sign${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-dollar-sign__seal">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        <g className="la-badge-dollar-sign__coin">
          <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
          <path d="M12 18V6" />
        </g>
      </g>
      <path className="la-badge-dollar-sign__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 3.1l1.4-1.4" />
      <path className="la-badge-dollar-sign__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 3.1 1.7 1.7" />
      <path className="la-badge-dollar-sign__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 20.9l1.4 1.4" />
      <path className="la-badge-dollar-sign__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 20.9l-1.4 1.4" />
    </svg>
  )
}

export default BadgeDollarSignIcon
