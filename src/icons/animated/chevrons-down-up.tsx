import type { SVGProps } from 'react'

export interface ChevronsDownUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fold away (the opposite of chevrons-up-down): the two chevrons back off and lines of text show up between them; then
// they clap together point to point, squeezing the text away to nothing, stay shut in an X for a moment and come home.
const css = `
.la-chevrons-down-up .la-chevrons-down-up__fx-line-1 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-chevrons-down-up .la-chevrons-down-up__fx-line-2 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-chevrons-down-up:hover .la-chevrons-down-up__first, .la-chevrons-down-up.la-on .la-chevrons-down-up__first { animation: la-chevrons-down-up-first 1.05s both; }
.la-chevrons-down-up:hover .la-chevrons-down-up__second, .la-chevrons-down-up.la-on .la-chevrons-down-up__second { animation: la-chevrons-down-up-second 1.05s both; }
.la-chevrons-down-up:hover .la-chevrons-down-up__fx-line-1, .la-chevrons-down-up.la-on .la-chevrons-down-up__fx-line-1 { animation: la-chevrons-down-up-line-1 1.05s both; }
.la-chevrons-down-up:hover .la-chevrons-down-up__fx-line-2, .la-chevrons-down-up.la-on .la-chevrons-down-up__fx-line-2 { animation: la-chevrons-down-up-line-2 1.05s both; }
@keyframes la-chevrons-down-up-first {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.1%, 45.71% { transform: translate(0px, 2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.14%, 70.48% { transform: translate(0px, -3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-down-up-second {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.1%, 45.71% { transform: translate(0px, -2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.14%, 70.48% { transform: translate(0px, 3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-down-up-line-1 {
  0% { opacity: 0; transform: translate(0px, 1.75px) scaleX(.3); animation-timing-function: steps(1, end); }
  5.71% { opacity: 1; transform: translate(0px, 1.75px) scaleX(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 46.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.76% { opacity: 1; transform: translate(0px, 1.75px) scaleX(.3); animation-timing-function: steps(1, end); }
  54.86%, 100% { opacity: 0; transform: translate(0px, 1.75px) scaleX(.3); }
}
@keyframes la-chevrons-down-up-line-2 {
  0% { opacity: 0; transform: translate(0px, -1.75px) scaleX(.3); animation-timing-function: steps(1, end); }
  5.71% { opacity: 1; transform: translate(0px, -1.75px) scaleX(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 46.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.76% { opacity: 1; transform: translate(0px, -1.75px) scaleX(.3); animation-timing-function: steps(1, end); }
  54.86%, 100% { opacity: 0; transform: translate(0px, -1.75px) scaleX(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-down-up .la-chevrons-down-up__first, .la-chevrons-down-up .la-chevrons-down-up__second, .la-chevrons-down-up .la-chevrons-down-up__fx-line-1, .la-chevrons-down-up .la-chevrons-down-up__fx-line-2 { animation: none !important; } }
`

export function ChevronsDownUpIcon({ size = 24, animate, className, ...props }: ChevronsDownUpIconProps) {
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
      className={`la-chevrons-down-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-down-up__first" d="m7 20 5-5 5 5" />
      <path className="la-chevrons-down-up__second" d="m7 4 5 5 5-5" />
      <path className="la-chevrons-down-up__fx-line-1" d="M7 10.25h10" />
      <path className="la-chevrons-down-up__fx-line-2" d="M7 13.75h10" />
    </svg>
  )
}

export default ChevronsDownUpIcon
