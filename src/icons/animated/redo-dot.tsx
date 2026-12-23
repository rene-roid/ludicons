import type { SVGProps } from 'react'

export interface RedoDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Redone: the arrow is drawn back over its arc, let go, and springs over the dot again; it lands with a jolt that pops the dot
// off the ground, and everything eases home.
const css = `
.la-redo-dot__head { transform-box: view-box; transform-origin: 0 0; offset-anchor: 21px 13px; offset-rotate: auto -41.989deg; }
.la-redo-dot:hover .la-redo-dot__fig, .la-redo-dot.la-on .la-redo-dot__fig { animation: la-redo-dot-jolt 1s both; }
.la-redo-dot:hover .la-redo-dot__line, .la-redo-dot.la-on .la-redo-dot__line { animation: la-redo-dot-line 1s both; }
.la-redo-dot:hover .la-redo-dot__head, .la-redo-dot.la-on .la-redo-dot__head { animation: la-redo-dot-leap 1s both; }
.la-redo-dot:hover .la-redo-dot__dot, .la-redo-dot.la-on .la-redo-dot__dot { animation: la-redo-dot-pop 1s both; }
@keyframes la-redo-dot-jolt {
  0%, 58% { transform: none; animation-timing-function: ease-out; }
  65% { transform: translate(1.5px, 1.5px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-redo-dot-line {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: ease-in-out; }
  30%, 38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.567; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  60% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: steps(1, end); }
  60.1%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-redo-dot-leap {
  0% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 100%; animation-timing-function: ease-in-out; }
  30%, 38% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 48%; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  60%, 100% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 100%; }
}
@keyframes la-redo-dot-pop {
  0%, 58% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  72% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-redo-dot .la-redo-dot__fig, .la-redo-dot .la-redo-dot__line, .la-redo-dot .la-redo-dot__head, .la-redo-dot .la-redo-dot__dot { animation: none !important; } }
`

export function RedoDotIcon({ size = 24, animate, className, ...props }: RedoDotIconProps) {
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
      className={`la-redo-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-redo-dot__dot" cx="12" cy="17" r="1" />
      <g className="la-redo-dot__fig">
        <path className="la-redo-dot__head" d="M21 7v6h-6" />
        <path className="la-redo-dot__line" pathLength={1} d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" />
      </g>
    </svg>
  )
}

export default RedoDotIcon
