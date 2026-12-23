import type { SVGProps } from 'react'

export interface Rows3IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shelves slotted in (columns-3 on its side): both dividers are drawn back until only their tips stick out of the
// left wall, then they shoot across one after the other and hit the right wall, and each blow knocks the frame over a
// notch.
const css = `
.la-rows-3:hover .la-rows-3__body, .la-rows-3.la-on .la-rows-3__body { animation: la-rows-3-jolt 1.05s both; }
.la-rows-3:hover .la-rows-3__shelf-1, .la-rows-3.la-on .la-rows-3__shelf-1 { animation: la-rows-3-slot-1 1.05s both; }
.la-rows-3:hover .la-rows-3__shelf-2, .la-rows-3.la-on .la-rows-3__shelf-2 { animation: la-rows-3-slot-2 1.05s both; }
@keyframes la-rows-3-jolt {
  0%, 47.9% { transform: none; animation-timing-function: steps(1, end); }
  48% { transform: translateX(2px); animation-timing-function: steps(1, end); }
  53% { transform: translateX(1px); animation-timing-function: steps(1, end); }
  57%, 67.9% { transform: none; animation-timing-function: steps(1, end); }
  68% { transform: translateX(2px); animation-timing-function: steps(1, end); }
  73% { transform: translateX(1px); animation-timing-function: steps(1, end); }
  77%, 100% { transform: none; }
}
@keyframes la-rows-3-slot-1 {
  0% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  26%, 36% { stroke-dasharray: 18.1 60; stroke-dashoffset: -15; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; }
}
@keyframes la-rows-3-slot-2 {
  0%, 4% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  30%, 56% { stroke-dasharray: 18.1 60; stroke-dashoffset: -15; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-rows-3 .la-rows-3__body, .la-rows-3 .la-rows-3__shelf-1, .la-rows-3 .la-rows-3__shelf-2 { animation: none !important; } }
`

export function Rows3Icon({ size = 24, animate, className, ...props }: Rows3IconProps) {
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
      className={`la-rows-3${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-rows-3__body">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-rows-3__shelf-1" d="M21 9H3" />
        <path className="la-rows-3__shelf-2" d="M21 15H3" />
      </g>
    </svg>
  )
}

export default Rows3Icon
