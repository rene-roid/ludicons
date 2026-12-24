import type { SVGProps } from 'react'

export interface LayoutArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way round: the arrow is wound in to its tail and sets off down the column, and as its head comes past each tile the
// tile goes solid with a kick, the first one, then the next; they are let go in the same order.
const css = `
.la-layout-arrow-down .la-layout-arrow-down__fx-a, .la-layout-arrow-down .la-layout-arrow-down__fx-b { opacity: 0; }
.la-layout-arrow-down .la-layout-arrow-down__fx-a { transform-box: view-box; transform-origin: 6.5px 6.5px; }
.la-layout-arrow-down .la-layout-arrow-down__fx-b { transform-box: view-box; transform-origin: 6.5px 17.5px; }
.la-layout-arrow-down:hover .la-layout-arrow-down__shaft, .la-layout-arrow-down.la-on .la-layout-arrow-down__shaft { animation: la-layout-arrow-down-shaft 1s both; }
.la-layout-arrow-down:hover .la-layout-arrow-down__head, .la-layout-arrow-down.la-on .la-layout-arrow-down__head { animation: la-layout-arrow-down-head 1s both; }
.la-layout-arrow-down:hover .la-layout-arrow-down__fx-a, .la-layout-arrow-down.la-on .la-layout-arrow-down__fx-a { animation: la-layout-arrow-down-a 1s both; }
.la-layout-arrow-down:hover .la-layout-arrow-down__tile-a, .la-layout-arrow-down.la-on .la-layout-arrow-down__tile-a { animation: la-layout-arrow-down-tile-a 1s both; }
.la-layout-arrow-down:hover .la-layout-arrow-down__fx-b, .la-layout-arrow-down.la-on .la-layout-arrow-down__fx-b { animation: la-layout-arrow-down-b 1s both; }
.la-layout-arrow-down:hover .la-layout-arrow-down__tile-b, .la-layout-arrow-down.la-on .la-layout-arrow-down__tile-b { animation: la-layout-arrow-down-tile-b 1s both; }
@keyframes la-layout-arrow-down-shaft {
  0% { stroke-dasharray: 1.002 1.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19%, 24% { stroke-dasharray: 1.002 1.1; stroke-dashoffset: .7576; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  52% { stroke-dasharray: 1.002 1.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  52.1%, 100% { stroke-dasharray: 1.05 1.1; stroke-dashoffset: 0; }
}
@keyframes la-layout-arrow-down-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19%, 24% { transform: translate(0px, -13.6px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  52%, 100% { transform: none; }
}
@keyframes la-layout-arrow-down-a {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  26% { opacity: 1; transform: scale(.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  88% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-layout-arrow-down-tile-a {
  0%, 26% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { transform: translate(0px, .7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-layout-arrow-down-b {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  46% { opacity: 1; transform: scale(.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53%, 78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  98% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  98.1%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-layout-arrow-down-tile-b {
  0%, 46% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53% { transform: translate(0px, .7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-arrow-down .la-layout-arrow-down__shaft, .la-layout-arrow-down .la-layout-arrow-down__head, .la-layout-arrow-down .la-layout-arrow-down__fx-a, .la-layout-arrow-down .la-layout-arrow-down__tile-a, .la-layout-arrow-down .la-layout-arrow-down__fx-b, .la-layout-arrow-down .la-layout-arrow-down__tile-b { animation: none !important; } }
`

export function LayoutArrowDownIcon({ size = 24, animate, className, ...props }: LayoutArrowDownIconProps) {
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
      className={`la-layout-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-layout-arrow-down__tile-a">
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect className="la-layout-arrow-down__fx-a" width="7" height="7" x="3" y="3" rx="1" fill="currentColor" />
      </g>
      <g className="la-layout-arrow-down__tile-b">
        <rect width="7" height="7" x="3" y="14" rx="1" />
        <rect className="la-layout-arrow-down__fx-b" width="7" height="7" x="3" y="14" rx="1" fill="currentColor" />
      </g>
      <path className="la-layout-arrow-down__shaft" pathLength={1} d="M18 3v18" />
      <path className="la-layout-arrow-down__head" d="m21 18-3 3-3-3" />
    </svg>
  )
}

export default LayoutArrowDownIcon
