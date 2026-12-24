import { type SVGProps } from 'react'

export interface MoveDownLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Moved: the arrowhead is pulled all the way back to the tail, loading up solid, then shoots down to the lower
// left corner with the shaft stretching out behind it, and opens out again where it lands.
const css = `
.la-move-down-left .la-move-down-left__fx-ink { opacity: 0; }
.la-move-down-left .la-move-down-left__fx-ink { transform-box: view-box; transform-origin: 5px 19px; }
.la-move-down-left:hover .la-move-down-left__head, .la-move-down-left.la-on .la-move-down-left__head { animation: la-move-down-left-head 0.72s both; }
.la-move-down-left:hover .la-move-down-left__shaft, .la-move-down-left.la-on .la-move-down-left__shaft { animation: la-move-down-left-shaft 0.72s both; }
.la-move-down-left:hover .la-move-down-left__fx-ink, .la-move-down-left.la-on .la-move-down-left__fx-ink { animation: la-move-down-left-ink 0.72s both; }
@keyframes la-move-down-left-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { transform: translate(9px, -9px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89%, 100% { transform: none; }
}
@keyframes la-move-down-left-shaft {
  0% { stroke-dasharray: .999 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { stroke-dasharray: 0.357 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89% { stroke-dasharray: .999 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64.58%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-down-left-ink {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  6.94% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  96.53%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-move-down-left .la-move-down-left__head, .la-move-down-left .la-move-down-left__shaft, .la-move-down-left .la-move-down-left__fx-ink { animation: none !important; } }
`

export function MoveDownLeftIcon({ size = 24, animate, className, ...props }: MoveDownLeftIconProps) {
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
      className={`la-move-down-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-move-down-left__shaft" pathLength={1} d="M19 5 5 19" />
      <g className="la-move-down-left__head">
        <path className="la-move-down-left__fx-ink" fill="currentColor" stroke="none" d="M11 19H5v-6l.4-.4 6 6z" />
        <path d="M11 19H5v-6" />
      </g>
    </svg>
  )
}

export default MoveDownLeftIcon
