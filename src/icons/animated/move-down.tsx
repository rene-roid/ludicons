import { type SVGProps } from 'react'

export interface MoveDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Moved: the arrowhead is pulled all the way back to the tail, loading up solid, then shoots down to the bottom
// with the shaft stretching out behind it, and opens out again where it lands.
const css = `
.la-move-down .la-move-down__fx-ink { opacity: 0; }
.la-move-down .la-move-down__fx-ink { transform-box: view-box; transform-origin: 12px 22px; }
.la-move-down:hover .la-move-down__head, .la-move-down.la-on .la-move-down__head { animation: la-move-down-head 0.72s both; }
.la-move-down:hover .la-move-down__shaft, .la-move-down.la-on .la-move-down__shaft { animation: la-move-down-shaft 0.72s both; }
.la-move-down:hover .la-move-down__fx-ink, .la-move-down.la-on .la-move-down__fx-ink { animation: la-move-down-ink 0.72s both; }
@keyframes la-move-down-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { transform: translate(0px, -14px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89%, 100% { transform: none; }
}
@keyframes la-move-down-shaft {
  0% { stroke-dasharray: .999 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { stroke-dasharray: 0.3 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89% { stroke-dasharray: .999 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64.58%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-down-ink {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  6.94% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  96.53%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-move-down .la-move-down__head, .la-move-down .la-move-down__shaft, .la-move-down .la-move-down__fx-ink { animation: none !important; } }
`

export function MoveDownIcon({ size = 24, animate, className, ...props }: MoveDownIconProps) {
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
      className={`la-move-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-move-down__shaft" pathLength={1} d="M12 2v20" />
      <g className="la-move-down__head">
        <path className="la-move-down__fx-ink" fill="currentColor" stroke="none" d="M8 18l4 4 4-4v-.4H8z" />
        <path d="m8 18 4 4 4-4" />
      </g>
    </svg>
  )
}

export default MoveDownIcon
