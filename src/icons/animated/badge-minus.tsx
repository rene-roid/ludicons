import type { SVGProps } from 'react'

export interface BadgeMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A seal stamped into wax: the badge is lifted toward you with a little twist, slammed down flat,
// impact lines burst from the corners, and it jiggles like soft wax before it sets.
// The minus means less: it is pulled taut while the badge is lifted, and the slam squeezes it down to a
// short stub, as if a piece had been taken off. It holds there a beat, then springs back out to its length,
// overshoots and settles. The stub is a centred dash, so its round caps stay round.
const css = `
.la-badge-minus .la-badge-minus__seal { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-minus .la-badge-minus__fx-tick { opacity: 0; }
.la-badge-minus:hover .la-badge-minus__seal, .la-badge-minus.la-on .la-badge-minus__seal { animation: la-badge-minus-seal 1.1s both; }
.la-badge-minus:hover .la-badge-minus__fx-tick, .la-badge-minus.la-on .la-badge-minus__fx-tick { animation: la-badge-minus-tick 1.1s ease-out both; }
@keyframes la-badge-minus-seal {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.18% { transform: scale(1.07) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.45% { transform: scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.36% { transform: scale(1.09, .91); animation-timing-function: ease-in-out; }
  37.73% { transform: scale(.95, 1.05); animation-timing-function: ease-in-out; }
  44.09% { transform: scale(1.03, .97); animation-timing-function: ease-in-out; }
  50.45% { transform: scale(.99, 1.01); animation-timing-function: ease-in-out; }
  56.82%, 100% { transform: none; }
}
@keyframes la-badge-minus-tick {
  0%, 24.55% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  26.36% { opacity: 1; }
  34.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  47.27%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
.la-badge-minus .la-badge-minus__minus { transform-box: fill-box; transform-origin: center; }
.la-badge-minus:hover .la-badge-minus__minus, .la-badge-minus.la-on .la-badge-minus__minus { animation: la-badge-minus-less 1.1s both; }
@keyframes la-badge-minus-less {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in-out; }
  18.18%, 25.45% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleX(1.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.91% { stroke-dasharray: .3 2; stroke-dashoffset: -.35; transform: none; animation-timing-function: ease-in-out; }
  37.27% { stroke-dasharray: .38 2; stroke-dashoffset: -.31; transform: none; animation-timing-function: ease-in-out; }
  50% { stroke-dasharray: .32 2; stroke-dashoffset: -.34; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.82% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleX(1.14); animation-timing-function: ease-in-out; }
  70% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleX(.94); animation-timing-function: ease-in-out; }
  78.18% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleX(1.03); animation-timing-function: ease-in-out; }
  86.36%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-minus .la-badge-minus__seal, .la-badge-minus .la-badge-minus__fx-tick, .la-badge-minus .la-badge-minus__minus { animation: none !important; } }
`

export function BadgeMinusIcon({ size = 24, animate, className, ...props }: BadgeMinusIconProps) {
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
      className={`la-badge-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-minus__seal">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        <line className="la-badge-minus__minus" pathLength={1} x1="8" x2="16" y1="12" y2="12" />
      </g>
      <path className="la-badge-minus__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 3.1l1.4-1.4" />
      <path className="la-badge-minus__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 3.1 1.7 1.7" />
      <path className="la-badge-minus__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 20.9l1.4 1.4" />
      <path className="la-badge-minus__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 20.9l-1.4 1.4" />
    </svg>
  )
}

export default BadgeMinusIcon
