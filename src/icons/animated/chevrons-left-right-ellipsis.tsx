import type { SVGProps } from 'react'

export interface ChevronsLeftRightEllipsisIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Show the rest (see chevrons-left-right): the chevrons close in and squeeze the row of dots until it has to stand up
// on end; then they spring apart and each dot unrolls into the line of text it stood for; it rolls up again and the dots lie down.
const css = `
.la-chevrons-left-right-ellipsis .la-chevrons-left-right-ellipsis__fx-text { opacity: 0; }
.la-chevrons-left-right-ellipsis .la-chevrons-left-right-ellipsis__dots { transform-box: view-box; transform-origin: 12px 12px; }
.la-chevrons-left-right-ellipsis .la-chevrons-left-right-ellipsis__fx-text-line { transform-box: fill-box; transform-origin: center; }
.la-chevrons-left-right-ellipsis:hover .la-chevrons-left-right-ellipsis__left, .la-chevrons-left-right-ellipsis.la-on .la-chevrons-left-right-ellipsis__left { animation: la-chevrons-left-right-ellipsis-left 1.05s both; }
.la-chevrons-left-right-ellipsis:hover .la-chevrons-left-right-ellipsis__right, .la-chevrons-left-right-ellipsis.la-on .la-chevrons-left-right-ellipsis__right { animation: la-chevrons-left-right-ellipsis-right 1.05s both; }
.la-chevrons-left-right-ellipsis:hover .la-chevrons-left-right-ellipsis__dots-in, .la-chevrons-left-right-ellipsis.la-on .la-chevrons-left-right-ellipsis__dots-in { animation: la-chevrons-left-right-ellipsis-dots-in 1.05s steps(1, end) both; }
.la-chevrons-left-right-ellipsis:hover .la-chevrons-left-right-ellipsis__dots, .la-chevrons-left-right-ellipsis.la-on .la-chevrons-left-right-ellipsis__dots { animation: la-chevrons-left-right-ellipsis-dots 1.05s both; }
.la-chevrons-left-right-ellipsis:hover .la-chevrons-left-right-ellipsis__fx-text, .la-chevrons-left-right-ellipsis.la-on .la-chevrons-left-right-ellipsis__fx-text { animation: la-chevrons-left-right-ellipsis-fx-text 1.05s steps(1, end) both; }
.la-chevrons-left-right-ellipsis:hover .la-chevrons-left-right-ellipsis__fx-text-line, .la-chevrons-left-right-ellipsis.la-on .la-chevrons-left-right-ellipsis__fx-text-line { animation: la-chevrons-left-right-ellipsis-fx-text-line 1.05s both; }
@keyframes la-chevrons-left-right-ellipsis-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05% { transform: translateX(2.6px); animation-timing-function: steps(1, end); }
  25.71% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: translateX(-0.9px); animation-timing-function: steps(1, end); }
  68.57% { transform: translateX(-0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-left-right-ellipsis-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05% { transform: translateX(-2.6px); animation-timing-function: steps(1, end); }
  25.71% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: translateX(0.9px); animation-timing-function: steps(1, end); }
  68.57% { transform: translateX(0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-left-right-ellipsis-dots-in {
  0% { opacity: 1; }
  25.9% { opacity: 0; }
  80.95%, 100% { opacity: 1; }
}
@keyframes la-chevrons-left-right-ellipsis-dots {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.14% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  80.95% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  96.29%, 100% { transform: none; }
}
@keyframes la-chevrons-left-right-ellipsis-fx-text {
  0% { opacity: 0; }
  25.9% { opacity: 1; }
  80.95%, 100% { opacity: 0; }
}
@keyframes la-chevrons-left-right-ellipsis-fx-text-line {
  0% { transform: scaleX(.3); animation-timing-function: steps(1, end); }
  25.9% { transform: scaleX(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: none; animation-timing-function: steps(1, end); }
  68.57% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.95%, 100% { transform: scaleX(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-left-right-ellipsis .la-chevrons-left-right-ellipsis__left, .la-chevrons-left-right-ellipsis .la-chevrons-left-right-ellipsis__right, .la-chevrons-left-right-ellipsis .la-chevrons-left-right-ellipsis__dots-in, .la-chevrons-left-right-ellipsis .la-chevrons-left-right-ellipsis__dots, .la-chevrons-left-right-ellipsis .la-chevrons-left-right-ellipsis__fx-text, .la-chevrons-left-right-ellipsis .la-chevrons-left-right-ellipsis__fx-text-line { animation: none !important; } }
`

export function ChevronsLeftRightEllipsisIcon({ size = 24, animate, className, ...props }: ChevronsLeftRightEllipsisIconProps) {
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
      className={`la-chevrons-left-right-ellipsis${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-left-right-ellipsis__right" d="m17 7 5 5-5 5" />
      <path className="la-chevrons-left-right-ellipsis__left" d="m7 7-5 5 5 5" />
      <g className="la-chevrons-left-right-ellipsis__dots-in">
        <g className="la-chevrons-left-right-ellipsis__dots">
          <path d="M12 12h.01" />
          <path d="M16 12h.01" />
          <path d="M8 12h.01" />
        </g>
      </g>
      <g className="la-chevrons-left-right-ellipsis__fx-text">
        <path className="la-chevrons-left-right-ellipsis__fx-text-line" d="M9.7 8h4.6" />
        <path className="la-chevrons-left-right-ellipsis__fx-text-line" d="M9.7 12h4.6" />
        <path className="la-chevrons-left-right-ellipsis__fx-text-line" d="M9.7 16h4.6" />
      </g>
    </svg>
  )
}

export default ChevronsLeftRightEllipsisIcon
