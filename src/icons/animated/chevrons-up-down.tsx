import type { SVGProps } from 'react'

export interface ChevronsUpDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unfold (mirrored by chevrons-down-up): the two chevrons close up into a diamond with something hidden inside it,
// then spring apart and the folded lines of text open out between them; they stay open a moment, then are folded away
// and the chevrons come home.
const css = `
.la-chevrons-up-down .la-chevrons-up-down__fx-line-1 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-chevrons-up-down .la-chevrons-up-down__fx-line-2 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-chevrons-up-down:hover .la-chevrons-up-down__first, .la-chevrons-up-down.la-on .la-chevrons-up-down__first { animation: la-chevrons-up-down-first 1.05s both; }
.la-chevrons-up-down:hover .la-chevrons-up-down__second, .la-chevrons-up-down.la-on .la-chevrons-up-down__second { animation: la-chevrons-up-down-second 1.05s both; }
.la-chevrons-up-down:hover .la-chevrons-up-down__fx-line-1, .la-chevrons-up-down.la-on .la-chevrons-up-down__fx-line-1 { animation: la-chevrons-up-down-line-1 1.05s both; }
.la-chevrons-up-down:hover .la-chevrons-up-down__fx-line-2, .la-chevrons-up-down.la-on .la-chevrons-up-down__fx-line-2 { animation: la-chevrons-up-down-line-2 1.05s both; }
@keyframes la-chevrons-up-down-first {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05% { transform: translate(0px, -3px); }
  25.71% { transform: translate(0px, -3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 68.57% { transform: translate(0px, 2.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-up-down-second {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05% { transform: translate(0px, 3px); }
  25.71% { transform: translate(0px, 3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 68.57% { transform: translate(0px, -2.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-up-down-line-1 {
  0% { opacity: 0; transform: translate(0px, 1.75px) scaleX(.3); animation-timing-function: steps(1, end); }
  28.57% { opacity: 1; transform: translate(0px, 1.75px) scaleX(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.9%, 68.57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.95% { opacity: 1; transform: translate(0px, 1.75px) scaleX(.3); animation-timing-function: steps(1, end); }
  81.05%, 100% { opacity: 0; transform: translate(0px, 1.75px) scaleX(.3); }
}
@keyframes la-chevrons-up-down-line-2 {
  0% { opacity: 0; transform: translate(0px, -1.75px) scaleX(.3); animation-timing-function: steps(1, end); }
  28.57% { opacity: 1; transform: translate(0px, -1.75px) scaleX(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.9%, 68.57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.95% { opacity: 1; transform: translate(0px, -1.75px) scaleX(.3); animation-timing-function: steps(1, end); }
  81.05%, 100% { opacity: 0; transform: translate(0px, -1.75px) scaleX(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-up-down .la-chevrons-up-down__first, .la-chevrons-up-down .la-chevrons-up-down__second, .la-chevrons-up-down .la-chevrons-up-down__fx-line-1, .la-chevrons-up-down .la-chevrons-up-down__fx-line-2 { animation: none !important; } }
`

export function ChevronsUpDownIcon({ size = 24, animate, className, ...props }: ChevronsUpDownIconProps) {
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
      className={`la-chevrons-up-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-up-down__first" d="m7 15 5 5 5-5" />
      <path className="la-chevrons-up-down__second" d="m7 9 5-5 5 5" />
      <path className="la-chevrons-up-down__fx-line-1" d="M7 10.25h10" />
      <path className="la-chevrons-up-down__fx-line-2" d="M7 13.75h10" />
    </svg>
  )
}

export default ChevronsUpDownIcon
