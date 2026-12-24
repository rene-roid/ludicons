import type { SVGProps } from 'react'

export interface ShrinkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Made small: the four arrows step back, close in on the middle and pull their tails in after them, hold it there,
// and stretch out again.
const css = `
.la-shrink .la-shrink__fx-head { opacity: 0; }
.la-shrink .la-shrink__fx-shaft { opacity: 0; }
.la-shrink:hover .la-shrink__rest, .la-shrink.la-on .la-shrink__rest { animation: la-shrink-rest 0.88s both; }
.la-shrink:hover .la-shrink__fx-head, .la-shrink.la-on .la-shrink__fx-head { animation: la-shrink-fx-head 0.88s both; }
.la-shrink:hover .la-shrink__se, .la-shrink.la-on .la-shrink__se { animation: la-shrink-se 0.88s both; }
.la-shrink:hover .la-shrink__ne, .la-shrink.la-on .la-shrink__ne { animation: la-shrink-ne 0.88s both; }
.la-shrink:hover .la-shrink__sw, .la-shrink.la-on .la-shrink__sw { animation: la-shrink-sw 0.88s both; }
.la-shrink:hover .la-shrink__nw, .la-shrink.la-on .la-shrink__nw { animation: la-shrink-nw 0.88s both; }
.la-shrink:hover .la-shrink__fx-shaft, .la-shrink.la-on .la-shrink__fx-shaft { animation: la-shrink-fx-shaft 0.88s both; }
@keyframes la-shrink-rest {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-shrink-fx-head {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-shrink-se {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.05%, 19.32% { transform: translate(1.7px, 1.7px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  43.18%, 61.36% { transform: translate(-1.4px, -1.4px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { transform: none; }
}
@keyframes la-shrink-ne {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.05%, 19.32% { transform: translate(1.7px, -1.7px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  43.18%, 61.36% { transform: translate(-1.4px, 1.4px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { transform: none; }
}
@keyframes la-shrink-sw {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.05%, 19.32% { transform: translate(-1.7px, 1.7px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  43.18%, 61.36% { transform: translate(1.4px, -1.4px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { transform: none; }
}
@keyframes la-shrink-nw {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.05%, 19.32% { transform: translate(-1.7px, -1.7px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  43.18%, 61.36% { transform: translate(1.4px, 1.4px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { transform: none; }
}
@keyframes la-shrink-fx-shaft {
  0%, 19.32% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  43.18%, 61.36% { opacity: 1; stroke-dasharray: .55 3; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 3; }
}
@media (prefers-reduced-motion: reduce) { .la-shrink .la-shrink__rest, .la-shrink .la-shrink__fx-head, .la-shrink .la-shrink__se, .la-shrink .la-shrink__ne, .la-shrink .la-shrink__sw, .la-shrink .la-shrink__nw, .la-shrink .la-shrink__fx-shaft { animation: none !important; } }
`

export function ShrinkIcon({ size = 24, animate, className, ...props }: ShrinkIconProps) {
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
      className={`la-shrink${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-shrink__rest">
        <path d="m15 15 6 6m-6-6v4.8m0-4.8h4.8" />
        <path d="M9 19.8V15m0 0H4.2M9 15l-6 6" />
        <path d="M15 4.2V9m0 0h4.8M15 9l6-6" />
        <path d="M9 4.2V9m0 0H4.2M9 9 3 3" />
      </g>
      <g>
        <g className="la-shrink__se">
          <path className="la-shrink__fx-shaft" pathLength={1} d="m15 15 6 6" />
          <path className="la-shrink__fx-head" d="M19.8 15H15v4.8" />
        </g>
        <g className="la-shrink__sw">
          <path className="la-shrink__fx-shaft" pathLength={1} d="m9 15-6 6" />
          <path className="la-shrink__fx-head" d="M9 19.8V15H4.2" />
        </g>
        <g className="la-shrink__ne">
          <path className="la-shrink__fx-shaft" pathLength={1} d="m15 9 6-6" />
          <path className="la-shrink__fx-head" d="M15 4.2V9h4.8" />
        </g>
        <g className="la-shrink__nw">
          <path className="la-shrink__fx-shaft" pathLength={1} d="M9 9 3 3" />
          <path className="la-shrink__fx-head" d="M9 4.2V9H4.2" />
        </g>
      </g>
    </svg>
  )
}

export default ShrinkIcon
