import type { SVGProps } from 'react'

export interface ChevronsRightLeftOffsetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fold away, in two rows (see chevrons-right-left): each chevron backs off and two lines of text run out in front of it,
// then both drive on, one left and one right, squeeze their text against the far side until nothing is left, and come home.
const css = `
.la-chevrons-right-left-offset .la-chevrons-right-left-offset__fx-text { opacity: 0; }
.la-chevrons-right-left-offset .la-chevrons-right-left-offset__fx-text-1, .la-chevrons-right-left-offset .la-chevrons-right-left-offset__fx-text-2 { transform-box: view-box; transform-origin: 3px 8px; }
.la-chevrons-right-left-offset .la-chevrons-right-left-offset__fx-text-3, .la-chevrons-right-left-offset .la-chevrons-right-left-offset__fx-text-4 { transform-box: view-box; transform-origin: 21px 16px; }
.la-chevrons-right-left-offset:hover .la-chevrons-right-left-offset__top, .la-chevrons-right-left-offset.la-on .la-chevrons-right-left-offset__top { animation: la-chevrons-right-left-offset-top 1.05s both; }
.la-chevrons-right-left-offset:hover .la-chevrons-right-left-offset__bottom, .la-chevrons-right-left-offset.la-on .la-chevrons-right-left-offset__bottom { animation: la-chevrons-right-left-offset-bottom 1.05s both; }
.la-chevrons-right-left-offset:hover .la-chevrons-right-left-offset__fx-text, .la-chevrons-right-left-offset.la-on .la-chevrons-right-left-offset__fx-text { animation: la-chevrons-right-left-offset-fx-text 1.05s steps(1, end) both; }
.la-chevrons-right-left-offset:hover .la-chevrons-right-left-offset__fx-text-1, .la-chevrons-right-left-offset.la-on .la-chevrons-right-left-offset__fx-text-1, .la-chevrons-right-left-offset:hover .la-chevrons-right-left-offset__fx-text-3, .la-chevrons-right-left-offset.la-on .la-chevrons-right-left-offset__fx-text-3 { animation: la-chevrons-right-left-offset-fx-text-1 1.05s both; }
.la-chevrons-right-left-offset:hover .la-chevrons-right-left-offset__fx-text-2, .la-chevrons-right-left-offset.la-on .la-chevrons-right-left-offset__fx-text-2, .la-chevrons-right-left-offset:hover .la-chevrons-right-left-offset__fx-text-4, .la-chevrons-right-left-offset.la-on .la-chevrons-right-left-offset__fx-text-4 { animation: la-chevrons-right-left-offset-fx-text-2 1.05s both; }
@keyframes la-chevrons-right-left-offset-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.1% { transform: translateX(4.4px); animation-timing-function: steps(1, end); }
  44.76% { transform: translateX(4.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.1% { transform: translateX(-6px); animation-timing-function: steps(1, end); }
  68.57% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-right-left-offset-bottom {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.1% { transform: translateX(-4.4px); animation-timing-function: steps(1, end); }
  44.76% { transform: translateX(-4.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.1% { transform: translateX(6px); animation-timing-function: steps(1, end); }
  68.57% { transform: translateX(6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-right-left-offset-fx-text {
  0% { opacity: 0; }
  5.71% { opacity: 1; }
  56.86%, 100% { opacity: 0; }
}
@keyframes la-chevrons-right-left-offset-fx-text-1 {
  0% { transform: scaleX(.15); animation-timing-function: steps(1, end); }
  5.71% { transform: scaleX(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.1% { transform: none; animation-timing-function: steps(1, end); }
  44.76% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.67%, 100% { transform: scaleX(.15); }
}
@keyframes la-chevrons-right-left-offset-fx-text-2 {
  0% { transform: scaleX(.15); animation-timing-function: steps(1, end); }
  10.48% { transform: scaleX(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.86% { transform: none; animation-timing-function: steps(1, end); }
  44.76% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.67%, 100% { transform: scaleX(.15); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-right-left-offset .la-chevrons-right-left-offset__top, .la-chevrons-right-left-offset .la-chevrons-right-left-offset__bottom, .la-chevrons-right-left-offset .la-chevrons-right-left-offset__fx-text, .la-chevrons-right-left-offset .la-chevrons-right-left-offset__fx-text-1, .la-chevrons-right-left-offset .la-chevrons-right-left-offset__fx-text-3, .la-chevrons-right-left-offset .la-chevrons-right-left-offset__fx-text-2, .la-chevrons-right-left-offset .la-chevrons-right-left-offset__fx-text-4 { animation: none !important; } }
`

export function ChevronsRightLeftOffsetIcon({ size = 24, animate, className, ...props }: ChevronsRightLeftOffsetIconProps) {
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
      className={`la-chevrons-right-left-offset${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-right-left-offset__top" d="m17 13-5-5 5-5" />
      <path className="la-chevrons-right-left-offset__bottom" d="m7 21 5-5-5-5" />
      <g className="la-chevrons-right-left-offset__fx-text">
        <path className="la-chevrons-right-left-offset__fx-text-1" d="M3.5 4.4h8" />
        <path className="la-chevrons-right-left-offset__fx-text-2" d="M3.5 8.4h8" />
        <path className="la-chevrons-right-left-offset__fx-text-3" d="M20.5 15.6h-8" />
        <path className="la-chevrons-right-left-offset__fx-text-4" d="M20.5 19.6h-8" />
      </g>
    </svg>
  )
}

export default ChevronsRightLeftOffsetIcon
