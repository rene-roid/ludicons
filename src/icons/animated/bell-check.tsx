import type { SVGProps } from 'react'

export interface BellCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Seen: the bell is yanked and rings, the clapper whacking the side at every turn; mid-ring the long stroke of the check pulls back to its short leg and is ticked out again with a flick, and the moment it lands the ringing is calmed: the bell glides to rest.
const css = `
.la-bell-check .la-bell-check__swing, .la-bell-check .la-bell-check__shiver { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell-check .la-bell-check__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell-check:hover .la-bell-check__swing, .la-bell-check.la-on .la-bell-check__swing { animation: la-bell-check-swing 0.95s both; }
.la-bell-check:hover .la-bell-check__shiver, .la-bell-check.la-on .la-bell-check__shiver { animation: la-bell-check-shiver 0.95s linear both; }
.la-bell-check:hover .la-bell-check__clapper, .la-bell-check.la-on .la-bell-check__clapper { animation: la-bell-check-clapper 0.95s linear both; }
.la-bell-check .la-bell-check__tick { transform-box: fill-box; transform-origin: 30% 70%; }
.la-bell-check:hover .la-bell-check__check, .la-bell-check.la-on .la-bell-check__check { animation: la-bell-check-check 0.95s both; }
.la-bell-check:hover .la-bell-check__tick, .la-bell-check.la-on .la-bell-check__tick { animation: la-bell-check-tick 0.95s both; }
@keyframes la-bell-check-check {
  0%, 34.74% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  42.11% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .7; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  50.53%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bell-check-tick {
  0%, 34.74% { transform: none; animation-timing-function: ease-in-out; }
  42.11% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.63% { transform: scale(1.25) rotate(-10deg); animation-timing-function: ease-in-out; }
  65.26% { transform: scale(.95); animation-timing-function: ease-in-out; }
  75.79%, 100% { transform: none; }
}
@keyframes la-bell-check-swing {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  21.05% { transform: rotate(-9.5deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  33.68% { transform: rotate(9.5deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  46.32% { transform: rotate(-7.5deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  65.26%, 100% { transform: none; }
}
@keyframes la-bell-check-shiver {
  0% { transform: none; }
  33.68% { transform: none; }
  36% { transform: rotate(2.4deg); }
  38.32% { transform: rotate(-1.8deg); }
  40.63% { transform: rotate(1.2deg); }
  42.95% { transform: rotate(-0.72deg); }
  45.26% { transform: none; }
  46.32% { transform: none; }
  48.63% { transform: rotate(2deg); }
  50.95% { transform: rotate(-1.5deg); }
  53.26% { transform: rotate(1deg); }
  55.58% { transform: rotate(-0.6deg); }
  57.89% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bell-check-clapper {
  0% { transform: none; }
  3.16% { transform: none; }
  6.32% { transform: rotate(-0.26deg); }
  9.47% { transform: rotate(-2.07deg); }
  12.63% { transform: rotate(-4.96deg); }
  15.79% { transform: rotate(-8deg); }
  18.95% { transform: rotate(-10.43deg); }
  22.11% { transform: rotate(-11.95deg); }
  25.26% { transform: rotate(-12.56deg); }
  28.42% { transform: rotate(-3.13deg); }
  31.58% { transform: rotate(7.27deg); }
  34.74% { transform: rotate(11.51deg); }
  37.89% { transform: rotate(12.56deg); }
  41.05% { transform: rotate(4.43deg); }
  44.21% { transform: rotate(-5.09deg); }
  47.37% { transform: rotate(-9.57deg); }
  50.53% { transform: rotate(-10.78deg); }
  53.68% { transform: rotate(-8.38deg); }
  56.84% { transform: rotate(-5.51deg); }
  60% { transform: rotate(-3.09deg); }
  63.16% { transform: rotate(-1.35deg); }
  66.32% { transform: rotate(-0.35deg); }
  69.47% { transform: rotate(0deg); }
  72.63% { transform: none; }
  75.79% { transform: none; }
  76.84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bell-check .la-bell-check__swing, .la-bell-check .la-bell-check__shiver, .la-bell-check .la-bell-check__clapper, .la-bell-check .la-bell-check__check, .la-bell-check .la-bell-check__tick { animation: none !important; } }
`

export function BellCheckIcon({ size = 24, animate, className, ...props }: BellCheckIconProps) {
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
      className={`la-bell-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bell-check__swing">
        <g className="la-bell-check__shiver">
          <path d="M16.86 4.482A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
          <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673c-.531-.548-1.075-1.109-1.537-1.873" />
          <g className="la-bell-check__tick">
            <path className="la-bell-check__check" pathLength={1} d="m15 8 2 2 4-4" />
          </g>
          <path className="la-bell-check__clapper" d="M10.268 21a2 2 0 0 0 3.464 0" />
        </g>
      </g>
    </svg>
  )
}

export default BellCheckIcon
