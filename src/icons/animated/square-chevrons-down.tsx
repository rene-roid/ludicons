import { type SVGProps, useId } from 'react'

export interface SquareChevronsDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way: the front chevron leaves under the frame and the back one follows; the next pair comes in from the other
// side in the same order and slows down into place, one after the other.
const css = `
.la-square-chevrons-down .la-square-chevrons-down__fx-next-1, .la-square-chevrons-down .la-square-chevrons-down__fx-next-2 { opacity: 0; }
.la-square-chevrons-down:hover .la-square-chevrons-down__front, .la-square-chevrons-down.la-on .la-square-chevrons-down__front { animation: la-square-chevrons-down-front 0.9s both; }
.la-square-chevrons-down:hover .la-square-chevrons-down__back, .la-square-chevrons-down.la-on .la-square-chevrons-down__back { animation: la-square-chevrons-down-back 0.9s both; }
.la-square-chevrons-down:hover .la-square-chevrons-down__fx-next-1, .la-square-chevrons-down.la-on .la-square-chevrons-down__fx-next-1 { animation: la-square-chevrons-down-next-1 0.9s both; }
.la-square-chevrons-down:hover .la-square-chevrons-down__fx-next-2, .la-square-chevrons-down.la-on .la-square-chevrons-down__fx-next-2 { animation: la-square-chevrons-down-next-2 0.9s both; }
@keyframes la-square-chevrons-down-front {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(0px, -1.2px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  88.89% { transform: translate(0px, 21px); animation-timing-function: steps(1, end); }
  89.11%, 100% { transform: none; }
}
@keyframes la-square-chevrons-down-back {
  0%, 7.78% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.44% { transform: translate(0px, -1.2px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  96.67% { transform: translate(0px, 21px); animation-timing-function: steps(1, end); }
  96.89%, 100% { transform: none; }
}
@keyframes la-square-chevrons-down-next-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; animation-timing-function: steps(1, end); }
  89.11%, 100% { opacity: 0; }
}
@keyframes la-square-chevrons-down-next-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; animation-timing-function: steps(1, end); }
  96.89%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-chevrons-down .la-square-chevrons-down__front, .la-square-chevrons-down .la-square-chevrons-down__back, .la-square-chevrons-down .la-square-chevrons-down__fx-next-1, .la-square-chevrons-down .la-square-chevrons-down__fx-next-2 { animation: none !important; } }
`

export function SquareChevronsDownIcon({ size = 24, animate, className, ...props }: SquareChevronsDownIconProps) {
  const id = `la-square-chevrons-down-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-square-chevrons-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-window`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="4" y="4" width="16" height="16" rx="1" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-window)`}>
        <g className="la-square-chevrons-down__front">
          <path d="m9 14 3 3 3-3" />
          <path className="la-square-chevrons-down__fx-next-1" transform="translate(0 -21)" d="m9 14 3 3 3-3" />
        </g>
        <g className="la-square-chevrons-down__back">
          <path d="m9 8 3 3 3-3" />
          <path className="la-square-chevrons-down__fx-next-2" transform="translate(0 -21)" d="m9 8 3 3 3-3" />
        </g>
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquareChevronsDownIcon
