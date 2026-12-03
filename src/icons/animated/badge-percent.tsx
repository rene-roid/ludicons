import type { SVGProps } from 'react'

export interface BadgePercentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A seal stamped into wax: the badge is lifted toward you with a little twist, slammed down flat,
// impact lines burst from the corners, and it jiggles like soft wax before it sets.
// A price cut: while the badge is lifted the slash is half drawn back up into its top end like a blade and
// the two dots huddle in, then the slam slices it down through the badge and the cut knocks the dots flying
// apart; they bounce back past their places and rock to rest on either side of the cut.
const css = `
.la-badge-percent .la-badge-percent__seal { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-percent .la-badge-percent__fx-tick { opacity: 0; }
.la-badge-percent:hover .la-badge-percent__seal, .la-badge-percent.la-on .la-badge-percent__seal { animation: la-badge-percent-seal 1.1s both; }
.la-badge-percent:hover .la-badge-percent__fx-tick, .la-badge-percent.la-on .la-badge-percent__fx-tick { animation: la-badge-percent-tick 1.1s ease-out both; }
@keyframes la-badge-percent-seal {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.18% { transform: scale(1.07) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.45% { transform: scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.36% { transform: scale(1.09, .91); animation-timing-function: ease-in-out; }
  37.73% { transform: scale(.95, 1.05); animation-timing-function: ease-in-out; }
  44.09% { transform: scale(1.03, .97); animation-timing-function: ease-in-out; }
  50.45% { transform: scale(.99, 1.01); animation-timing-function: ease-in-out; }
  56.82%, 100% { transform: none; }
}
@keyframes la-badge-percent-tick {
  0%, 24.55% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  26.36% { opacity: 1; }
  34.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  47.27%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
.la-badge-percent:hover .la-badge-percent__slash, .la-badge-percent.la-on .la-badge-percent__slash { animation: la-badge-percent-slice 1.1s both; }
.la-badge-percent:hover .la-badge-percent__dot-a, .la-badge-percent.la-on .la-badge-percent__dot-a { animation: la-badge-percent-fly-a 1.1s both; }
.la-badge-percent:hover .la-badge-percent__dot-b, .la-badge-percent.la-on .la-badge-percent__dot-b { animation: la-badge-percent-fly-b 1.1s both; }
@keyframes la-badge-percent-slice {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  16.36%, 25.45% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .55; animation-timing-function: cubic-bezier(.3, .7, .5, 1); }
  30.91%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-percent-fly-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18.18%, 27.27% { transform: translate(.6px, .6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.55% { transform: translate(-1.9px, -1.9px); animation-timing-function: ease-in-out; }
  45.45% { transform: translate(.6px, .6px); animation-timing-function: ease-in-out; }
  55.45% { transform: translate(-.5px, -.5px); animation-timing-function: ease-in-out; }
  65.45% { transform: translate(.25px, .25px); animation-timing-function: ease-in-out; }
  75.45%, 100% { transform: none; }
}
@keyframes la-badge-percent-fly-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18.18%, 28.18% { transform: translate(-.6px, -.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.45% { transform: translate(1.9px, 1.9px); animation-timing-function: ease-in-out; }
  46.36% { transform: translate(-.6px, -.6px); animation-timing-function: ease-in-out; }
  56.36% { transform: translate(.5px, .5px); animation-timing-function: ease-in-out; }
  66.36% { transform: translate(-.25px, -.25px); animation-timing-function: ease-in-out; }
  76.36%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-percent .la-badge-percent__seal, .la-badge-percent .la-badge-percent__fx-tick, .la-badge-percent .la-badge-percent__slash, .la-badge-percent .la-badge-percent__dot-a, .la-badge-percent .la-badge-percent__dot-b { animation: none !important; } }
`

export function BadgePercentIcon({ size = 24, animate, className, ...props }: BadgePercentIconProps) {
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
      className={`la-badge-percent${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-percent__seal">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        <path className="la-badge-percent__slash" pathLength={1} d="m15 9-6 6" />
        <path className="la-badge-percent__dot-a" d="M9 9h.01" />
        <path className="la-badge-percent__dot-b" d="M15 15h.01" />
      </g>
      <path className="la-badge-percent__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 3.1l1.4-1.4" />
      <path className="la-badge-percent__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 3.1 1.7 1.7" />
      <path className="la-badge-percent__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 20.9l1.4 1.4" />
      <path className="la-badge-percent__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 20.9l-1.4 1.4" />
    </svg>
  )
}

export default BadgePercentIcon
