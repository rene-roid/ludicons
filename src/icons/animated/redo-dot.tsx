import { type SVGProps } from 'react'

export interface RedoDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Do it again: the arrow is drawn back over its arc, let go, and leaps over the dot, which swells as the arrow
// passes and settles again. The other half of undo-dot.
const css = `
.la-redo-dot .la-redo-dot__head { transform-box: view-box; transform-origin: 0 0; offset-anchor: 21px 13px; offset-rotate: auto -41.987deg; }
.la-redo-dot .la-redo-dot__dot { transform-box: view-box; transform-origin: 12px 17px; }
.la-redo-dot:hover .la-redo-dot__fig, .la-redo-dot.la-on .la-redo-dot__fig { animation: la-redo-dot-fig 0.9s both; }
.la-redo-dot:hover .la-redo-dot__line, .la-redo-dot.la-on .la-redo-dot__line { animation: la-redo-dot-line 0.9s both; }
.la-redo-dot:hover .la-redo-dot__head, .la-redo-dot.la-on .la-redo-dot__head { animation: la-redo-dot-head 0.9s both; }
.la-redo-dot:hover .la-redo-dot__dot, .la-redo-dot.la-on .la-redo-dot__dot { animation: la-redo-dot-dot 0.9s both; }
@keyframes la-redo-dot-fig {
  0%, 47.78% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  58.89% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56%, 100% { transform: none; }
}
@keyframes la-redo-dot-line {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26.67%, 31.11% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.567; animation-timing-function: cubic-bezier(.6, 0, .7, .8); }
  50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  62.22%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-redo-dot-head {
  0% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 100%; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26.67%, 31.11% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 48%; animation-timing-function: cubic-bezier(.6, 0, .7, .8); }
  50%, 100% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 100%; }
}
@keyframes la-redo-dot-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67%, 32.22% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  50% { transform: scale(1.75); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { transform: none; }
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
