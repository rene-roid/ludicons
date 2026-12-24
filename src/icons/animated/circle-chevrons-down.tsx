import { type SVGProps, useId } from 'react'

export interface CircleChevronsDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way: the front chevron leaves under the rim and the back one follows; the next pair comes in from the other
// side in the same order and slows down into place, one after the other.
const css = `
.la-circle-chevrons-down .la-circle-chevrons-down__fx-next-1, .la-circle-chevrons-down .la-circle-chevrons-down__fx-next-2 { opacity: 0; }
.la-circle-chevrons-down:hover .la-circle-chevrons-down__front, .la-circle-chevrons-down.la-on .la-circle-chevrons-down__front { animation: la-circle-chevrons-down-front 0.9s both; }
.la-circle-chevrons-down:hover .la-circle-chevrons-down__back, .la-circle-chevrons-down.la-on .la-circle-chevrons-down__back { animation: la-circle-chevrons-down-back 0.9s both; }
.la-circle-chevrons-down:hover .la-circle-chevrons-down__fx-next-1, .la-circle-chevrons-down.la-on .la-circle-chevrons-down__fx-next-1 { animation: la-circle-chevrons-down-next-1 0.9s both; }
.la-circle-chevrons-down:hover .la-circle-chevrons-down__fx-next-2, .la-circle-chevrons-down.la-on .la-circle-chevrons-down__fx-next-2 { animation: la-circle-chevrons-down-next-2 0.9s both; }
@keyframes la-circle-chevrons-down-front {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(0px, -1.2px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  88.89% { transform: translate(0px, 23px); animation-timing-function: steps(1, end); }
  89.11%, 100% { transform: none; }
}
@keyframes la-circle-chevrons-down-back {
  0%, 7.78% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.44% { transform: translate(0px, -1.2px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  96.67% { transform: translate(0px, 23px); animation-timing-function: steps(1, end); }
  96.89%, 100% { transform: none; }
}
@keyframes la-circle-chevrons-down-next-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; animation-timing-function: steps(1, end); }
  89.11%, 100% { opacity: 0; }
}
@keyframes la-circle-chevrons-down-next-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; animation-timing-function: steps(1, end); }
  96.89%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-chevrons-down .la-circle-chevrons-down__front, .la-circle-chevrons-down .la-circle-chevrons-down__back, .la-circle-chevrons-down .la-circle-chevrons-down__fx-next-1, .la-circle-chevrons-down .la-circle-chevrons-down__fx-next-2 { animation: none !important; } }
`

export function CircleChevronsDownIcon({ size = 24, animate, className, ...props }: CircleChevronsDownIconProps) {
  const id = `la-circle-chevrons-down-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-chevrons-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-window`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="9" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-window)`}>
        <g className="la-circle-chevrons-down__front">
          <path d="m9 14 3 3 3-3" />
          <path className="la-circle-chevrons-down__fx-next-1" transform="translate(0 -23)" d="m9 14 3 3 3-3" />
        </g>
        <g className="la-circle-chevrons-down__back">
          <path d="m9 8 3 3 3-3" />
          <path className="la-circle-chevrons-down__fx-next-2" transform="translate(0 -23)" d="m9 8 3 3 3-3" />
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleChevronsDownIcon
