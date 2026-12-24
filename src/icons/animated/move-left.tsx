import { type SVGProps } from 'react'

export interface MoveLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Moved: the arrowhead is pulled all the way back to the tail, loading up solid, then shoots out to the left
// with the shaft stretching out behind it, and opens out again where it lands.
const css = `
.la-move-left .la-move-left__fx-ink { opacity: 0; }
.la-move-left .la-move-left__fx-ink { transform-box: view-box; transform-origin: 2px 12px; }
.la-move-left:hover .la-move-left__head, .la-move-left.la-on .la-move-left__head { animation: la-move-left-head 0.72s both; }
.la-move-left:hover .la-move-left__shaft, .la-move-left.la-on .la-move-left__shaft { animation: la-move-left-shaft 0.72s both; }
.la-move-left:hover .la-move-left__fx-ink, .la-move-left.la-on .la-move-left__fx-ink { animation: la-move-left-ink 0.72s both; }
@keyframes la-move-left-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { transform: translate(14px, 0px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89%, 100% { transform: none; }
}
@keyframes la-move-left-shaft {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.7; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64.58%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-left-ink {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  6.94% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  96.53%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-move-left .la-move-left__head, .la-move-left .la-move-left__shaft, .la-move-left .la-move-left__fx-ink { animation: none !important; } }
`

export function MoveLeftIcon({ size = 24, animate, className, ...props }: MoveLeftIconProps) {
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
      className={`la-move-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-move-left__shaft" pathLength={1} d="M2 12h20" />
      <g className="la-move-left__head">
        <path className="la-move-left__fx-ink" fill="currentColor" stroke="none" d="M6 8l-4 4 4 4h.4V8z" />
        <path d="m6 8-4 4 4 4" />
      </g>
    </svg>
  )
}

export default MoveLeftIcon
