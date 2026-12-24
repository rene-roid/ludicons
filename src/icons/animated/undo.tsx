import { type SVGProps } from 'react'

export interface UndoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Take it back: the arrow is drawn back over its arc, let go, leaps over it again a little past its place and eases
// home. The other half of redo.
const css = `
.la-undo .la-undo__head { transform-box: view-box; transform-origin: 0 0; offset-anchor: 3px 13px; offset-rotate: auto -138.013deg; }
.la-undo:hover .la-undo__fig, .la-undo.la-on .la-undo__fig { animation: la-undo-fig 0.9s both; }
.la-undo:hover .la-undo__line, .la-undo.la-on .la-undo__line { animation: la-undo-line 0.9s both; }
.la-undo:hover .la-undo__head, .la-undo.la-on .la-undo__head { animation: la-undo-head 0.9s both; }
@keyframes la-undo-fig {
  0%, 47.78% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  58.89% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56%, 100% { transform: none; }
}
@keyframes la-undo-line {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26.67%, 31.11% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.567; animation-timing-function: cubic-bezier(.6, 0, .7, .8); }
  50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  62.22%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-undo-head {
  0% { offset-path: path('M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13'); offset-distance: 100%; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26.67%, 31.11% { offset-path: path('M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13'); offset-distance: 48%; animation-timing-function: cubic-bezier(.6, 0, .7, .8); }
  50%, 100% { offset-path: path('M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13'); offset-distance: 100%; }
}
@media (prefers-reduced-motion: reduce) { .la-undo .la-undo__fig, .la-undo .la-undo__line, .la-undo .la-undo__head { animation: none !important; } }
`

export function UndoIcon({ size = 24, animate, className, ...props }: UndoIconProps) {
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
      className={`la-undo${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-undo__fig">
        <path className="la-undo__head" d="M3 7v6h6" />
        <path className="la-undo__line" pathLength={1} d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
      </g>
    </svg>
  )
}

export default UndoIcon
