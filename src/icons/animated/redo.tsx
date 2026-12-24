import type { SVGProps } from 'react'

export interface RedoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Do it again: the arrow is drawn back over its arc, let go, and as it leaps over it again the scribble that undo
// swallowed is put back, the whole line of it written out in one go behind the arrow; it stays for a beat and then
// runs off along itself. The other half of undo.
const css = `
.la-redo .la-redo__head { transform-box: view-box; transform-origin: 0 0; offset-anchor: 21px 13px; offset-rotate: auto -41.987deg; }
.la-redo .la-redo__fx-ink { opacity: 0; }
.la-redo:hover .la-redo__fig, .la-redo.la-on .la-redo__fig { animation: la-redo-fig 1.18s both; }
.la-redo:hover .la-redo__line, .la-redo.la-on .la-redo__line { animation: la-redo-line 1.18s both; }
.la-redo:hover .la-redo__head, .la-redo.la-on .la-redo__head { animation: la-redo-head 1.18s both; }
.la-redo:hover .la-redo__fx-ink, .la-redo.la-on .la-redo__fx-ink { animation: la-redo-show-ink 1.18s both; }
@keyframes la-redo-fig {
  0% { transform: none; animation-timing-function: linear; }
  59.322% { transform: none; animation-timing-function: ease-out; }
  66.102% { transform: translate(1px, 1px); animation-timing-function: ease-in-out; }
  84.746%, 100% { transform: none; }
}
@keyframes la-redo-line {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: ease-in-out; }
  32.203% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.567; animation-timing-function: linear; }
  40.678% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.567; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  60.169% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: steps(1, end); }
  60.254%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-redo-head {
  0% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 100%; animation-timing-function: ease-in-out; }
  32.203% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 48%; animation-timing-function: linear; }
  40.678% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 48%; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  60.169%, 100% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 100%; }
}
@keyframes la-redo-show-ink {
  0% { opacity: 0; stroke-dasharray: 0.02 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  44.915% { opacity: 1; stroke-dasharray: 0.02 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  66.102% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  78.814% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  94.915% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; }
}
@media (prefers-reduced-motion: reduce) { .la-redo .la-redo__fig, .la-redo .la-redo__line, .la-redo .la-redo__head, .la-redo .la-redo__fx-ink { animation: none !important; } }
`

export function RedoIcon({ size = 24, animate, className, ...props }: RedoIconProps) {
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
      className={`la-redo${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-redo__fig">
        <path className="la-redo__head" d="M21 7v6h-6" />
        <path className="la-redo__line" pathLength={1} d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" />
      </g>
      <path className="la-redo__fx-ink" pathLength={1} d="M6.8 21c1.8-3.4 3.6-5.2 4.6-4.5 1.3.9-2.1 4.6-.6 5 1.6.4 3.6-5 5.2-4.4 1.4.6-1.7 3.9-.3 4.3 1 .3 1.8-1.4 3.4-1.6" />
    </svg>
  )
}

export default RedoIcon
