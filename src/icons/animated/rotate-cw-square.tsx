import { type SVGProps } from 'react'

export interface RotateCwSquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned clockwise: the arrow draws back a little, then runs once all the way round the square, with the line
// following it like a belt, and comes to rest at the top. The line is a stand-in for the whole square, cut into
// the same pieces by dash.
const css = `
.la-rotate-cw-square .la-rotate-cw-square__head { transform-box: view-box; transform-origin: 12px 5px; offset-path: path('M9 5H18a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2H12'); offset-anchor: 12px 5px; offset-rotate: auto 0deg; offset-distance: 3px; }
.la-rotate-cw-square .la-rotate-cw-square__fx-belt { opacity: 0; }
.la-rotate-cw-square .la-rotate-cw-square__fit { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-square:hover .la-rotate-cw-square__fit, .la-rotate-cw-square.la-on .la-rotate-cw-square__fit { animation: la-rotate-cw-square-fit 0.95s both; }
.la-rotate-cw-square:hover .la-rotate-cw-square__head, .la-rotate-cw-square.la-on .la-rotate-cw-square__head { animation: la-rotate-cw-square-head 0.95s both; }
.la-rotate-cw-square:hover .la-rotate-cw-square__fx-belt, .la-rotate-cw-square.la-on .la-rotate-cw-square__fx-belt { animation: la-rotate-cw-square-fx-belt 0.95s both; }
.la-rotate-cw-square:hover .la-rotate-cw-square__line, .la-rotate-cw-square.la-on .la-rotate-cw-square__line { animation: la-rotate-cw-square-line 0.95s both; }
@keyframes la-rotate-cw-square-fit {
  0%, 3.58% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.05%, 67.37% { transform: scale(.92); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@keyframes la-rotate-cw-square-head {
  0%, 3.58% { offset-distance: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.95%, 21.05% { offset-distance: 0px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94.74%, 100% { offset-distance: 61.566px; }
}
@keyframes la-rotate-cw-square-fx-belt {
  0% { opacity: 0; stroke-dasharray: 38.425 4 12.142 4; stroke-dashoffset: -7; animation-timing-function: steps(1, end); }
  3.37%, 3.58% { opacity: 1; stroke-dasharray: 38.425 4 12.142 4; stroke-dashoffset: -7; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.95%, 21.05% { opacity: 1; stroke-dasharray: 38.425 4 12.142 4; stroke-dashoffset: -4; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94.74% { opacity: 1; stroke-dasharray: 38.425 4 12.142 4; stroke-dashoffset: -65.566; animation-timing-function: steps(1, end); }
  95.79%, 100% { opacity: 0; stroke-dasharray: 38.425 4 12.142 4; stroke-dashoffset: -65.566; }
}
@keyframes la-rotate-cw-square-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.37% { opacity: 0; animation-timing-function: steps(1, end); }
  95.79%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-rotate-cw-square .la-rotate-cw-square__fit, .la-rotate-cw-square .la-rotate-cw-square__head, .la-rotate-cw-square .la-rotate-cw-square__fx-belt, .la-rotate-cw-square .la-rotate-cw-square__line { animation: none !important; } }
`

export function RotateCwSquareIcon({ size = 24, animate, className, ...props }: RotateCwSquareIconProps) {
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
      className={`la-rotate-cw-square${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-rotate-cw-square__fit">
        <path className="la-rotate-cw-square__line" d="M12 5H6a2 2 0 0 0-2 2v3" />
        <path className="la-rotate-cw-square__line" d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
        <path className="la-rotate-cw-square__head" d="m9 8 3-3-3-3" />
        <path className="la-rotate-cw-square__fx-belt" pathLength={58.566} d="M9 5H18a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2H9" />
      </g>
    </svg>
  )
}

export default RotateCwSquareIcon
