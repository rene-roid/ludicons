import { type SVGProps } from 'react'

export interface MoveUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Moved: the arrowhead is pulled all the way back to the tail, loading up solid, then shoots up to the top with
// the shaft stretching out behind it, and opens out again where it lands.
const css = `
.la-move-up .la-move-up__fx-ink { opacity: 0; }
.la-move-up .la-move-up__fx-ink { transform-box: view-box; transform-origin: 12px 2px; }
.la-move-up:hover .la-move-up__head, .la-move-up.la-on .la-move-up__head { animation: la-move-up-head 0.72s both; }
.la-move-up:hover .la-move-up__shaft, .la-move-up.la-on .la-move-up__shaft { animation: la-move-up-shaft 0.72s both; }
.la-move-up:hover .la-move-up__fx-ink, .la-move-up.la-on .la-move-up__fx-ink { animation: la-move-up-ink 0.72s both; }
@keyframes la-move-up-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { transform: translate(0px, 14px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89%, 100% { transform: none; }
}
@keyframes la-move-up-shaft {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.7; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64.58%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-up-ink {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  6.94% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  96.53%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-move-up .la-move-up__head, .la-move-up .la-move-up__shaft, .la-move-up .la-move-up__fx-ink { animation: none !important; } }
`

export function MoveUpIcon({ size = 24, animate, className, ...props }: MoveUpIconProps) {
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
      className={`la-move-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-move-up__shaft" pathLength={1} d="M12 2v20" />
      <g className="la-move-up__head">
        <path className="la-move-up__fx-ink" fill="currentColor" stroke="none" d="M8 6l4-4 4 4v.4H8z" />
        <path d="m8 6 4-4 4 4" />
      </g>
    </svg>
  )
}

export default MoveUpIcon
