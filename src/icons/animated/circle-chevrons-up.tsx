import { type SVGProps, useId } from 'react'

export interface CircleChevronsUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way: the front chevron leaves under the rim and the back one follows; the next pair comes in from the other
// side in the same order and slows down into place, one after the other.
const css = `
.la-circle-chevrons-up .la-circle-chevrons-up__fx-next-1, .la-circle-chevrons-up .la-circle-chevrons-up__fx-next-2 { opacity: 0; }
.la-circle-chevrons-up:hover .la-circle-chevrons-up__front, .la-circle-chevrons-up.la-on .la-circle-chevrons-up__front { animation: la-circle-chevrons-up-front 0.9s both; }
.la-circle-chevrons-up:hover .la-circle-chevrons-up__back, .la-circle-chevrons-up.la-on .la-circle-chevrons-up__back { animation: la-circle-chevrons-up-back 0.9s both; }
.la-circle-chevrons-up:hover .la-circle-chevrons-up__fx-next-1, .la-circle-chevrons-up.la-on .la-circle-chevrons-up__fx-next-1 { animation: la-circle-chevrons-up-next-1 0.9s both; }
.la-circle-chevrons-up:hover .la-circle-chevrons-up__fx-next-2, .la-circle-chevrons-up.la-on .la-circle-chevrons-up__fx-next-2 { animation: la-circle-chevrons-up-next-2 0.9s both; }
@keyframes la-circle-chevrons-up-front {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  88.89% { transform: translate(0px, -23px); animation-timing-function: steps(1, end); }
  89.11%, 100% { transform: none; }
}
@keyframes la-circle-chevrons-up-back {
  0%, 7.78% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.44% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  96.67% { transform: translate(0px, -23px); animation-timing-function: steps(1, end); }
  96.89%, 100% { transform: none; }
}
@keyframes la-circle-chevrons-up-next-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; animation-timing-function: steps(1, end); }
  89.11%, 100% { opacity: 0; }
}
@keyframes la-circle-chevrons-up-next-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; animation-timing-function: steps(1, end); }
  96.89%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-chevrons-up .la-circle-chevrons-up__front, .la-circle-chevrons-up .la-circle-chevrons-up__back, .la-circle-chevrons-up .la-circle-chevrons-up__fx-next-1, .la-circle-chevrons-up .la-circle-chevrons-up__fx-next-2 { animation: none !important; } }
`

export function CircleChevronsUpIcon({ size = 24, animate, className, ...props }: CircleChevronsUpIconProps) {
  const id = `la-circle-chevrons-up-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-chevrons-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-window`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="9" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-window)`}>
        <g className="la-circle-chevrons-up__front">
          <path d="m15 10-3-3-3 3" />
          <path className="la-circle-chevrons-up__fx-next-1" transform="translate(0 23)" d="m15 10-3-3-3 3" />
        </g>
        <g className="la-circle-chevrons-up__back">
          <path d="m15 16-3-3-3 3" />
          <path className="la-circle-chevrons-up__fx-next-2" transform="translate(0 23)" d="m15 16-3-3-3 3" />
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleChevronsUpIcon
