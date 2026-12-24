import type { SVGProps } from 'react'

export interface ChevronsDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way! Runway lights: the chevrons draw back to make room for a third one ahead of them, all three go dark, and
// then they light up one after another down, twice over; the extra lamp goes out and the pair moves up into its place
// again.
const css = `
.la-chevrons-down .la-chevrons-down__fx-lamp-3 { opacity: 0; }
.la-chevrons-down:hover .la-chevrons-down__row, .la-chevrons-down.la-on .la-chevrons-down__row { animation: la-chevrons-down-row 1.12s both; }
.la-chevrons-down:hover .la-chevrons-down__lamp-1, .la-chevrons-down.la-on .la-chevrons-down__lamp-1 { animation: la-chevrons-down-lamp-1 1.12s both; }
.la-chevrons-down:hover .la-chevrons-down__lamp-2, .la-chevrons-down.la-on .la-chevrons-down__lamp-2 { animation: la-chevrons-down-lamp-2 1.12s both; }
.la-chevrons-down:hover .la-chevrons-down__fx-lamp-3, .la-chevrons-down.la-on .la-chevrons-down__fx-lamp-3 { animation: la-chevrons-down-lamp-3 1.12s both; }
@keyframes la-chevrons-down-row {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.18%, 80.36% { transform: translate(0px, -3.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.43%, 100% { transform: none; }
}
@keyframes la-chevrons-down-lamp-1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  15.18% { opacity: 0.18; animation-timing-function: steps(1, end); }
  17.86% { opacity: 1; animation-timing-function: steps(1, end); }
  46.43% { opacity: 0.18; animation-timing-function: steps(1, end); }
  52.68% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-chevrons-down-lamp-2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  15.18% { opacity: 0.18; animation-timing-function: steps(1, end); }
  26.79% { opacity: 1; animation-timing-function: steps(1, end); }
  46.43% { opacity: 0.18; animation-timing-function: steps(1, end); }
  61.61% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-chevrons-down-lamp-3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.18% { opacity: 0.18; animation-timing-function: steps(1, end); }
  35.71% { opacity: 1; animation-timing-function: steps(1, end); }
  46.43% { opacity: 0.18; animation-timing-function: steps(1, end); }
  70.54% { opacity: 1; animation-timing-function: steps(1, end); }
  83.04% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-down .la-chevrons-down__row, .la-chevrons-down .la-chevrons-down__lamp-1, .la-chevrons-down .la-chevrons-down__lamp-2, .la-chevrons-down .la-chevrons-down__fx-lamp-3 { animation: none !important; } }
`

export function ChevronsDownIcon({ size = 24, animate, className, ...props }: ChevronsDownIconProps) {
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
      className={`la-chevrons-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-chevrons-down__row">
        <path className="la-chevrons-down__lamp-1" d="m7 6 5 5 5-5" />
        <path className="la-chevrons-down__lamp-2" d="m7 13 5 5 5-5" />
        <path className="la-chevrons-down__fx-lamp-3" d="m7 20 5 5 5-5" />
      </g>
    </svg>
  )
}

export default ChevronsDownIcon
