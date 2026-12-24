import type { SVGProps } from 'react'

export interface ChevronsDownUpOffsetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fold away, in two columns (see chevrons-down-up): each chevron backs off and two lines of text unroll in front of it,
// then both drive on, one down and one up, press their text flat against the far side until nothing is left, and come home.
const css = `
.la-chevrons-down-up-offset .la-chevrons-down-up-offset__fx-text { opacity: 0; }
.la-chevrons-down-up-offset .la-chevrons-down-up-offset__fx-text-1, .la-chevrons-down-up-offset .la-chevrons-down-up-offset__fx-text-2, .la-chevrons-down-up-offset .la-chevrons-down-up-offset__fx-text-3, .la-chevrons-down-up-offset .la-chevrons-down-up-offset__fx-text-4 { transform-box: fill-box; transform-origin: center; }
.la-chevrons-down-up-offset:hover .la-chevrons-down-up-offset__left, .la-chevrons-down-up-offset.la-on .la-chevrons-down-up-offset__left { animation: la-chevrons-down-up-offset-left 1.05s both; }
.la-chevrons-down-up-offset:hover .la-chevrons-down-up-offset__right, .la-chevrons-down-up-offset.la-on .la-chevrons-down-up-offset__right { animation: la-chevrons-down-up-offset-right 1.05s both; }
.la-chevrons-down-up-offset:hover .la-chevrons-down-up-offset__fx-text, .la-chevrons-down-up-offset.la-on .la-chevrons-down-up-offset__fx-text { animation: la-chevrons-down-up-offset-fx-text 1.05s steps(1, end) both; }
.la-chevrons-down-up-offset:hover .la-chevrons-down-up-offset__fx-text-1, .la-chevrons-down-up-offset.la-on .la-chevrons-down-up-offset__fx-text-1 { animation: la-chevrons-down-up-offset-fx-text-1 1.05s both; }
.la-chevrons-down-up-offset:hover .la-chevrons-down-up-offset__fx-text-2, .la-chevrons-down-up-offset.la-on .la-chevrons-down-up-offset__fx-text-2 { animation: la-chevrons-down-up-offset-fx-text-2 1.05s both; }
.la-chevrons-down-up-offset:hover .la-chevrons-down-up-offset__fx-text-3, .la-chevrons-down-up-offset.la-on .la-chevrons-down-up-offset__fx-text-3 { animation: la-chevrons-down-up-offset-fx-text-3 1.05s both; }
.la-chevrons-down-up-offset:hover .la-chevrons-down-up-offset__fx-text-4, .la-chevrons-down-up-offset.la-on .la-chevrons-down-up-offset__fx-text-4 { animation: la-chevrons-down-up-offset-fx-text-4 1.05s both; }
@keyframes la-chevrons-down-up-offset-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.1% { transform: translateY(-4.4px); animation-timing-function: steps(1, end); }
  44.76% { transform: translateY(-4.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.1% { transform: translateY(6px); animation-timing-function: steps(1, end); }
  68.57% { transform: translateY(6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-down-up-offset-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.1% { transform: translateY(4.4px); animation-timing-function: steps(1, end); }
  44.76% { transform: translateY(4.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.1% { transform: translateY(-6px); animation-timing-function: steps(1, end); }
  68.57% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-down-up-offset-fx-text {
  0% { opacity: 0; }
  5.71% { opacity: 1; }
  56.86%, 100% { opacity: 0; }
}
@keyframes la-chevrons-down-up-offset-fx-text-1 {
  0% { transform: scaleX(.2); animation-timing-function: steps(1, end); }
  5.71% { transform: scaleX(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.1% { transform: none; animation-timing-function: steps(1, end); }
  44.76% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.67%, 100% { transform: translateY(7.5px) scaleX(.9); }
}
@keyframes la-chevrons-down-up-offset-fx-text-2 {
  0% { transform: scaleX(.2); animation-timing-function: steps(1, end); }
  10.48% { transform: scaleX(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.86% { transform: none; animation-timing-function: steps(1, end); }
  44.76% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.67%, 100% { transform: translateY(2.5px) scaleX(.9); }
}
@keyframes la-chevrons-down-up-offset-fx-text-3 {
  0% { transform: scaleX(.2); animation-timing-function: steps(1, end); }
  5.71% { transform: scaleX(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.1% { transform: none; animation-timing-function: steps(1, end); }
  44.76% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.67%, 100% { transform: translateY(-7.5px) scaleX(.9); }
}
@keyframes la-chevrons-down-up-offset-fx-text-4 {
  0% { transform: scaleX(.2); animation-timing-function: steps(1, end); }
  10.48% { transform: scaleX(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.86% { transform: none; animation-timing-function: steps(1, end); }
  44.76% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.67%, 100% { transform: translateY(-2.5px) scaleX(.9); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-down-up-offset .la-chevrons-down-up-offset__left, .la-chevrons-down-up-offset .la-chevrons-down-up-offset__right, .la-chevrons-down-up-offset .la-chevrons-down-up-offset__fx-text, .la-chevrons-down-up-offset .la-chevrons-down-up-offset__fx-text-1, .la-chevrons-down-up-offset .la-chevrons-down-up-offset__fx-text-2, .la-chevrons-down-up-offset .la-chevrons-down-up-offset__fx-text-3, .la-chevrons-down-up-offset .la-chevrons-down-up-offset__fx-text-4 { animation: none !important; } }
`

export function ChevronsDownUpOffsetIcon({ size = 24, animate, className, ...props }: ChevronsDownUpOffsetIconProps) {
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
      className={`la-chevrons-down-up-offset${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-down-up-offset__right" d="m11 17 5-5 5 5" />
      <path className="la-chevrons-down-up-offset__left" d="m3 7 5 5 5-5" />
      <g className="la-chevrons-down-up-offset__fx-text">
        <path className="la-chevrons-down-up-offset__fx-text-1" d="M4 13.3h5.2" />
        <path className="la-chevrons-down-up-offset__fx-text-2" d="M4 18.3h5.2" />
        <path className="la-chevrons-down-up-offset__fx-text-3" d="M14.8 10.7H20" />
        <path className="la-chevrons-down-up-offset__fx-text-4" d="M14.8 5.7H20" />
      </g>
    </svg>
  )
}

export default ChevronsDownUpOffsetIcon
