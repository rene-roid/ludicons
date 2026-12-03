import type { SVGProps } from 'react'

export interface BadgeXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A seal stamped into wax: the badge is lifted toward you with a little twist, slammed down flat,
// impact lines burst from the corners, and it jiggles like soft wax before it sets.
// Rejected: the X is wiped off as the badge is lifted, and once the seal has landed it is slashed back
// on one stroke after the other, then shakes its head "no".
const css = `
.la-badge-x .la-badge-x__seal { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-x .la-badge-x__fx-tick { opacity: 0; }
.la-badge-x:hover .la-badge-x__seal, .la-badge-x.la-on .la-badge-x__seal { animation: la-badge-x-seal 1.1s both; }
.la-badge-x:hover .la-badge-x__fx-tick, .la-badge-x.la-on .la-badge-x__fx-tick { animation: la-badge-x-tick 1.1s ease-out both; }
@keyframes la-badge-x-seal {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.18% { transform: scale(1.07) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.45% { transform: scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.36% { transform: scale(1.09, .91); animation-timing-function: ease-in-out; }
  37.73% { transform: scale(.95, 1.05); animation-timing-function: ease-in-out; }
  44.09% { transform: scale(1.03, .97); animation-timing-function: ease-in-out; }
  50.45% { transform: scale(.99, 1.01); animation-timing-function: ease-in-out; }
  56.82%, 100% { transform: none; }
}
@keyframes la-badge-x-tick {
  0%, 24.55% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  26.36% { opacity: 1; }
  34.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  47.27%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
.la-badge-x .la-badge-x__x { transform-box: fill-box; transform-origin: center; }
.la-badge-x:hover .la-badge-x__a, .la-badge-x.la-on .la-badge-x__a { animation: la-badge-x-slash-a 1.1s both; }
.la-badge-x:hover .la-badge-x__b, .la-badge-x.la-on .la-badge-x__b { animation: la-badge-x-slash-b 1.1s both; }
.la-badge-x:hover .la-badge-x__x, .la-badge-x.la-on .la-badge-x__x { animation: la-badge-x-no 1.1s both; }
@keyframes la-badge-x-slash-a {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  16.36%, 27.27% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.3, .7, .5, 1); }
  33.64%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-x-slash-b {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  16.36%, 35.45% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.3, .7, .5, 1); }
  41.82%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-x-no {
  0%, 46.36% { transform: none; animation-timing-function: ease-in-out; }
  52.73% { transform: translateX(-1.4px) rotate(-10deg); animation-timing-function: ease-in-out; }
  60% { transform: translateX(1.2px) rotate(8deg); animation-timing-function: ease-in-out; }
  67.27% { transform: translateX(-.8px) rotate(-5deg); animation-timing-function: ease-in-out; }
  74.55% { transform: translateX(.4px) rotate(2deg); animation-timing-function: ease-in-out; }
  81.82%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-x .la-badge-x__seal, .la-badge-x .la-badge-x__fx-tick, .la-badge-x .la-badge-x__x, .la-badge-x .la-badge-x__a, .la-badge-x .la-badge-x__b { animation: none !important; } }
`

export function BadgeXIcon({ size = 24, animate, className, ...props }: BadgeXIconProps) {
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
      className={`la-badge-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-x__seal">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        <g className="la-badge-x__x">
          <line className="la-badge-x__a" pathLength={1} x1="9" x2="15" y1="9" y2="15" />
          <line className="la-badge-x__b" pathLength={1} x1="15" x2="9" y1="9" y2="15" />
        </g>
      </g>
      <path className="la-badge-x__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 3.1l1.4-1.4" />
      <path className="la-badge-x__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 3.1 1.7 1.7" />
      <path className="la-badge-x__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 20.9l1.4 1.4" />
      <path className="la-badge-x__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 20.9l-1.4 1.4" />
    </svg>
  )
}

export default BadgeXIcon
