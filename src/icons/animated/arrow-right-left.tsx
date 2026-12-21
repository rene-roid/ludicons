import { type SVGProps } from 'react'

export interface ArrowRightLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taking turns: each arrow reels its head back along its own shaft, then fires it out the way it points, the second a beat behind the first.
const css = `
.la-arrow-right-left:hover .la-arrow-right-left__a, .la-arrow-right-left.la-on .la-arrow-right-left__a { animation: la-arrow-right-left-fire-a 1.15s both; }
.la-arrow-right-left:hover .la-arrow-right-left__a-head, .la-arrow-right-left.la-on .la-arrow-right-left__a-head { animation: la-arrow-right-left-reel-a 1.15s both; }
.la-arrow-right-left:hover .la-arrow-right-left__a-shaft, .la-arrow-right-left.la-on .la-arrow-right-left__a-shaft { animation: la-arrow-right-left-shaft-a 1.15s both; }
.la-arrow-right-left:hover .la-arrow-right-left__b, .la-arrow-right-left.la-on .la-arrow-right-left__b { animation: la-arrow-right-left-fire-b 1.15s both; }
.la-arrow-right-left:hover .la-arrow-right-left__b-head, .la-arrow-right-left.la-on .la-arrow-right-left__b-head { animation: la-arrow-right-left-reel-b 1.15s both; }
.la-arrow-right-left:hover .la-arrow-right-left__b-shaft, .la-arrow-right-left.la-on .la-arrow-right-left__b-shaft { animation: la-arrow-right-left-shaft-b 1.15s both; }
@keyframes la-arrow-right-left-reel-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 38% { transform: translateX(-10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-arrow-right-left-shaft-a {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  28%, 38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.625; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-arrow-right-left-fire-a {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: translateX(1.2px); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@keyframes la-arrow-right-left-reel-b {
  0%, 18% { transform: none; animation-timing-function: ease-in-out; }
  46%, 56% { transform: translateX(10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-arrow-right-left-shaft-b {
  0%, 18% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  46%, 56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.625; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-arrow-right-left-fire-b {
  0%, 56% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { transform: translateX(-1.2px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-right-left .la-arrow-right-left__a, .la-arrow-right-left .la-arrow-right-left__a-head, .la-arrow-right-left .la-arrow-right-left__a-shaft, .la-arrow-right-left .la-arrow-right-left__b, .la-arrow-right-left .la-arrow-right-left__b-head, .la-arrow-right-left .la-arrow-right-left__b-shaft { animation: none !important; } }
`

export function ArrowRightLeftIcon({ size = 24, animate, className, ...props }: ArrowRightLeftIconProps) {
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
      className={`la-arrow-right-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-right-left__a">
        <path className="la-arrow-right-left__a-head" d="m16 3 4 4-4 4" />
        <path className="la-arrow-right-left__a-shaft" pathLength={1} d="M20 7H4" />
      </g>
      <g className="la-arrow-right-left__b">
        <path className="la-arrow-right-left__b-head" d="m8 21-4-4 4-4" />
        <path className="la-arrow-right-left__b-shaft" pathLength={1} d="M4 17h16" />
      </g>
    </svg>
  )
}

export default ArrowRightLeftIcon
