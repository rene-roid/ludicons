import type { SVGProps } from 'react'

export interface BadgePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A seal stamped into wax: the badge is lifted toward you with a little twist, slammed down flat,
// impact lines burst from the corners, and it jiggles like soft wax before it sets.
// The plus is built up: while the badge is lifted both bars are sucked into a dot, and once the seal has
// landed the upright shoots out, then the crossbar, each overshooting with a boing, and the finished cross
// is screwed home with a twist.
const css = `
.la-badge-plus .la-badge-plus__seal { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-plus .la-badge-plus__fx-tick { opacity: 0; }
.la-badge-plus:hover .la-badge-plus__seal, .la-badge-plus.la-on .la-badge-plus__seal { animation: la-badge-plus-seal 1.1s both; }
.la-badge-plus:hover .la-badge-plus__fx-tick, .la-badge-plus.la-on .la-badge-plus__fx-tick { animation: la-badge-plus-tick 1.1s ease-out both; }
@keyframes la-badge-plus-seal {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.18% { transform: scale(1.07) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.45% { transform: scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.36% { transform: scale(1.09, .91); animation-timing-function: ease-in-out; }
  37.73% { transform: scale(.95, 1.05); animation-timing-function: ease-in-out; }
  44.09% { transform: scale(1.03, .97); animation-timing-function: ease-in-out; }
  50.45% { transform: scale(.99, 1.01); animation-timing-function: ease-in-out; }
  56.82%, 100% { transform: none; }
}
@keyframes la-badge-plus-tick {
  0%, 24.55% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  26.36% { opacity: 1; }
  34.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  47.27%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
.la-badge-plus .la-badge-plus__plus, .la-badge-plus .la-badge-plus__v, .la-badge-plus .la-badge-plus__h { transform-box: fill-box; transform-origin: center; }
.la-badge-plus:hover .la-badge-plus__plus, .la-badge-plus.la-on .la-badge-plus__plus { animation: la-badge-plus-twist 1.1s both; }
.la-badge-plus:hover .la-badge-plus__v, .la-badge-plus.la-on .la-badge-plus__v { animation: la-badge-plus-grow-v 1.1s both; }
.la-badge-plus:hover .la-badge-plus__h, .la-badge-plus.la-on .la-badge-plus__h { animation: la-badge-plus-grow-h 1.1s both; }
@keyframes la-badge-plus-grow-v {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  18.18%, 26.36% { stroke-dasharray: .01 2; stroke-dashoffset: -.495; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.64% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.28); animation-timing-function: ease-in-out; }
  39.09% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(.88); animation-timing-function: ease-in-out; }
  44.55% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.06); animation-timing-function: ease-in-out; }
  50%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-badge-plus-grow-h {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  18.18%, 36.36% { stroke-dasharray: .01 2; stroke-dashoffset: -.495; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.64% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleX(1.28); animation-timing-function: ease-in-out; }
  49.09% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleX(.88); animation-timing-function: ease-in-out; }
  54.55% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleX(1.06); animation-timing-function: ease-in-out; }
  60%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-badge-plus-twist {
  0%, 58.18% { transform: none; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  65.45% { transform: rotate(-14deg) scale(1.12); animation-timing-function: ease-in-out; }
  72.73% { transform: rotate(7deg); animation-timing-function: ease-in-out; }
  80% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  87.27%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-plus .la-badge-plus__seal, .la-badge-plus .la-badge-plus__fx-tick, .la-badge-plus .la-badge-plus__plus, .la-badge-plus .la-badge-plus__v, .la-badge-plus .la-badge-plus__h { animation: none !important; } }
`

export function BadgePlusIcon({ size = 24, animate, className, ...props }: BadgePlusIconProps) {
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
      className={`la-badge-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-plus__seal">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        <g className="la-badge-plus__plus">
          <line className="la-badge-plus__v" pathLength={1} x1="12" x2="12" y1="8" y2="16" />
          <line className="la-badge-plus__h" pathLength={1} x1="8" x2="16" y1="12" y2="12" />
        </g>
      </g>
      <path className="la-badge-plus__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 3.1l1.4-1.4" />
      <path className="la-badge-plus__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 3.1 1.7 1.7" />
      <path className="la-badge-plus__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 20.9l1.4 1.4" />
      <path className="la-badge-plus__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 20.9l-1.4 1.4" />
    </svg>
  )
}

export default BadgePlusIcon
