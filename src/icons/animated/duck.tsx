import type { SVGProps } from 'react'

export interface DuckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Quack, quack: the duck's bill snaps open into a wide gape and holds it, twice, its front lifting a little with each quack.
// The bill is one path, so it is swapped for two open jaws, each hinged where the bill meets the head.
const css = `
.la-duck .la-duck__fx-upper, .la-duck .la-duck__fx-lower { opacity: 0; }
.la-duck .la-duck__duck { transform-box: view-box; transform-origin: 3px 13px; }
.la-duck .la-duck__fx-upper { transform-box: view-box; transform-origin: 17.744px 6px; }
.la-duck .la-duck__fx-lower { transform-box: view-box; transform-origin: 17.242px 10px; }
.la-duck:hover .la-duck__duck, .la-duck.la-on .la-duck__duck { animation: la-duck-duck 0.85s both; }
.la-duck:hover .la-duck__bill, .la-duck.la-on .la-duck__bill { animation: la-duck-bill 0.85s both; }
.la-duck:hover .la-duck__fx-upper, .la-duck.la-on .la-duck__fx-upper { animation: la-duck-upper 0.85s both; }
.la-duck:hover .la-duck__fx-lower, .la-duck.la-on .la-duck__fx-lower { animation: la-duck-lower 0.85s both; }
@keyframes la-duck-duck {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.941% { transform: rotate(-1.5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 50.588% { transform: rotate(-1.5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.647% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.647% { transform: rotate(-1.5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.118%, 100% { transform: none; }
}
@keyframes la-duck-bill {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12.941% { opacity: 0; animation-timing-function: steps(1, end); }
  40.588% { opacity: 1; animation-timing-function: steps(1, end); }
  50.588% { opacity: 0; animation-timing-function: steps(1, end); }
  78.235%, 100% { opacity: 1; }
}
@keyframes la-duck-upper {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  12.941% { opacity: 1; transform: rotate(10deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 32.941% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { opacity: 1; transform: rotate(10deg); animation-timing-function: steps(1, end); }
  40.588% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  50.588% { opacity: 1; transform: rotate(10deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.647%, 70.588% { opacity: 1; transform: rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.647% { opacity: 1; transform: rotate(10deg); animation-timing-function: steps(1, end); }
  78.235%, 100% { opacity: 0; transform: none; }
}
@keyframes la-duck-lower {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  12.941% { opacity: 1; transform: rotate(-10deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 32.941% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { opacity: 1; transform: rotate(-10deg); animation-timing-function: steps(1, end); }
  40.588% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  50.588% { opacity: 1; transform: rotate(-10deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.647%, 70.588% { opacity: 1; transform: rotate(5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.647% { opacity: 1; transform: rotate(-10deg); animation-timing-function: steps(1, end); }
  78.235%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-duck .la-duck__duck, .la-duck .la-duck__bill, .la-duck .la-duck__fx-upper, .la-duck .la-duck__fx-lower { animation: none !important; } }
`

export function DuckIcon({ size = 24, animate, className, ...props }: DuckIconProps) {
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
      className={`la-duck${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-duck__duck">
        <path d="M14 7.5h.01" />
        <path className="la-duck__bill" d="M17.744 6H20a2 2 0 0 1 0 4h-2.758" />
        <path className="la-duck__fx-upper" d="M17.744 6 22.2 4.3" />
        <path className="la-duck__fx-lower" d="M17.242 10 22.1 11.6" />
        <path d="M9 18H7a5 5 0 0 1-5-5 1 1 0 0 1 1-1h7.5a.5.5 0 0 0 .3-.9 4.5 4.5 0 1 1 5.117.197A4.75 4.75 0 0 1 20 16a8 6 0 0 1-15.87 1.1" />
      </g>
    </svg>
  )
}

export default DuckIcon
