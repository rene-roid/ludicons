import type { SVGProps } from 'react'

export interface ChevronsLeftRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unfold (mirrored by chevrons-right-left): the two chevrons close up into a diamond with something hidden inside it,
// then spring apart and the folded lines of text open out between them; they stay open a moment, then are folded away
// and the chevrons come home.
const css = `
.la-chevrons-left-right .la-chevrons-left-right__fx-line-1 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-chevrons-left-right .la-chevrons-left-right__fx-line-2 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-chevrons-left-right .la-chevrons-left-right__fx-line-3 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-chevrons-left-right:hover .la-chevrons-left-right__first, .la-chevrons-left-right.la-on .la-chevrons-left-right__first { animation: la-chevrons-left-right-first 1.05s both; }
.la-chevrons-left-right:hover .la-chevrons-left-right__second, .la-chevrons-left-right.la-on .la-chevrons-left-right__second { animation: la-chevrons-left-right-second 1.05s both; }
.la-chevrons-left-right:hover .la-chevrons-left-right__fx-line-1, .la-chevrons-left-right.la-on .la-chevrons-left-right__fx-line-1 { animation: la-chevrons-left-right-line-1 1.05s both; }
.la-chevrons-left-right:hover .la-chevrons-left-right__fx-line-2, .la-chevrons-left-right.la-on .la-chevrons-left-right__fx-line-2 { animation: la-chevrons-left-right-line-2 1.05s both; }
.la-chevrons-left-right:hover .la-chevrons-left-right__fx-line-3, .la-chevrons-left-right.la-on .la-chevrons-left-right__fx-line-3 { animation: la-chevrons-left-right-line-3 1.05s both; }
@keyframes la-chevrons-left-right-first {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05% { transform: translate(3px, 0px); }
  25.71% { transform: translate(3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 68.57% { transform: translate(-2.2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-left-right-second {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05% { transform: translate(-3px, 0px); }
  25.71% { transform: translate(-3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 68.57% { transform: translate(2.2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-left-right-line-1 {
  0% { opacity: 0; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  28.57% { opacity: 1; transform: scaleX(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.9%, 68.57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.95% { opacity: 1; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  81.05%, 100% { opacity: 0; transform: scaleX(.05); }
}
@keyframes la-chevrons-left-right-line-2 {
  0% { opacity: 0; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  28.57% { opacity: 1; transform: scaleX(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.9%, 68.57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.95% { opacity: 1; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  81.05%, 100% { opacity: 0; transform: scaleX(.05); }
}
@keyframes la-chevrons-left-right-line-3 {
  0% { opacity: 0; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  28.57% { opacity: 1; transform: scaleX(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.9%, 68.57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.95% { opacity: 1; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  81.05%, 100% { opacity: 0; transform: scaleX(.05); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-left-right .la-chevrons-left-right__first, .la-chevrons-left-right .la-chevrons-left-right__second, .la-chevrons-left-right .la-chevrons-left-right__fx-line-1, .la-chevrons-left-right .la-chevrons-left-right__fx-line-2, .la-chevrons-left-right .la-chevrons-left-right__fx-line-3 { animation: none !important; } }
`

export function ChevronsLeftRightIcon({ size = 24, animate, className, ...props }: ChevronsLeftRightIconProps) {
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
      className={`la-chevrons-left-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-left-right__first" d="m9 7-5 5 5 5" />
      <path className="la-chevrons-left-right__second" d="m15 7 5 5-5 5" />
      <path className="la-chevrons-left-right__fx-line-1" d="M10 8h4" />
      <path className="la-chevrons-left-right__fx-line-2" d="M10 12h4" />
      <path className="la-chevrons-left-right__fx-line-3" d="M10 16h4" />
    </svg>
  )
}

export default ChevronsLeftRightIcon
