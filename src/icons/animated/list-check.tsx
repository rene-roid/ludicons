import type { SVGProps } from 'react'

export interface ListCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ticked off one by one: the check hops up to the first row, which draws in to make room for it, ticks it, hops down
// to the second and ticks that, and lands back on the last one with the biggest tick; every ticked row goes bold for
// a moment.
const css = `
.la-list-check:hover .la-list-check__check, .la-list-check.la-on .la-list-check__check { animation: la-list-check-hop 1.3s both, la-list-check-tick 1.3s both; }
.la-list-check:hover .la-list-check__row-a, .la-list-check.la-on .la-list-check__row-a { animation: la-list-check-row-a 1.3s both; }
.la-list-check:hover .la-list-check__row-b, .la-list-check.la-on .la-list-check__row-b { animation: la-list-check-row-b 1.3s both; }
.la-list-check:hover .la-list-check__row-c, .la-list-check.la-on .la-list-check__row-c { animation: la-list-check-row-c 1.3s both; }
@keyframes la-list-check-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.38% { transform: translate(0px, -14px); animation-timing-function: linear; }
  32.31% { transform: translate(0px, -14px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.23% { transform: translate(0px, -7px); animation-timing-function: linear; }
  56.15% { transform: translate(0px, -7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.08%, 100% { transform: none; }
}
@keyframes la-list-check-tick {
  0% { d: path("m15 18 2 2 4-4"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.23% { d: path("m15 18 2 2 1.2-1.2"); animation-timing-function: linear; }
  17.69% { d: path("m15 18 2 2 1.2-1.2"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.62% { d: path("m15 18 2 2 4-4"); animation-timing-function: linear; }
  33.08% { d: path("m15 18 2 2 1.2-1.2"); animation-timing-function: linear; }
  41.54% { d: path("m15 18 2 2 1.2-1.2"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.46% { d: path("m15 18 2 2 4-4"); animation-timing-function: linear; }
  56.92% { d: path("m15 18 2 2 1.2-1.2"); animation-timing-function: linear; }
  65.38% { d: path("m15 18 2 2 1.2-1.2"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.31% { d: path("m15 18 2 2 4-4"); animation-timing-function: linear; }
  100% { d: path("m15 18 2 2 4-4"); }
}
@keyframes la-list-check-row-a {
  0% { d: path("M16 5H3"); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.54% { d: path("M11 5H3"); stroke-width: 2px; animation-timing-function: linear; }
  19.23% { d: path("M11 5H3"); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.85% { d: path("M11 5H3"); stroke-width: 3.6px; animation-timing-function: linear; }
  33.08% { d: path("M11 5H3"); stroke-width: 3.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.23%, 100% { d: path("M16 5H3"); stroke-width: 2px; }
}
@keyframes la-list-check-row-b {
  0% { d: path("M16 12H3"); stroke-width: 2px; animation-timing-function: linear; }
  25.38% { d: path("M16 12H3"); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.38% { d: path("M11 12H3"); stroke-width: 2px; animation-timing-function: linear; }
  43.08% { d: path("M11 12H3"); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.69% { d: path("M11 12H3"); stroke-width: 3.6px; animation-timing-function: linear; }
  56.92% { d: path("M11 12H3"); stroke-width: 3.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.08%, 100% { d: path("M16 12H3"); stroke-width: 2px; }
}
@keyframes la-list-check-row-c {
  0% { stroke-width: 2px; animation-timing-function: linear; }
  66.92% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.54% { stroke-width: 3.6px; animation-timing-function: linear; }
  80.77% { stroke-width: 3.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.38%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-list-check .la-list-check__check, .la-list-check .la-list-check__row-a, .la-list-check .la-list-check__row-b, .la-list-check .la-list-check__row-c { animation: none !important; } }
`

export function ListCheckIcon({ size = 24, animate, className, ...props }: ListCheckIconProps) {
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
      className={`la-list-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list-check__row-a" d="M16 5H3" />
      <path className="la-list-check__row-b" d="M16 12H3" />
      <path className="la-list-check__row-c" d="M11 19H3" />
      <path className="la-list-check__check" d="m15 18 2 2 4-4" />
    </svg>
  )
}

export default ListCheckIcon
