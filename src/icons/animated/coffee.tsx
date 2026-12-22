import type { SVGProps } from 'react'

export interface CoffeeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fresh coffee, set down: the mug is lifted a little and set down on the table with a clunk (a rigid dip, no
// squash: it is a cup), and the jolt sends the steam up: one wisp after another, left to right, each column's wisp
// rises off the top of its line while a new one grows up out of the coffee just above the rim, twice over. Each column is one
// dashed __fx line from just above the rim to the top of its steam line, its 2u dash lined up on Lucide's line, so at
// rest it is identical. The steam stays where it is while the mug moves: steam is air.
const css = `
.la-coffee .la-coffee__fx-steam-l, .la-coffee .la-coffee__fx-steam-m, .la-coffee .la-coffee__fx-steam-r { opacity: 0; }
.la-coffee:hover .la-coffee__mug, .la-coffee.la-on .la-coffee__mug { animation: la-coffee-set 1.1s both; }
.la-coffee:hover .la-coffee__steam, .la-coffee.la-on .la-coffee__steam { animation: la-coffee-hide 1.1s steps(1, end) both; }
.la-coffee:hover .la-coffee__fx-steam-l, .la-coffee.la-on .la-coffee__fx-steam-l { animation: la-coffee-steam-l 1.1s both; }
.la-coffee:hover .la-coffee__fx-steam-m, .la-coffee.la-on .la-coffee__fx-steam-m { animation: la-coffee-steam-m 1.1s both; }
.la-coffee:hover .la-coffee__fx-steam-r, .la-coffee.la-on .la-coffee__fx-steam-r { animation: la-coffee-steam-r 1.1s both; }
@keyframes la-coffee-set {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  16% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26%, 30% { transform: translateY(.6px); animation-timing-function: ease-in-out; }
  42%, 100% { transform: none; }
}
@keyframes la-coffee-hide {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-coffee-steam-l {
  0%, 27% { opacity: 1; stroke-dasharray: 2 2.6; stroke-dashoffset: -2.5; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  85%, 99.9% { opacity: 1; stroke-dasharray: 2 2.6; stroke-dashoffset: -11.7; }
  100% { opacity: 0; stroke-dasharray: 2 2.6; stroke-dashoffset: -11.7; }
}
@keyframes la-coffee-steam-m {
  0%, 32% { opacity: 1; stroke-dasharray: 2 2.6; stroke-dashoffset: -2.5; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  90%, 99.9% { opacity: 1; stroke-dasharray: 2 2.6; stroke-dashoffset: -11.7; }
  100% { opacity: 0; stroke-dasharray: 2 2.6; stroke-dashoffset: -11.7; }
}
@keyframes la-coffee-steam-r {
  0%, 37% { opacity: 1; stroke-dasharray: 2 2.6; stroke-dashoffset: -2.5; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  95%, 99.9% { opacity: 1; stroke-dasharray: 2 2.6; stroke-dashoffset: -11.7; }
  100% { opacity: 0; stroke-dasharray: 2 2.6; stroke-dashoffset: -11.7; }
}
@media (prefers-reduced-motion: reduce) { .la-coffee .la-coffee__mug, .la-coffee .la-coffee__steam, .la-coffee .la-coffee__fx-steam-l, .la-coffee .la-coffee__fx-steam-m, .la-coffee .la-coffee__fx-steam-r { animation: none !important; } }
`

export function CoffeeIcon({ size = 24, animate, className, ...props }: CoffeeIconProps) {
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
      className={`la-coffee${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-coffee__steam">
        <path d="M10 2v2" />
        <path d="M14 2v2" />
        <path d="M6 2v2" />
      </g>
      {/* each steam line as one dashed line rising from just above the rim: the dash is the wisp */}
      <path className="la-coffee__fx-steam-l" d="M6 6.5V2" />
      <path className="la-coffee__fx-steam-m" d="M10 6.5V2" />
      <path className="la-coffee__fx-steam-r" d="M14 6.5V2" />
      <path className="la-coffee__mug" d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
    </svg>
  )
}

export default CoffeeIcon
