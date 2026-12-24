import type { SVGProps } from 'react'

export interface BoxDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Made real (like book-dashed): the dashes stretch along the edges until they join and the placeholder is a
// finished box for a moment; then they draw back to their places. Each gap is bridged from both ends at once.
const css = `
.la-box-dashed .la-box-dashed__fx-seam { opacity: 0; }
.la-box-dashed:hover .la-box-dashed__fx-seam, .la-box-dashed.la-on .la-box-dashed__fx-seam { animation: la-box-dashed-seam 1s both; }
.la-box-dashed:hover .la-box-dashed__box, .la-box-dashed.la-on .la-box-dashed__box { animation: la-box-dashed-box 1s both; }
@keyframes la-box-dashed-seam {
  0% { opacity: 0; stroke-dasharray: 0 1 0 2; animation-timing-function: steps(1, end); }
  1% { opacity: 1; stroke-dasharray: 0 1 0 2; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  33%, 56% { opacity: 1; stroke-dasharray: .5 0 .5 2; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  95% { opacity: 1; stroke-dasharray: 0 1 0 2; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; stroke-dasharray: 0 1 0 2; }
}
@keyframes la-box-dashed-box {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.5% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-box-dashed .la-box-dashed__fx-seam, .la-box-dashed .la-box-dashed__box { animation: none !important; } }
`

export function BoxDashedIcon({ size = 24, animate, className, ...props }: BoxDashedIconProps) {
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
      className={`la-box-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-box-dashed__box">
        <path d="M12 12v3" />
        <path d="M12 22v-3" />
        <path d="m18.268 18.732 1.732-1a2 2 0 0 0 1-1.733V14" />
        <path d="M20.7 7 18 8.552" />
        <path d="M21 10V8a2 2 0 0 0-1-1.73l-1.732-1" />
        <path d="M3 10V8a2 2 0 0 1 1-1.73l1.732-1" />
        <path d="M3.3 7 6 8.552" />
        <path d="m5.732 18.732-1.732-1A2 2 0 0 1 3 16v-2" />
        <path d="m9.268 20.732 1.732 1a2 2 0 0 0 2-.002l1.732-.998" />
        <path d="m9.268 3.27 1.732-1a2 2 0 0 1 2 0l1.732 1" />
        <path d="m9.468 10.54 2.533 1.462 2.533-1.463" />
        <path className="la-box-dashed__fx-seam" pathLength={1} d="M3 14v-4" />
        <path className="la-box-dashed__fx-seam" pathLength={1} d="M21 10v4" />
        <path className="la-box-dashed__fx-seam" pathLength={1} d="m5.732 5.27 3.536-2" />
        <path className="la-box-dashed__fx-seam" pathLength={1} d="m14.732 3.27 3.536 2" />
        <path className="la-box-dashed__fx-seam" pathLength={1} d="m5.732 18.732 3.536 2" />
        <path className="la-box-dashed__fx-seam" pathLength={1} d="m14.732 20.73 3.536-1.998" />
        <path className="la-box-dashed__fx-seam" pathLength={1} d="M12 15v4" />
        <path className="la-box-dashed__fx-seam" pathLength={1} d="m6 8.552 3.468 1.988" />
        <path className="la-box-dashed__fx-seam" pathLength={1} d="M14.534 10.539 18 8.552" />
      </g>
    </svg>
  )
}

export default BoxDashedIcon
