import { type SVGProps } from 'react'

export interface MoveDiagonalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Resize handle: the two arrowheads are pulled in close together and turn solid, then
// shoot apart to opposite corners, stretching the line between them, and open out again.
const css = `
.la-move-diagonal .la-move-diagonal__fx-ink-a, .la-move-diagonal .la-move-diagonal__fx-ink-b { opacity: 0; }
.la-move-diagonal .la-move-diagonal__fx-ink-a { transform-box: view-box; transform-origin: 5px 19px; }
.la-move-diagonal .la-move-diagonal__fx-ink-b { transform-box: view-box; transform-origin: 19px 5px; }
.la-move-diagonal:hover .la-move-diagonal__head-a, .la-move-diagonal.la-on .la-move-diagonal__head-a { animation: la-move-diagonal-head-a 0.72s both; }
.la-move-diagonal:hover .la-move-diagonal__head-b, .la-move-diagonal.la-on .la-move-diagonal__head-b { animation: la-move-diagonal-head-b 0.72s both; }
.la-move-diagonal:hover .la-move-diagonal__shaft, .la-move-diagonal.la-on .la-move-diagonal__shaft { animation: la-move-diagonal-shaft 0.72s both; }
.la-move-diagonal:hover .la-move-diagonal__fx-ink-a, .la-move-diagonal.la-on .la-move-diagonal__fx-ink-a { animation: la-move-diagonal-ink 0.72s both; }
.la-move-diagonal:hover .la-move-diagonal__fx-ink-b, .la-move-diagonal.la-on .la-move-diagonal__fx-ink-b { animation: la-move-diagonal-ink 0.72s both; }
@keyframes la-move-diagonal-head-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { transform: translate(2.5px, -2.5px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89%, 100% { transform: none; }
}
@keyframes la-move-diagonal-head-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { transform: translate(-2.5px, 2.5px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89%, 100% { transform: none; }
}
@keyframes la-move-diagonal-shaft {
  0% { stroke-dasharray: 0.999 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { stroke-dasharray: 0.642 2; stroke-dashoffset: -0.178; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89% { stroke-dasharray: 0.999 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64.58%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-diagonal-ink {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  6.94% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  96.53%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-move-diagonal .la-move-diagonal__head-a, .la-move-diagonal .la-move-diagonal__head-b, .la-move-diagonal .la-move-diagonal__shaft, .la-move-diagonal .la-move-diagonal__fx-ink-a, .la-move-diagonal .la-move-diagonal__fx-ink-b { animation: none !important; } }
`

export function MoveDiagonalIcon({ size = 24, animate, className, ...props }: MoveDiagonalIconProps) {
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
      className={`la-move-diagonal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-move-diagonal__shaft" pathLength={1} d="M19 5 5 19" />
      <g className="la-move-diagonal__head-a">
        <path className="la-move-diagonal__fx-ink-a" fill="currentColor" stroke="none" d="M11 19H5v-6l.4-.4 6 6z" />
        <path d="M11 19H5v-6" />
      </g>
      <g className="la-move-diagonal__head-b">
        <path className="la-move-diagonal__fx-ink-b" fill="currentColor" stroke="none" d="M13 5h6v6l-.4.4-6-6z" />
        <path d="M13 5h6v6" />
      </g>
    </svg>
  )
}

export default MoveDiagonalIcon
