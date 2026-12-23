import type { SVGProps } from 'react'

export interface LayoutArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Everything down: the arrow's head is drawn back up its shaft while the two tiles bunch up at the top, then it
// shoots down and the tiles are thrown against the bottom with it, and spread back into place.
const css = `
.la-layout-arrow-down:hover .la-layout-arrow-down__shaft, .la-layout-arrow-down.la-on .la-layout-arrow-down__shaft { animation: la-layout-arrow-down-shaft 1.1s both; }
.la-layout-arrow-down:hover .la-layout-arrow-down__head, .la-layout-arrow-down.la-on .la-layout-arrow-down__head { animation: la-layout-arrow-down-head 1.1s both; }
.la-layout-arrow-down:hover .la-layout-arrow-down__first, .la-layout-arrow-down.la-on .la-layout-arrow-down__first { animation: la-layout-arrow-down-first 1.1s both; }
.la-layout-arrow-down:hover .la-layout-arrow-down__second, .la-layout-arrow-down.la-on .la-layout-arrow-down__second { animation: la-layout-arrow-down-second 1.1s both; }
@keyframes la-layout-arrow-down-shaft {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  .1% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .05; animation-timing-function: ease-in-out; }
  26%, 33% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .65; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .05; animation-timing-function: steps(1, end); }
  45.1%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-layout-arrow-down-head {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 33% { transform: translate(0, -10.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 100% { transform: none; }
}
@keyframes la-layout-arrow-down-first {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 34% { transform: translate(0, -1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 56% { transform: translate(0, 3.3px); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-layout-arrow-down-second {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 33% { transform: translate(0, -3.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 56% { transform: translate(0, 1.5px); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-arrow-down .la-layout-arrow-down__shaft, .la-layout-arrow-down .la-layout-arrow-down__head, .la-layout-arrow-down .la-layout-arrow-down__first, .la-layout-arrow-down .la-layout-arrow-down__second { animation: none !important; } }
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
      <rect className="la-layout-arrow-down__first" width="7" height="7" x="3" y="3" rx="1" />
      <rect className="la-layout-arrow-down__second" width="7" height="7" x="3" y="14" rx="1" />
      <path className="la-layout-arrow-down__shaft" pathLength={1} d="M18 3v18" />
      <path className="la-layout-arrow-down__head" d="m21 18-3 3-3-3" />
    </svg>
  )
}

export default LayoutArrowDownIcon
