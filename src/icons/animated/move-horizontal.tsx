import { type SVGProps } from 'react'

export interface MoveHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Resize handle: the two arrowheads are pulled in close together and turn solid, then
// shoot apart to both sides, stretching the line between them, and open out again.
const css = `
.la-move-horizontal .la-move-horizontal__fx-ink-a, .la-move-horizontal .la-move-horizontal__fx-ink-b { opacity: 0; }
.la-move-horizontal .la-move-horizontal__fx-ink-a { transform-box: view-box; transform-origin: 2px 12px; }
.la-move-horizontal .la-move-horizontal__fx-ink-b { transform-box: view-box; transform-origin: 22px 12px; }
.la-move-horizontal:hover .la-move-horizontal__head-a, .la-move-horizontal.la-on .la-move-horizontal__head-a { animation: la-move-horizontal-head-a 0.72s both; }
.la-move-horizontal:hover .la-move-horizontal__head-b, .la-move-horizontal.la-on .la-move-horizontal__head-b { animation: la-move-horizontal-head-b 0.72s both; }
.la-move-horizontal:hover .la-move-horizontal__shaft, .la-move-horizontal.la-on .la-move-horizontal__shaft { animation: la-move-horizontal-shaft 0.72s both; }
.la-move-horizontal:hover .la-move-horizontal__fx-ink-a, .la-move-horizontal.la-on .la-move-horizontal__fx-ink-a { animation: la-move-horizontal-ink 0.72s both; }
.la-move-horizontal:hover .la-move-horizontal__fx-ink-b, .la-move-horizontal.la-on .la-move-horizontal__fx-ink-b { animation: la-move-horizontal-ink 0.72s both; }
@keyframes la-move-horizontal-head-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { transform: translate(4px, 0px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89%, 100% { transform: none; }
}
@keyframes la-move-horizontal-head-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { transform: translate(-4px, 0px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89%, 100% { transform: none; }
}
@keyframes la-move-horizontal-shaft {
  0% { stroke-dasharray: 0.999 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 38.89% { stroke-dasharray: 0.599 2; stroke-dashoffset: -0.2; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  63.89% { stroke-dasharray: 0.999 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64.58%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-horizontal-ink {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  6.94% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17%, 75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  96.53%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-move-horizontal .la-move-horizontal__head-a, .la-move-horizontal .la-move-horizontal__head-b, .la-move-horizontal .la-move-horizontal__shaft, .la-move-horizontal .la-move-horizontal__fx-ink-a, .la-move-horizontal .la-move-horizontal__fx-ink-b { animation: none !important; } }
`

export function MoveHorizontalIcon({ size = 24, animate, className, ...props }: MoveHorizontalIconProps) {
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
      className={`la-move-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-move-horizontal__shaft" pathLength={1} d="M2 12h20" />
      <g className="la-move-horizontal__head-a">
        <path className="la-move-horizontal__fx-ink-a" fill="currentColor" stroke="none" d="M6 8l-4 4 4 4h.4V8z" />
        <path d="m6 8-4 4 4 4" />
      </g>
      <g className="la-move-horizontal__head-b">
        <path className="la-move-horizontal__fx-ink-b" fill="currentColor" stroke="none" d="M18 8l4 4-4 4h-.4V8z" />
        <path d="m18 8 4 4-4 4" />
      </g>
    </svg>
  )
}

export default MoveHorizontalIcon
