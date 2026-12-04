import type { SVGProps } from 'react'

export interface BellCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rung: yanked to one side, the bell swings hard from the top of its dome and the clapper trails behind it, knocking each side, while the swings die away. Seen: as the ringing dies the check is wiped off and ticked back on, short stroke first, and pops as it lands.
const css = `
.la-bell-check .la-bell-check__swing { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell-check .la-bell-check__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell-check:hover .la-bell-check__swing, .la-bell-check.la-on .la-bell-check__swing { animation: la-bell-check-swing 1.25s both; }
.la-bell-check:hover .la-bell-check__clapper, .la-bell-check.la-on .la-bell-check__clapper { animation: la-bell-check-clapper 1.25s linear both; }
.la-bell-check .la-bell-check__tick { transform-box: fill-box; transform-origin: 30% 70%; }
.la-bell-check:hover .la-bell-check__check, .la-bell-check.la-on .la-bell-check__check { animation: la-bell-check-check 1.25s both; }
.la-bell-check:hover .la-bell-check__tick, .la-bell-check.la-on .la-bell-check__tick { animation: la-bell-check-tick 1.25s both; }
@keyframes la-bell-check-check {
  0%, 48.8% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  59.2%, 65.6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.8%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bell-check-tick {
  0%, 79.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85.6% { transform: scale(1.3) rotate(-8deg); animation-timing-function: ease-in-out; }
  92% { transform: scale(.94); animation-timing-function: ease-in-out; }
  97.2%, 100% { transform: none; }
}
@keyframes la-bell-check-swing {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  26.4% { transform: rotate(10deg); animation-timing-function: ease-in-out; }
  36.4% { transform: rotate(-7.5deg); animation-timing-function: ease-in-out; }
  45.6% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  54% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  61.6% { transform: rotate(1.4deg); animation-timing-function: ease-in-out; }
  68.8%, 100% { transform: none; }
}
@keyframes la-bell-check-clapper {
  0% { transform: none; }
  2.8% { transform: rotate(1.21deg); }
  5.6% { transform: rotate(4.08deg); }
  8.4% { transform: rotate(6.87deg); }
  11.2% { transform: rotate(7.78deg); }
  14% { transform: rotate(7.11deg); }
  16.8% { transform: rotate(4.1deg); }
  19.6% { transform: rotate(-6.19deg); }
  22.4% { transform: rotate(-11.87deg); }
  25.2% { transform: rotate(-12.44deg); }
  28% { transform: rotate(-9.98deg); }
  30.8% { transform: rotate(6.18deg); }
  33.6% { transform: rotate(12.03deg); }
  36.4% { transform: rotate(11.84deg); }
  39.2% { transform: rotate(4.84deg); }
  42% { transform: rotate(-9.13deg); }
  44.8% { transform: rotate(-11.19deg); }
  47.6% { transform: rotate(-7.31deg); }
  50.4% { transform: rotate(4.77deg); }
  53.2% { transform: rotate(9.16deg); }
  56% { transform: rotate(5.73deg); }
  58.8% { transform: rotate(-2.81deg); }
  61.6% { transform: rotate(-5.93deg); }
  64.4% { transform: rotate(-2.81deg); }
  67.2% { transform: rotate(1.39deg); }
  70% { transform: rotate(1.82deg); }
  72.8% { transform: rotate(0.71deg); }
  75.6% { transform: none; }
  76.8%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bell-check .la-bell-check__swing, .la-bell-check .la-bell-check__clapper, .la-bell-check .la-bell-check__check, .la-bell-check .la-bell-check__tick { animation: none !important; } }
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
        <path d="M16.86 4.482A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
        <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673c-.531-.548-1.075-1.109-1.537-1.873" />
        <g className="la-bell-check__tick">
          <path className="la-bell-check__check" pathLength={1} d="m15 8 2 2 4-4" />
        </g>
        <path className="la-bell-check__clapper" d="M10.268 21a2 2 0 0 0 3.464 0" />
      </g>
    </svg>
  )
}

export default BellCheckIcon
