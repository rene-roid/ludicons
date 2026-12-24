import { type SVGProps } from 'react'

export interface MoveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drag: the four arrowheads are pulled in until they lock together into one tight diamond round the cross; it
// is dragged up into the corner, and on the way back to the middle all four shoot out again.
const css = `
.la-move:hover .la-move__drag, .la-move.la-on .la-move__drag { animation: la-move-drag 0.82s both; }
.la-move:hover .la-move__down, .la-move.la-on .la-move__down { animation: la-move-down 0.82s both; }
.la-move:hover .la-move__right, .la-move.la-on .la-move__right { animation: la-move-right 0.82s both; }
.la-move:hover .la-move__left, .la-move.la-on .la-move__left { animation: la-move-left 0.82s both; }
.la-move:hover .la-move__up, .la-move.la-on .la-move__up { animation: la-move-up 0.82s both; }
.la-move:hover .la-move__shaft, .la-move.la-on .la-move__shaft { animation: la-move-shaft 0.82s both; }
@keyframes la-move-drag {
  0% { transform: none; animation-timing-function: linear; }
  28.05% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.56%, 58.54% { transform: translate(3.5px, -3.5px); animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  90.24%, 100% { transform: none; }
}
@keyframes la-move-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.39%, 65.85% { transform: translate(0px, -4px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  92.68%, 100% { transform: none; }
}
@keyframes la-move-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.39%, 65.85% { transform: translate(-4px, 0px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  92.68%, 100% { transform: none; }
}
@keyframes la-move-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.39%, 65.85% { transform: translate(4px, 0px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  92.68%, 100% { transform: none; }
}
@keyframes la-move-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.39%, 65.85% { transform: translate(0px, 4px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  92.68%, 100% { transform: none; }
}
@keyframes la-move-shaft {
  0% { stroke-dasharray: 0.999 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.39%, 65.85% { stroke-dasharray: 0.599 2; stroke-dashoffset: -0.2; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  92.68% { stroke-dasharray: 0.999 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  93.29%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-move .la-move__drag, .la-move .la-move__down, .la-move .la-move__right, .la-move .la-move__left, .la-move .la-move__up, .la-move .la-move__shaft { animation: none !important; } }
`

export function MoveIcon({ size = 24, animate, className, ...props }: MoveIconProps) {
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
      className={`la-move${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-move__drag">
        <path className="la-move__shaft" pathLength={1} d="M12 2v20" />
        <path className="la-move__shaft" pathLength={1} d="M2 12h20" />
        <path className="la-move__down" d="m15 19-3 3-3-3" />
        <path className="la-move__right" d="m19 9 3 3-3 3" />
        <path className="la-move__left" d="m5 9-3 3 3 3" />
        <path className="la-move__up" d="m9 5 3-3 3 3" />
      </g>
    </svg>
  )
}

export default MoveIcon
