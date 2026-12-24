import { type SVGProps } from 'react'

export interface MoveDownRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Moved: the arrowhead is pulled all the way back to the tail, loading up solid, then shoots down to the lower
// right corner with the shaft stretching out behind it, and opens out again where it lands.
const css = `
.la-move-down-right .la-move-down-right__fx-ink { opacity: 0; }
.la-move-down-right .la-move-down-right__fx-ink { transform-box: view-box; transform-origin: 19px 19px; }
.la-move-down-right:hover .la-move-down-right__head, .la-move-down-right.la-on .la-move-down-right__head { animation: la-move-down-right-head 0.72s both; }
.la-move-down-right:hover .la-move-down-right__shaft, .la-move-down-right.la-on .la-move-down-right__shaft { animation: la-move-down-right-shaft 0.72s both; }
.la-move-down-right:hover .la-move-down-right__fx-ink, .la-move-down-right.la-on .la-move-down-right__fx-ink { animation: la-move-down-right-ink 0.72s both; }
@keyframes la-move-down-right-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { transform: translate(-9px, -9px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89%, 100% { transform: none; }
}
@keyframes la-move-down-right-shaft {
  0% { stroke-dasharray: .999 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { stroke-dasharray: 0.357 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89% { stroke-dasharray: .999 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64.58%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-down-right-ink {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  6.94% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  96.53%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-move-down-right .la-move-down-right__head, .la-move-down-right .la-move-down-right__shaft, .la-move-down-right .la-move-down-right__fx-ink { animation: none !important; } }
`

export function MoveDownRightIcon({ size = 24, animate, className, ...props }: MoveDownRightIconProps) {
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
      className={`la-move-down-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-move-down-right__shaft" pathLength={1} d="m5 5 14 14" />
      <g className="la-move-down-right__head">
        <path className="la-move-down-right__fx-ink" fill="currentColor" stroke="none" d="M19 13v6h-6l-.4-.4 6-6z" />
        <path d="M19 13v6h-6" />
      </g>
    </svg>
  )
}

export default MoveDownRightIcon
