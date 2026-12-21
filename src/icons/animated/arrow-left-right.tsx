import { type SVGProps } from 'react'

export interface ArrowLeftRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taking turns: each arrow reels its head back along its own shaft, then fires it out the way it points, the second a beat behind the first.
const css = `
.la-arrow-left-right:hover .la-arrow-left-right__a, .la-arrow-left-right.la-on .la-arrow-left-right__a { animation: la-arrow-left-right-fire-a 1.15s both; }
.la-arrow-left-right:hover .la-arrow-left-right__a-head, .la-arrow-left-right.la-on .la-arrow-left-right__a-head { animation: la-arrow-left-right-reel-a 1.15s both; }
.la-arrow-left-right:hover .la-arrow-left-right__a-shaft, .la-arrow-left-right.la-on .la-arrow-left-right__a-shaft { animation: la-arrow-left-right-shaft-a 1.15s both; }
.la-arrow-left-right:hover .la-arrow-left-right__b, .la-arrow-left-right.la-on .la-arrow-left-right__b { animation: la-arrow-left-right-fire-b 1.15s both; }
.la-arrow-left-right:hover .la-arrow-left-right__b-head, .la-arrow-left-right.la-on .la-arrow-left-right__b-head { animation: la-arrow-left-right-reel-b 1.15s both; }
.la-arrow-left-right:hover .la-arrow-left-right__b-shaft, .la-arrow-left-right.la-on .la-arrow-left-right__b-shaft { animation: la-arrow-left-right-shaft-b 1.15s both; }
@keyframes la-arrow-left-right-reel-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 38% { transform: translateX(10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-arrow-left-right-shaft-a {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  28%, 38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.625; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-arrow-left-right-fire-a {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: translateX(-1.2px); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@keyframes la-arrow-left-right-reel-b {
  0%, 18% { transform: none; animation-timing-function: ease-in-out; }
  46%, 56% { transform: translateX(-10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-arrow-left-right-shaft-b {
  0%, 18% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  46%, 56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.625; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-arrow-left-right-fire-b {
  0%, 56% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { transform: translateX(1.2px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-left-right .la-arrow-left-right__a, .la-arrow-left-right .la-arrow-left-right__a-head, .la-arrow-left-right .la-arrow-left-right__a-shaft, .la-arrow-left-right .la-arrow-left-right__b, .la-arrow-left-right .la-arrow-left-right__b-head, .la-arrow-left-right .la-arrow-left-right__b-shaft { animation: none !important; } }
`

export function ArrowLeftRightIcon({ size = 24, animate, className, ...props }: ArrowLeftRightIconProps) {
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
      className={`la-arrow-left-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-left-right__a">
        <path className="la-arrow-left-right__a-head" d="M8 3 4 7l4 4" />
        <path className="la-arrow-left-right__a-shaft" pathLength={1} d="M4 7h16" />
      </g>
      <g className="la-arrow-left-right__b">
        <path className="la-arrow-left-right__b-head" d="m16 21 4-4-4-4" />
        <path className="la-arrow-left-right__b-shaft" pathLength={1} d="M20 17H4" />
      </g>
    </svg>
  )
}

export default ArrowLeftRightIcon
