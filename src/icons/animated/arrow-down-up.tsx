import { type SVGProps } from 'react'

export interface ArrowDownUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taking turns: each arrow reels its head back along its own shaft, then fires it out the way it points, the second a beat behind the first.
const css = `
.la-arrow-down-up:hover .la-arrow-down-up__a, .la-arrow-down-up.la-on .la-arrow-down-up__a { animation: la-arrow-down-up-fire-a 1.15s both; }
.la-arrow-down-up:hover .la-arrow-down-up__a-head, .la-arrow-down-up.la-on .la-arrow-down-up__a-head { animation: la-arrow-down-up-reel-a 1.15s both; }
.la-arrow-down-up:hover .la-arrow-down-up__a-shaft, .la-arrow-down-up.la-on .la-arrow-down-up__a-shaft { animation: la-arrow-down-up-shaft-a 1.15s both; }
.la-arrow-down-up:hover .la-arrow-down-up__b, .la-arrow-down-up.la-on .la-arrow-down-up__b { animation: la-arrow-down-up-fire-b 1.15s both; }
.la-arrow-down-up:hover .la-arrow-down-up__b-head, .la-arrow-down-up.la-on .la-arrow-down-up__b-head { animation: la-arrow-down-up-reel-b 1.15s both; }
.la-arrow-down-up:hover .la-arrow-down-up__b-shaft, .la-arrow-down-up.la-on .la-arrow-down-up__b-shaft { animation: la-arrow-down-up-shaft-b 1.15s both; }
@keyframes la-arrow-down-up-reel-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 38% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-arrow-down-up-shaft-a {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  28%, 38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.625; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-arrow-down-up-fire-a {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: translateY(1.2px); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@keyframes la-arrow-down-up-reel-b {
  0%, 18% { transform: none; animation-timing-function: ease-in-out; }
  46%, 56% { transform: translateY(10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-arrow-down-up-shaft-b {
  0%, 18% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  46%, 56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.625; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-arrow-down-up-fire-b {
  0%, 56% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { transform: translateY(-1.2px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-down-up .la-arrow-down-up__a, .la-arrow-down-up .la-arrow-down-up__a-head, .la-arrow-down-up .la-arrow-down-up__a-shaft, .la-arrow-down-up .la-arrow-down-up__b, .la-arrow-down-up .la-arrow-down-up__b-head, .la-arrow-down-up .la-arrow-down-up__b-shaft { animation: none !important; } }
`

export function ArrowDownUpIcon({ size = 24, animate, className, ...props }: ArrowDownUpIconProps) {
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
      className={`la-arrow-down-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-down-up__a">
        <path className="la-arrow-down-up__a-head" d="m3 16 4 4 4-4" />
        <path className="la-arrow-down-up__a-shaft" pathLength={1} d="M7 20V4" />
      </g>
      <g className="la-arrow-down-up__b">
        <path className="la-arrow-down-up__b-head" d="m21 8-4-4-4 4" />
        <path className="la-arrow-down-up__b-shaft" pathLength={1} d="M17 4v16" />
      </g>
    </svg>
  )
}

export default ArrowDownUpIcon
