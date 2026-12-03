import type { SVGProps } from 'react'

export interface BadgePercentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A seal stamped into wax: the badge is lifted toward you with a little twist, slammed down flat,
// impact lines burst from the corners, and it jiggles like soft wax before it sets.
// The two dots of the percent swap places: they wind back while the badge is lifted, and once the seal has
// landed they swing round each other, bowing out wide to pass the ends of the slash, overshoot their new spots
// and click in. After half a turn each dot sits exactly where the other was, so the last step to `none` is
// invisible.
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
.la-badge-percent .la-badge-percent__orbit-a, .la-badge-percent .la-badge-percent__orbit-b { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-percent:hover .la-badge-percent__orbit-a, .la-badge-percent.la-on .la-badge-percent__orbit-a { animation: la-badge-percent-swap 1.1s both; }
.la-badge-percent:hover .la-badge-percent__orbit-b, .la-badge-percent.la-on .la-badge-percent__orbit-b { animation: la-badge-percent-swap 1.1s both; }
.la-badge-percent:hover .la-badge-percent__out-a, .la-badge-percent.la-on .la-badge-percent__out-a { animation: la-badge-percent-bow-a 1.1s both; }
.la-badge-percent:hover .la-badge-percent__out-b, .la-badge-percent.la-on .la-badge-percent__out-b { animation: la-badge-percent-bow-b 1.1s both; }
@keyframes la-badge-percent-swap {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18.18%, 32.73% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  65.45% { transform: rotate(193deg); animation-timing-function: ease-in-out; }
  73.64% { transform: rotate(175deg); animation-timing-function: ease-in-out; }
  80.91% { transform: rotate(182deg); animation-timing-function: ease-in-out; }
  87.27% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  88.18%, 100% { transform: none; }
}
@keyframes la-badge-percent-bow-a {
  0%, 32.73% { transform: none; animation-timing-function: ease-in-out; }
  49.09% { transform: translate(-2.1px, -2.1px); animation-timing-function: ease-in-out; }
  65.45%, 100% { transform: none; }
}
@keyframes la-badge-percent-bow-b {
  0%, 32.73% { transform: none; animation-timing-function: ease-in-out; }
  49.09% { transform: translate(2.1px, 2.1px); animation-timing-function: ease-in-out; }
  65.45%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-percent .la-badge-percent__seal, .la-badge-percent .la-badge-percent__fx-tick, .la-badge-percent .la-badge-percent__orbit-a, .la-badge-percent .la-badge-percent__orbit-b, .la-badge-percent .la-badge-percent__out-a, .la-badge-percent .la-badge-percent__out-b { animation: none !important; } }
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
        <path d="m15 9-6 6" />
        <g className="la-badge-percent__orbit-a">
          <path className="la-badge-percent__out-a" d="M9 9h.01" />
        </g>
        <g className="la-badge-percent__orbit-b">
          <path className="la-badge-percent__out-b" d="M15 15h.01" />
        </g>
      </g>
      <path className="la-badge-percent__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 3.1l1.4-1.4" />
      <path className="la-badge-percent__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 3.1 1.7 1.7" />
      <path className="la-badge-percent__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 20.9l1.4 1.4" />
      <path className="la-badge-percent__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 20.9l-1.4 1.4" />
    </svg>
  )
}

export default BadgePercentIcon
