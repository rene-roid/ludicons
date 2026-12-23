import type { SVGProps } from 'react'

export interface LayoutArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Everything right: the arrow's head is drawn back left its shaft while the two tiles bunch up at the left, then it
// shoots right and the tiles are thrown against the right with it, and spread back into place.
const css = `
.la-layout-arrow-right:hover .la-layout-arrow-right__shaft, .la-layout-arrow-right.la-on .la-layout-arrow-right__shaft { animation: la-layout-arrow-right-shaft 1.1s both; }
.la-layout-arrow-right:hover .la-layout-arrow-right__head, .la-layout-arrow-right.la-on .la-layout-arrow-right__head { animation: la-layout-arrow-right-head 1.1s both; }
.la-layout-arrow-right:hover .la-layout-arrow-right__first, .la-layout-arrow-right.la-on .la-layout-arrow-right__first { animation: la-layout-arrow-right-first 1.1s both; }
.la-layout-arrow-right:hover .la-layout-arrow-right__second, .la-layout-arrow-right.la-on .la-layout-arrow-right__second { animation: la-layout-arrow-right-second 1.1s both; }
@keyframes la-layout-arrow-right-shaft {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  .1% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .05; animation-timing-function: ease-in-out; }
  26%, 33% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .65; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .05; animation-timing-function: steps(1, end); }
  45.1%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-layout-arrow-right-head {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 33% { transform: translate(-10.8px, 0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 100% { transform: none; }
}
@keyframes la-layout-arrow-right-first {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 34% { transform: translate(-1.5px, 0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 56% { transform: translate(3.3px, 0); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-layout-arrow-right-second {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 33% { transform: translate(-3.3px, 0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 56% { transform: translate(1.5px, 0); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-arrow-right .la-layout-arrow-right__shaft, .la-layout-arrow-right .la-layout-arrow-right__head, .la-layout-arrow-right .la-layout-arrow-right__first, .la-layout-arrow-right .la-layout-arrow-right__second { animation: none !important; } }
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
      <rect className="la-layout-arrow-right__first" width="7" height="7" x="3" y="3" rx="1" />
      <rect className="la-layout-arrow-right__second" width="7" height="7" x="14" y="3" rx="1" />
      <path className="la-layout-arrow-right__shaft" pathLength={1} d="M3 18h18" />
      <path className="la-layout-arrow-right__head" d="m18 21 3-3-3-3" />
    </svg>
  )
}

export default LayoutArrowRightIcon
