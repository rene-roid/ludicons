import type { SVGProps } from 'react'

export interface ListEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added to the end: the arrow draws back, then drives home through the last slot of the list and, as it pulls out again,
// leaves the new row lying in its wake.
const css = `
.la-list-end .la-list-end__fx-reach { opacity: 0; }
.la-list-end:hover .la-list-end__head, .la-list-end.la-on .la-list-end__head { animation: la-list-end-drive 1s linear both; }
.la-list-end:hover .la-list-end__shaft, .la-list-end.la-on .la-list-end__shaft { animation: la-list-end-reel 1s linear both; }
.la-list-end:hover .la-list-end__fx-reach, .la-list-end.la-on .la-list-end__fx-reach { animation: la-list-end-reach 1s linear both; }
.la-list-end:hover .la-list-end__row-3, .la-list-end.la-on .la-list-end__row-3 { animation: la-list-end-lay 1s linear both; }
@keyframes la-list-end-drive {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translateX(1.5px); animation-timing-function: ease-in; }
  26% { transform: none; animation-timing-function: linear; }
  33% { transform: translateX(-6px); animation-timing-function: ease-out; }
  38%, 52% { transform: translateX(-8.5px); animation-timing-function: ease-in; }
  61% { transform: translateX(-6px); animation-timing-function: ease-out; }
  90%, 100% { transform: none; }
}
@keyframes la-list-end-reel {
  0% { stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { stroke-dasharray: 0.9290 2; animation-timing-function: ease-in; }
  26%, 100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-list-end-reach {
  0%, 26% { stroke-dasharray: .01 2; opacity: 0; animation-timing-function: steps(1, end); }
  26.1% { stroke-dasharray: .01 2; opacity: 1; animation-timing-function: linear; }
  33% { stroke-dasharray: .706 2; opacity: 1; animation-timing-function: ease-out; }
  38%, 52% { stroke-dasharray: 1.05 2; opacity: 1; animation-timing-function: ease-in; }
  61% { stroke-dasharray: .706 2; opacity: 1; animation-timing-function: ease-out; }
  90% { stroke-dasharray: .01 2; opacity: 1; animation-timing-function: steps(1, end); }
  90.1%, 100% { stroke-dasharray: .01 2; opacity: 0; }
}
@keyframes la-list-end-lay {
  0%, 26% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: linear; }
  33% { stroke-dasharray: 1.05 2; stroke-dashoffset: -.95; opacity: 1; animation-timing-function: steps(1, end); }
  33.1%, 61% { stroke-dasharray: 1.05 2; stroke-dashoffset: -.95; opacity: 0; animation-timing-function: steps(1, end); }
  61.1% { stroke-dasharray: 1.05 2; stroke-dashoffset: -.95; opacity: 1; animation-timing-function: ease-out; }
  90%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-list-end .la-list-end__head, .la-list-end .la-list-end__shaft, .la-list-end .la-list-end__fx-reach, .la-list-end .la-list-end__row-3 { animation: none !important; } }
`

export function ListEndIcon({ size = 24, animate, className, ...props }: ListEndIconProps) {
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
      className={`la-list-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M16 5H3" />
      <path d="M16 12H3" />
      <path className="la-list-end__row-3" pathLength={1} d="M9 19H3" />
      <path className="la-list-end__head" d="m16 16-3 3 3 3" />
      <path className="la-list-end__shaft" pathLength={1} d="M21 5v12a2 2 0 0 1-2 2h-6" />
      {/* the arrow's line, reaching on into the last slot */}
      <path className="la-list-end__fx-reach" pathLength={1} d="M13 19H4.5" />
    </svg>
  )
}

export default ListEndIcon
