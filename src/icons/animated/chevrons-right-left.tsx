import type { SVGProps } from 'react'

export interface ChevronsRightLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fold away (the opposite of chevrons-left-right): the two chevrons back off and lines of text show up between them;
// then they clap together point to point, squeezing the text away to nothing, stay shut in an X for a moment and come
// home.
const css = `
.la-chevrons-right-left .la-chevrons-right-left__fx-line-1 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-chevrons-right-left .la-chevrons-right-left__fx-line-2 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-chevrons-right-left .la-chevrons-right-left__fx-line-3 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-chevrons-right-left:hover .la-chevrons-right-left__first, .la-chevrons-right-left.la-on .la-chevrons-right-left__first { animation: la-chevrons-right-left-first 1.05s both; }
.la-chevrons-right-left:hover .la-chevrons-right-left__second, .la-chevrons-right-left.la-on .la-chevrons-right-left__second { animation: la-chevrons-right-left-second 1.05s both; }
.la-chevrons-right-left:hover .la-chevrons-right-left__fx-line-1, .la-chevrons-right-left.la-on .la-chevrons-right-left__fx-line-1 { animation: la-chevrons-right-left-line-1 1.05s both; }
.la-chevrons-right-left:hover .la-chevrons-right-left__fx-line-2, .la-chevrons-right-left.la-on .la-chevrons-right-left__fx-line-2 { animation: la-chevrons-right-left-line-2 1.05s both; }
.la-chevrons-right-left:hover .la-chevrons-right-left__fx-line-3, .la-chevrons-right-left.la-on .la-chevrons-right-left__fx-line-3 { animation: la-chevrons-right-left-line-3 1.05s both; }
@keyframes la-chevrons-right-left-first {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.1%, 45.71% { transform: translate(2.5px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.14%, 70.48% { transform: translate(-3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-right-left-second {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.1%, 45.71% { transform: translate(-2.5px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.14%, 70.48% { transform: translate(3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-right-left-line-1 {
  0% { opacity: 0; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  5.71% { opacity: 1; transform: scaleX(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 46.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.76% { opacity: 1; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  54.86%, 100% { opacity: 0; transform: scaleX(.05); }
}
@keyframes la-chevrons-right-left-line-2 {
  0% { opacity: 0; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  5.71% { opacity: 1; transform: scaleX(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 46.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.76% { opacity: 1; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  54.86%, 100% { opacity: 0; transform: scaleX(.05); }
}
@keyframes la-chevrons-right-left-line-3 {
  0% { opacity: 0; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  5.71% { opacity: 1; transform: scaleX(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 46.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.76% { opacity: 1; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  54.86%, 100% { opacity: 0; transform: scaleX(.05); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-right-left .la-chevrons-right-left__first, .la-chevrons-right-left .la-chevrons-right-left__second, .la-chevrons-right-left .la-chevrons-right-left__fx-line-1, .la-chevrons-right-left .la-chevrons-right-left__fx-line-2, .la-chevrons-right-left .la-chevrons-right-left__fx-line-3 { animation: none !important; } }
`

export function ChevronsRightLeftIcon({ size = 24, animate, className, ...props }: ChevronsRightLeftIconProps) {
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
      className={`la-chevrons-right-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-right-left__first" d="m20 17-5-5 5-5" />
      <path className="la-chevrons-right-left__second" d="m4 17 5-5-5-5" />
      <path className="la-chevrons-right-left__fx-line-1" d="M10 8h4" />
      <path className="la-chevrons-right-left__fx-line-2" d="M10 12h4" />
      <path className="la-chevrons-right-left__fx-line-3" d="M10 16h4" />
    </svg>
  )
}

export default ChevronsRightLeftIcon
