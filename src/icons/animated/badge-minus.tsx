import type { SVGProps } from 'react'

export interface BadgeMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A seal stamped into wax: the badge is lifted toward you with a little twist, slammed down flat,
// impact lines burst from the corners, and it jiggles like soft wax before it sets.
// The minus is a plucked string: while the badge is lifted it is pulled down into a V, and when the seal
// lands it is let go and twangs, swinging up and down and dying away; a second, lighter pluck follows.
// Two stand-in halves rotate about the line's ends, so they always meet in the middle.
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
.la-badge-minus .la-badge-minus__fx-half-l, .la-badge-minus .la-badge-minus__fx-half-r { opacity: 0; }
.la-badge-minus .la-badge-minus__fx-half-l { transform-box: view-box; transform-origin: 8px 12px; }
.la-badge-minus .la-badge-minus__fx-half-r { transform-box: view-box; transform-origin: 16px 12px; }
.la-badge-minus:hover .la-badge-minus__minus, .la-badge-minus.la-on .la-badge-minus__minus { animation: la-badge-minus-hide 1.1s both; }
.la-badge-minus:hover .la-badge-minus__fx-half-l, .la-badge-minus.la-on .la-badge-minus__fx-half-l { animation: la-badge-minus-show 1.1s both, la-badge-minus-pluck-l 1.1s both; }
.la-badge-minus:hover .la-badge-minus__fx-half-r, .la-badge-minus.la-on .la-badge-minus__fx-half-r { animation: la-badge-minus-show 1.1s both, la-badge-minus-pluck-r 1.1s both; }
@keyframes la-badge-minus-hide {
  0%, 99% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-badge-minus-show {
  0%, 99% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-badge-minus-pluck-l {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18.18%, 25.45% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.3, .8, .5, 1); }
  31.82% { transform: rotate(-16deg); animation-timing-function: ease-in-out; }
  38.18% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  44.55% { transform: rotate(-8deg); animation-timing-function: ease-in-out; }
  50.91% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  56.36% { transform: none; animation-timing-function: ease-in-out; }
  65.45% { transform: rotate(11deg); animation-timing-function: cubic-bezier(.3, .8, .5, 1); }
  71.82% { transform: rotate(-7deg); animation-timing-function: ease-in-out; }
  78.18% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  84.55% { transform: rotate(-1.5deg); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-badge-minus-pluck-r {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18.18%, 25.45% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.3, .8, .5, 1); }
  31.82% { transform: rotate(16deg); animation-timing-function: ease-in-out; }
  38.18% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  44.55% { transform: rotate(8deg); animation-timing-function: ease-in-out; }
  50.91% { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  56.36% { transform: none; animation-timing-function: ease-in-out; }
  65.45% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.3, .8, .5, 1); }
  71.82% { transform: rotate(7deg); animation-timing-function: ease-in-out; }
  78.18% { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  84.55% { transform: rotate(1.5deg); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-minus .la-badge-minus__seal, .la-badge-minus .la-badge-minus__fx-tick, .la-badge-minus .la-badge-minus__minus, .la-badge-minus .la-badge-minus__fx-half-l, .la-badge-minus .la-badge-minus__fx-half-r { animation: none !important; } }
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
        <line className="la-badge-minus__minus" x1="8" x2="16" y1="12" y2="12" />
        <path className="la-badge-minus__fx-half-l" d="M8 12h4" />
        <path className="la-badge-minus__fx-half-r" d="M16 12h-4" />
      </g>
      <path className="la-badge-minus__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 3.1l1.4-1.4" />
      <path className="la-badge-minus__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 3.1 1.7 1.7" />
      <path className="la-badge-minus__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 20.9l1.4 1.4" />
      <path className="la-badge-minus__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 20.9l-1.4 1.4" />
    </svg>
  )
}

export default BadgeMinusIcon
