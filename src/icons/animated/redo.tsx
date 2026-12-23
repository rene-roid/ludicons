import type { SVGProps } from 'react'

export interface RedoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Redone: the arrow is drawn back over its arc like a bent spring, let go, and leaps over the arc again, its line stretching out
// behind it; it lands with a jolt down along its own direction and eases home.
const css = `
.la-redo__head { transform-box: view-box; transform-origin: 0 0; offset-anchor: 21px 13px; offset-rotate: auto -41.989deg; }
.la-redo:hover .la-redo__fig, .la-redo.la-on .la-redo__fig { animation: la-redo-jolt 1s both; }
.la-redo:hover .la-redo__line, .la-redo.la-on .la-redo__line { animation: la-redo-line 1s both; }
.la-redo:hover .la-redo__head, .la-redo.la-on .la-redo__head { animation: la-redo-leap 1s both; }
@keyframes la-redo-jolt {
  0%, 58% { transform: none; animation-timing-function: ease-out; }
  65% { transform: translate(1.5px, 1.5px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-redo-line {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: ease-in-out; }
  30%, 38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.567; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  60% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: steps(1, end); }
  60.1%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-redo-leap {
  0% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 100%; animation-timing-function: ease-in-out; }
  30%, 38% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 48%; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  60%, 100% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 100%; }
}
@media (prefers-reduced-motion: reduce) { .la-redo .la-redo__fig, .la-redo .la-redo__line, .la-redo .la-redo__head { animation: none !important; } }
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
    </svg>
  )
}

export default RedoIcon
