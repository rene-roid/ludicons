import { type SVGProps } from 'react'

export interface DiagramFlowHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Passed on: the first box fills up, sends a ball down each branch at the same time, and both boxes at the end fill up
// as it reaches them; then they clear again.
const css = `
.la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-src, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-top, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-low { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-up { offset-path: path('M5 12h3.5A3.5 3.5 0 0 0 12 8.5 3.5 3.5 0 0 1 15.5 5H19'); offset-rotate: 0deg; opacity: 0; }
.la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-down { offset-path: path('M5 12h3.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 0 3.5 3.5H19'); offset-rotate: 0deg; opacity: 0; }
.la-diagram-flow-horizontal:hover .la-diagram-flow-horizontal__fx-src, .la-diagram-flow-horizontal.la-on .la-diagram-flow-horizontal__fx-src { animation: la-diagram-flow-horizontal-fx-src 1.05s both; }
.la-diagram-flow-horizontal:hover .la-diagram-flow-horizontal__fx-up, .la-diagram-flow-horizontal.la-on .la-diagram-flow-horizontal__fx-up { animation: la-diagram-flow-horizontal-fx-up 1.05s both; }
.la-diagram-flow-horizontal:hover .la-diagram-flow-horizontal__fx-down, .la-diagram-flow-horizontal.la-on .la-diagram-flow-horizontal__fx-down { animation: la-diagram-flow-horizontal-fx-up 1.05s both; }
.la-diagram-flow-horizontal:hover .la-diagram-flow-horizontal__fx-top, .la-diagram-flow-horizontal.la-on .la-diagram-flow-horizontal__fx-top { animation: la-diagram-flow-horizontal-fx-top 1.05s both; }
.la-diagram-flow-horizontal:hover .la-diagram-flow-horizontal__fx-low, .la-diagram-flow-horizontal.la-on .la-diagram-flow-horizontal__fx-low { animation: la-diagram-flow-horizontal-fx-top 1.05s both; }
@keyframes la-diagram-flow-horizontal-fx-src {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  13.33%, 24.76% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.67%, 100% { transform: scale(0); }
}
@keyframes la-diagram-flow-horizontal-fx-up {
  0% { opacity: 0; offset-distance: 0%; animation-timing-function: steps(1, end); }
  12.38% { opacity: 1; offset-distance: 0%; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  49.52% { opacity: 1; offset-distance: 100%; animation-timing-function: steps(1, end); }
  64.76%, 100% { opacity: 0; offset-distance: 100%; }
}
@keyframes la-diagram-flow-horizontal-fx-top {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  42.86% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  56.19%, 70.48% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.38%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-src, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-up, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-down, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-top, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-low { animation: none !important; } }
`

export function DiagramFlowHorizontalIcon({ size = 24, animate, className, ...props }: DiagramFlowHorizontalIconProps) {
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
      className={`la-diagram-flow-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M8 12h.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 0 3.5 3.5h.5" />
      <path d="M8.5 12A3.5 3.5 0 0 0 12 8.5 3.5 3.5 0 0 1 15.5 5h.5" />
      <rect x="16" y="16" width="6" height="6" rx="1" />
      <rect x="16" y="2" width="6" height="6" rx="1" />
      <rect x="2" y="9" width="6" height="6" rx="1" />
      <g fill="currentColor" stroke="none">
        <circle className="la-diagram-flow-horizontal__fx-up" r="2.4" />
        <circle className="la-diagram-flow-horizontal__fx-down" r="2.4" />
        <rect className="la-diagram-flow-horizontal__fx-src" x="2.4" y="9.4" width="5.2" height="5.2" />
        <rect className="la-diagram-flow-horizontal__fx-top" x="16.4" y="2.4" width="5.2" height="5.2" />
        <rect className="la-diagram-flow-horizontal__fx-low" x="16.4" y="16.4" width="5.2" height="5.2" />
      </g>
    </svg>
  )
}

export default DiagramFlowHorizontalIcon
