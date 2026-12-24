import type { SVGProps } from 'react'

export interface UndoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taken back: while the arrow is drawn back over its arc, somebody scribbles under it; then the arrow is let go,
// leaps back over the arc and the whole scribble is swallowed again, last stroke first, as if it had never been
// written.
const css = `
.la-undo .la-undo__head { transform-box: view-box; transform-origin: 0 0; offset-anchor: 3px 13px; offset-rotate: auto -138.011deg; }
.la-undo .la-undo__fx-ink { opacity: 0; }
.la-undo:hover .la-undo__fig, .la-undo.la-on .la-undo__fig { animation: la-undo-fig 1.12s both; }
.la-undo:hover .la-undo__line, .la-undo.la-on .la-undo__line { animation: la-undo-line 1.12s both; }
.la-undo:hover .la-undo__head, .la-undo.la-on .la-undo__head { animation: la-undo-head 1.12s both; }
.la-undo:hover .la-undo__fx-ink, .la-undo.la-on .la-undo__fx-ink { animation: la-undo-ink 1.12s both; }
@keyframes la-undo-fig {
  0%, 62.5% { transform: none; animation-timing-function: ease-out; }
  70.54% { transform: translate(-1.5px, 1.5px); animation-timing-function: ease-in-out; }
  91.07%, 100% { transform: none; }
}
@keyframes la-undo-line {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: ease-in-out; }
  35.71%, 44.64% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.567; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  64.29% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: steps(1, end); }
  64.38%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-undo-head {
  0% { offset-path: path('M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13'); offset-distance: 100%; animation-timing-function: ease-in-out; }
  35.71%, 44.64% { offset-path: path('M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13'); offset-distance: 48%; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  64.29%, 100% { offset-path: path('M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13'); offset-distance: 100%; }
}
@keyframes la-undo-ink {
  0% { opacity: 0; stroke-dasharray: .02 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4.46% { opacity: 1; stroke-dasharray: .02 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  37.5%, 49.11% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  75.89% { opacity: 1; stroke-dasharray: .02 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  75.98%, 100% { opacity: 0; stroke-dasharray: .02 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-undo .la-undo__fig, .la-undo .la-undo__line, .la-undo .la-undo__head, .la-undo .la-undo__fx-ink { animation: none !important; } }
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
      <path className="la-undo__fx-ink" pathLength={1} d="M5 20.4c1.8-3.4 3.6-5.2 4.6-4.5 1.3.9-2.1 4.6-.6 5 1.6.4 3.6-5 5.2-4.4 1.4.6-1.7 3.9-.3 4.3 1 .3 1.8-1.4 3.4-1.6" />
    </svg>
  )
}

export default UndoIcon
