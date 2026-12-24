import { type SVGProps } from 'react'

export interface DuckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Quack, quack: the duck's bill opens wide twice, its two jaws hinged where the bill meets the head, and the head
// lifts a little with each quack.
const css = `
.la-duck .la-duck__duck { transform-box: view-box; transform-origin: 3px 13px; }
.la-duck .la-duck__fx-upper { transform-box: view-box; transform-origin: 17.744px 6px; opacity: 0; }
.la-duck .la-duck__fx-lower { transform-box: view-box; transform-origin: 17.242px 10px; opacity: 0; }
.la-duck:hover .la-duck__duck, .la-duck.la-on .la-duck__duck { animation: la-duck-duck 0.95s both; }
.la-duck:hover .la-duck__bill, .la-duck.la-on .la-duck__bill { animation: la-duck-bill 0.95s both; }
.la-duck:hover .la-duck__fx-upper, .la-duck.la-on .la-duck__fx-upper { animation: la-duck-fx-upper 0.95s both; }
.la-duck:hover .la-duck__fx-lower, .la-duck.la-on .la-duck__fx-lower { animation: la-duck-fx-lower 0.95s both; }
@keyframes la-duck-duck {
  0%, 6.32% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.84%, 25.26% { transform: rotate(-4deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38.95%, 45.26% { transform: rotate(-1deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.79%, 65.26% { transform: rotate(-4deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92.63%, 100% { transform: none; }
}
@keyframes la-duck-bill {
  0%, 6.32% { stroke-dasharray: 50 0 50 200; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.79%, 25.26% { stroke-dasharray: 2 93 5 200; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.89%, 45.26% { stroke-dasharray: 50 0 50 200; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.74%, 65.26% { stroke-dasharray: 2 93 5 200; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  83.16%, 100% { stroke-dasharray: 50 0 50 200; }
}
@keyframes la-duck-fx-upper {
  0%, 6.32% { opacity: 1; transform: rotate(20.9deg) scale(.48); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.79%, 25.26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.89%, 45.26% { opacity: 1; transform: rotate(20.9deg) scale(.48); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.74%, 65.26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  83.16%, 100% { opacity: 1; transform: rotate(20.9deg) scale(.48); }
}
@keyframes la-duck-fx-lower {
  0%, 6.32% { opacity: 1; transform: rotate(-18.2deg) scale(.54); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.79%, 25.26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.89%, 45.26% { opacity: 1; transform: rotate(-18.2deg) scale(.54); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.74%, 65.26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  83.16%, 100% { opacity: 1; transform: rotate(-18.2deg) scale(.54); }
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
        <path className="la-duck__bill" pathLength={100} d="M17.744 6H20a2 2 0 0 1 0 4h-2.758" />
        <path className="la-duck__fx-upper" d="M17.744 6 22.2 4.3" />
        <path className="la-duck__fx-lower" d="M17.242 10 22.1 11.6" />
        <path d="M9 18H7a5 5 0 0 1-5-5 1 1 0 0 1 1-1h7.5a.5.5 0 0 0 .3-.9 4.5 4.5 0 1 1 5.117.197A4.75 4.75 0 0 1 20 16a8 6 0 0 1-15.87 1.1" />
      </g>
    </svg>
  )
}

export default DuckIcon
