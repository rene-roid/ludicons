import { type SVGProps } from 'react'

export interface ArrowUpDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taking turns: each arrow reels its head back along its own shaft, then fires it out the way it points, the second a beat behind the first.
const css = `
.la-arrow-up-down:hover .la-arrow-up-down__a, .la-arrow-up-down.la-on .la-arrow-up-down__a { animation: la-arrow-up-down-fire-a 1.15s both; }
.la-arrow-up-down:hover .la-arrow-up-down__a-head, .la-arrow-up-down.la-on .la-arrow-up-down__a-head { animation: la-arrow-up-down-reel-a 1.15s both; }
.la-arrow-up-down:hover .la-arrow-up-down__a-shaft, .la-arrow-up-down.la-on .la-arrow-up-down__a-shaft { animation: la-arrow-up-down-shaft-a 1.15s both; }
.la-arrow-up-down:hover .la-arrow-up-down__b, .la-arrow-up-down.la-on .la-arrow-up-down__b { animation: la-arrow-up-down-fire-b 1.15s both; }
.la-arrow-up-down:hover .la-arrow-up-down__b-head, .la-arrow-up-down.la-on .la-arrow-up-down__b-head { animation: la-arrow-up-down-reel-b 1.15s both; }
.la-arrow-up-down:hover .la-arrow-up-down__b-shaft, .la-arrow-up-down.la-on .la-arrow-up-down__b-shaft { animation: la-arrow-up-down-shaft-b 1.15s both; }
@keyframes la-arrow-up-down-reel-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 38% { transform: translateY(10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-arrow-up-down-shaft-a {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  28%, 38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.625; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-arrow-up-down-fire-a {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: translateY(-1.2px); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@keyframes la-arrow-up-down-reel-b {
  0%, 18% { transform: none; animation-timing-function: ease-in-out; }
  46%, 56% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-arrow-up-down-shaft-b {
  0%, 18% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  46%, 56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.625; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-arrow-up-down-fire-b {
  0%, 56% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { transform: translateY(1.2px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-up-down .la-arrow-up-down__a, .la-arrow-up-down .la-arrow-up-down__a-head, .la-arrow-up-down .la-arrow-up-down__a-shaft, .la-arrow-up-down .la-arrow-up-down__b, .la-arrow-up-down .la-arrow-up-down__b-head, .la-arrow-up-down .la-arrow-up-down__b-shaft { animation: none !important; } }
`

export function ArrowUpDownIcon({ size = 24, animate, className, ...props }: ArrowUpDownIconProps) {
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
      className={`la-arrow-up-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-up-down__a">
        <path className="la-arrow-up-down__a-head" d="m3 8 4-4 4 4" />
        <path className="la-arrow-up-down__a-shaft" pathLength={1} d="M7 4v16" />
      </g>
      <g className="la-arrow-up-down__b">
        <path className="la-arrow-up-down__b-head" d="m21 16-4 4-4-4" />
        <path className="la-arrow-up-down__b-shaft" pathLength={1} d="M17 20V4" />
      </g>
    </svg>
  )
}

export default ArrowUpDownIcon
