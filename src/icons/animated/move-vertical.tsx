import { type SVGProps } from 'react'

export interface MoveVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Resize handle: the two arrowheads are pulled in close together and turn solid, then
// shoot apart up and down, stretching the line between them, and open out again.
const css = `
.la-move-vertical .la-move-vertical__fx-ink-a, .la-move-vertical .la-move-vertical__fx-ink-b { opacity: 0; }
.la-move-vertical .la-move-vertical__fx-ink-a { transform-box: view-box; transform-origin: 12px 2px; }
.la-move-vertical .la-move-vertical__fx-ink-b { transform-box: view-box; transform-origin: 12px 22px; }
.la-move-vertical:hover .la-move-vertical__head-a, .la-move-vertical.la-on .la-move-vertical__head-a { animation: la-move-vertical-head-a 0.72s both; }
.la-move-vertical:hover .la-move-vertical__head-b, .la-move-vertical.la-on .la-move-vertical__head-b { animation: la-move-vertical-head-b 0.72s both; }
.la-move-vertical:hover .la-move-vertical__shaft, .la-move-vertical.la-on .la-move-vertical__shaft { animation: la-move-vertical-shaft 0.72s both; }
.la-move-vertical:hover .la-move-vertical__fx-ink-a, .la-move-vertical.la-on .la-move-vertical__fx-ink-a { animation: la-move-vertical-ink 0.72s both; }
.la-move-vertical:hover .la-move-vertical__fx-ink-b, .la-move-vertical.la-on .la-move-vertical__fx-ink-b { animation: la-move-vertical-ink 0.72s both; }
@keyframes la-move-vertical-head-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { transform: translate(0px, 4px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89%, 100% { transform: none; }
}
@keyframes la-move-vertical-head-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { transform: translate(0px, -4px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89%, 100% { transform: none; }
}
@keyframes la-move-vertical-shaft {
  0% { stroke-dasharray: 0.999 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { stroke-dasharray: 0.599 2; stroke-dashoffset: -0.2; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89% { stroke-dasharray: 0.999 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64.58%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-vertical-ink {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  6.94% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  96.53%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-move-vertical .la-move-vertical__head-a, .la-move-vertical .la-move-vertical__head-b, .la-move-vertical .la-move-vertical__shaft, .la-move-vertical .la-move-vertical__fx-ink-a, .la-move-vertical .la-move-vertical__fx-ink-b { animation: none !important; } }
`

export function MoveVerticalIcon({ size = 24, animate, className, ...props }: MoveVerticalIconProps) {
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
      className={`la-move-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-move-vertical__shaft" pathLength={1} d="M12 2v20" />
      <g className="la-move-vertical__head-a">
        <path className="la-move-vertical__fx-ink-a" fill="currentColor" stroke="none" d="M8 6l4-4 4 4v.4H8z" />
        <path d="m8 6 4-4 4 4" />
      </g>
      <g className="la-move-vertical__head-b">
        <path className="la-move-vertical__fx-ink-b" fill="currentColor" stroke="none" d="M8 18l4 4 4-4v-.4H8z" />
        <path d="m8 18 4 4 4-4" />
      </g>
    </svg>
  )
}

export default MoveVerticalIcon
