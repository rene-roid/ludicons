import type { SVGProps } from 'react'

export interface LayoutArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way round: the arrow is wound in to its tail and sets off along the row, and as its head comes past each tile the
// tile goes solid with a kick, the first one, then the next; they are let go in the same order.
const css = `
.la-layout-arrow-right .la-layout-arrow-right__fx-a, .la-layout-arrow-right .la-layout-arrow-right__fx-b { opacity: 0; }
.la-layout-arrow-right .la-layout-arrow-right__fx-a { transform-box: view-box; transform-origin: 6.5px 6.5px; }
.la-layout-arrow-right .la-layout-arrow-right__fx-b { transform-box: view-box; transform-origin: 17.5px 6.5px; }
.la-layout-arrow-right:hover .la-layout-arrow-right__shaft, .la-layout-arrow-right.la-on .la-layout-arrow-right__shaft { animation: la-layout-arrow-right-shaft 1s both; }
.la-layout-arrow-right:hover .la-layout-arrow-right__head, .la-layout-arrow-right.la-on .la-layout-arrow-right__head { animation: la-layout-arrow-right-head 1s both; }
.la-layout-arrow-right:hover .la-layout-arrow-right__fx-a, .la-layout-arrow-right.la-on .la-layout-arrow-right__fx-a { animation: la-layout-arrow-right-a 1s both; }
.la-layout-arrow-right:hover .la-layout-arrow-right__tile-a, .la-layout-arrow-right.la-on .la-layout-arrow-right__tile-a { animation: la-layout-arrow-right-tile-a 1s both; }
.la-layout-arrow-right:hover .la-layout-arrow-right__fx-b, .la-layout-arrow-right.la-on .la-layout-arrow-right__fx-b { animation: la-layout-arrow-right-b 1s both; }
.la-layout-arrow-right:hover .la-layout-arrow-right__tile-b, .la-layout-arrow-right.la-on .la-layout-arrow-right__tile-b { animation: la-layout-arrow-right-tile-b 1s both; }
@keyframes la-layout-arrow-right-shaft {
  0% { stroke-dasharray: 1.002 1.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19%, 24% { stroke-dasharray: 1.002 1.1; stroke-dashoffset: .7576; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  52% { stroke-dasharray: 1.002 1.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  52.1%, 100% { stroke-dasharray: 1.05 1.1; stroke-dashoffset: 0; }
}
@keyframes la-layout-arrow-right-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19%, 24% { transform: translate(-13.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  52%, 100% { transform: none; }
}
@keyframes la-layout-arrow-right-a {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  26% { opacity: 1; transform: scale(.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  88% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-layout-arrow-right-tile-a {
  0%, 26% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { transform: translate(.7px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-layout-arrow-right-b {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  46% { opacity: 1; transform: scale(.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53%, 78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  98% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  98.1%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-layout-arrow-right-tile-b {
  0%, 46% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53% { transform: translate(.7px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-arrow-right .la-layout-arrow-right__shaft, .la-layout-arrow-right .la-layout-arrow-right__head, .la-layout-arrow-right .la-layout-arrow-right__fx-a, .la-layout-arrow-right .la-layout-arrow-right__tile-a, .la-layout-arrow-right .la-layout-arrow-right__fx-b, .la-layout-arrow-right .la-layout-arrow-right__tile-b { animation: none !important; } }
`

export function LayoutArrowRightIcon({ size = 24, animate, className, ...props }: LayoutArrowRightIconProps) {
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
      className={`la-layout-arrow-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-layout-arrow-right__tile-a">
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect className="la-layout-arrow-right__fx-a" width="7" height="7" x="3" y="3" rx="1" fill="currentColor" />
      </g>
      <g className="la-layout-arrow-right__tile-b">
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect className="la-layout-arrow-right__fx-b" width="7" height="7" x="14" y="3" rx="1" fill="currentColor" />
      </g>
      <path className="la-layout-arrow-right__shaft" pathLength={1} d="M3 18h18" />
      <path className="la-layout-arrow-right__head" d="m18 21 3-3-3-3" />
    </svg>
  )
}

export default LayoutArrowRightIcon
