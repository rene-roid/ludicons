import type { SVGProps } from 'react'

export interface DuckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Quack, quack: the duck's bill snaps open into a wide gape and holds it, twice, its front lifting a little with each quack.
// The bill is one path, so it opens as two __fx jaws: the exact halves split at the tip (22,8) when shut, which straighten
// into two open jaws hinged where the bill meets the head.
const css = `
.la-duck .la-duck__duck { transform-box: view-box; transform-origin: 3px 13px; }
.la-duck .la-duck__fx-upper, .la-duck .la-duck__fx-lower { opacity: 0; }
.la-duck:hover .la-duck__duck, .la-duck.la-on .la-duck__duck { animation: la-duck-rear 0.8s both; }
.la-duck:hover .la-duck__bill, .la-duck.la-on .la-duck__bill { animation: la-duck-bill 0.8s both; }
.la-duck:hover .la-duck__fx-upper, .la-duck.la-on .la-duck__fx-upper { animation: la-duck-upper 0.8s both; }
.la-duck:hover .la-duck__fx-lower, .la-duck.la-on .la-duck__fx-lower { animation: la-duck-lower 0.8s both; }
@keyframes la-duck-rear {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  15% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.75%, 47.5% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.5% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.25% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-duck-bill {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  15% { opacity: 0; animation-timing-function: steps(1, end); }
  73% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-duck-upper {
  0% { opacity: 0; d: path("M17.744 6L20 6C21.105 6 22 6.895 22 8"); animation-timing-function: steps(1, end); }
  15% { opacity: 1; d: path("M17.744 6L20 6C21.105 6 22 6.895 22 8"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 32.5% { opacity: 1; d: path("M17.744 6L20.02 5.15C20.93 4.81 21.62 4.55 22.3 4.3"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.75%, 47.5% { opacity: 1; d: path("M17.744 6L20 6C21.105 6 22 6.895 22 8"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.5%, 65% { opacity: 1; d: path("M17.744 6L19.97 4.95C20.86 4.53 21.53 4.21 22.2 3.9"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.25% { opacity: 1; d: path("M17.744 6L20 6C21.105 6 22 6.895 22 8"); animation-timing-function: steps(1, end); }
  73% { opacity: 0; d: path("M17.744 6L20 6C21.105 6 22 6.895 22 8"); }
  100% { opacity: 0; d: path("M17.744 6L20 6C21.105 6 22 6.895 22 8"); }
}
@keyframes la-duck-lower {
  0% { opacity: 0; d: path("M22 8C22 9.105 21.105 10 20 10L17.242 10"); animation-timing-function: steps(1, end); }
  15% { opacity: 1; d: path("M22 8C22 9.105 21.105 10 20 10L17.242 10"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 32.5% { opacity: 1; d: path("M22.2 11.5C21.46 11.28 20.71 11.05 19.72 10.75L17.242 10"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.75%, 47.5% { opacity: 1; d: path("M22 8C22 9.105 21.105 10 20 10L17.242 10"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.5%, 65% { opacity: 1; d: path("M22 11.9C21.29 11.62 20.57 11.33 19.62 10.95L17.242 10"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.25% { opacity: 1; d: path("M22 8C22 9.105 21.105 10 20 10L17.242 10"); animation-timing-function: steps(1, end); }
  73% { opacity: 0; d: path("M22 8C22 9.105 21.105 10 20 10L17.242 10"); }
  100% { opacity: 0; d: path("M22 8C22 9.105 21.105 10 20 10L17.242 10"); }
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
        <path className="la-duck__fx-upper" d="M17.744 6L20 6C21.105 6 22 6.895 22 8" />
        <path className="la-duck__fx-lower" d="M22 8C22 9.105 21.105 10 20 10L17.242 10" />
        <path d="M9 18H7a5 5 0 0 1-5-5 1 1 0 0 1 1-1h7.5a.5.5 0 0 0 .3-.9 4.5 4.5 0 1 1 5.117.197A4.75 4.75 0 0 1 20 16a8 6 0 0 1-15.87 1.1" />
      </g>
    </svg>
  )
}

export default DuckIcon
