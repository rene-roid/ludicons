import type { SVGProps } from 'react'

export interface LayersArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent down the stack: the arrow is drawn back up between the sheets, then shoots down through them and drags first
// the top and then the lower sheet along before they rise back.
const css = `
.la-layers-arrow-down:hover .la-layers-arrow-down__head, .la-layers-arrow-down.la-on .la-layers-arrow-down__head { animation: la-layers-arrow-down-head 1.05s both; }
.la-layers-arrow-down:hover .la-layers-arrow-down__shaft, .la-layers-arrow-down.la-on .la-layers-arrow-down__shaft { animation: la-layers-arrow-down-shaft 1.05s both; }
.la-layers-arrow-down:hover .la-layers-arrow-down__top, .la-layers-arrow-down.la-on .la-layers-arrow-down__top { animation: la-layers-arrow-down-top 1.05s both; }
.la-layers-arrow-down:hover .la-layers-arrow-down__bottom, .la-layers-arrow-down.la-on .la-layers-arrow-down__bottom { animation: la-layers-arrow-down-bottom 1.05s both; }
@keyframes la-layers-arrow-down-head {
  0% { transform: none; animation-timing-function: ease-in-out; }
  27%, 33% { transform: translate(0, -6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 100% { transform: none; }
}
@keyframes la-layers-arrow-down-shaft {
  0% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  .1% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .05; animation-timing-function: ease-in-out; }
  27%, 33% { transform: translate(0, -2px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: .32; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .05; animation-timing-function: steps(1, end); }
  45.1%, 100% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-layers-arrow-down-top {
  0% { transform: none; animation-timing-function: ease-in-out; }
  27%, 34% { transform: translate(0, -.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 53% { transform: translate(0, 2.8px); animation-timing-function: cubic-bezier(.35, .1, .35, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-layers-arrow-down-bottom {
  0% { transform: none; animation-timing-function: ease-in-out; }
  27%, 38% { transform: translate(0, -.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 57% { transform: translate(0, 1.6px); animation-timing-function: cubic-bezier(.35, .1, .35, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layers-arrow-down .la-layers-arrow-down__head, .la-layers-arrow-down .la-layers-arrow-down__shaft, .la-layers-arrow-down .la-layers-arrow-down__top, .la-layers-arrow-down .la-layers-arrow-down__bottom { animation: none !important; } }
`

export function LayersArrowDownIcon({ size = 24, animate, className, ...props }: LayersArrowDownIconProps) {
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
      className={`la-layers-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-layers-arrow-down__top" d="M8 10.37 2.6 7.91a1 1 0 0 1 0-1.831l8.57-3.9a2 2 0 0 1 1.66.001l8.59 3.91a1 1 0 0 1 0 1.831l-5.392 2.45" />
      <g className="la-layers-arrow-down__bottom">
        <path d="M2 12a1 1 0 0 0 .58.91l5.093 2.316" />
        <path d="M22 12a1 1 0 0 1-.59.92l-5.077 2.308" />
      </g>
      <path className="la-layers-arrow-down__shaft" pathLength={1} d="M12 7v15" />
      <path className="la-layers-arrow-down__head" d="m9 19 3 3 3-3" />
    </svg>
  )
}

export default LayersArrowDownIcon
