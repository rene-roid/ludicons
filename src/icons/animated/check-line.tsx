import { type SVGProps } from 'react'

export interface CheckLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed off: the tick is drawn back like a pen and flicked out again in one go, and the line under it, which had
// pulled in, is struck across after it.
const css = `
.la-check-line .la-check-line__tick { transform-box: view-box; transform-origin: 9px 15px; }
.la-check-line:hover .la-check-line__long, .la-check-line.la-on .la-check-line__long { animation: la-check-line-long 0.9s both; }
.la-check-line:hover .la-check-line__tick, .la-check-line.la-on .la-check-line__tick { animation: la-check-line-tick 0.9s both; }
.la-check-line:hover .la-check-line__line, .la-check-line.la-on .la-check-line__line { animation: la-check-line-line 0.9s both; }
@keyframes la-check-line-long {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.33%, 27.78% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.62; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  48.89%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-check-line-tick {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.33%, 27.78% { transform: translate(-0.4px, 1.6px) rotate(4deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  47.78% { transform: translate(0.6px, -1.4px) rotate(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.33%, 100% { transform: none; }
}
@keyframes la-check-line-line {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.56%, 44.44% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.68; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-check-line .la-check-line__long, .la-check-line .la-check-line__tick, .la-check-line .la-check-line__line { animation: none !important; } }
`

export function CheckLineIcon({ size = 24, animate, className, ...props }: CheckLineIconProps) {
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
      className={`la-check-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-check-line__line" pathLength={1} d="M21 19H3" />
      <g className="la-check-line__tick">
        <path className="la-check-line__long" pathLength={1} d="M20 4 9 15" />
        <path d="m9 15-5-5" />
      </g>
    </svg>
  )
}

export default CheckLineIcon
