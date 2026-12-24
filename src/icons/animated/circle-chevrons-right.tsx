import { type SVGProps, useId } from 'react'

export interface CircleChevronsRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way: the front chevron leaves under the rim and the back one follows; the next pair comes in from the other
// side in the same order and slows down into place, one after the other.
const css = `
.la-circle-chevrons-right .la-circle-chevrons-right__fx-next-1, .la-circle-chevrons-right .la-circle-chevrons-right__fx-next-2 { opacity: 0; }
.la-circle-chevrons-right:hover .la-circle-chevrons-right__front, .la-circle-chevrons-right.la-on .la-circle-chevrons-right__front { animation: la-circle-chevrons-right-front 0.9s both; }
.la-circle-chevrons-right:hover .la-circle-chevrons-right__back, .la-circle-chevrons-right.la-on .la-circle-chevrons-right__back { animation: la-circle-chevrons-right-back 0.9s both; }
.la-circle-chevrons-right:hover .la-circle-chevrons-right__fx-next-1, .la-circle-chevrons-right.la-on .la-circle-chevrons-right__fx-next-1 { animation: la-circle-chevrons-right-next-1 0.9s both; }
.la-circle-chevrons-right:hover .la-circle-chevrons-right__fx-next-2, .la-circle-chevrons-right.la-on .la-circle-chevrons-right__fx-next-2 { animation: la-circle-chevrons-right-next-2 0.9s both; }
@keyframes la-circle-chevrons-right-front {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(-1.2px, 0px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  88.89% { transform: translate(23px, 0px); animation-timing-function: steps(1, end); }
  89.11%, 100% { transform: none; }
}
@keyframes la-circle-chevrons-right-back {
  0%, 7.78% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.44% { transform: translate(-1.2px, 0px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  96.67% { transform: translate(23px, 0px); animation-timing-function: steps(1, end); }
  96.89%, 100% { transform: none; }
}
@keyframes la-circle-chevrons-right-next-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; animation-timing-function: steps(1, end); }
  89.11%, 100% { opacity: 0; }
}
@keyframes la-circle-chevrons-right-next-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; animation-timing-function: steps(1, end); }
  96.89%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-chevrons-right .la-circle-chevrons-right__front, .la-circle-chevrons-right .la-circle-chevrons-right__back, .la-circle-chevrons-right .la-circle-chevrons-right__fx-next-1, .la-circle-chevrons-right .la-circle-chevrons-right__fx-next-2 { animation: none !important; } }
`

export function CircleChevronsRightIcon({ size = 24, animate, className, ...props }: CircleChevronsRightIconProps) {
  const id = `la-circle-chevrons-right-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-chevrons-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-window`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="9" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-window)`}>
        <g className="la-circle-chevrons-right__front">
          <path d="m14 15 3-3-3-3" />
          <path className="la-circle-chevrons-right__fx-next-1" transform="translate(-23 0)" d="m14 15 3-3-3-3" />
        </g>
        <g className="la-circle-chevrons-right__back">
          <path d="m8 15 3-3-3-3" />
          <path className="la-circle-chevrons-right__fx-next-2" transform="translate(-23 0)" d="m8 15 3-3-3-3" />
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleChevronsRightIcon
