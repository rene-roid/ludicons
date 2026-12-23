import type { SVGProps } from 'react'

export interface Columns3IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Chopped into columns: both dividers are drawn up like blades until only their tips hang from the top edge, then
// they drop one after the other and hit the floor, and each blow knocks the frame down a notch.
const css = `
.la-columns-3:hover .la-columns-3__body, .la-columns-3.la-on .la-columns-3__body { animation: la-columns-3-jolt 1.05s both; }
.la-columns-3:hover .la-columns-3__blade-1, .la-columns-3.la-on .la-columns-3__blade-1 { animation: la-columns-3-chop-1 1.05s both; }
.la-columns-3:hover .la-columns-3__blade-2, .la-columns-3.la-on .la-columns-3__blade-2 { animation: la-columns-3-chop-2 1.05s both; }
@keyframes la-columns-3-jolt {
  0%, 47.9% { transform: none; animation-timing-function: steps(1, end); }
  48% { transform: translateY(2px); animation-timing-function: steps(1, end); }
  53% { transform: translateY(1px); animation-timing-function: steps(1, end); }
  57%, 67.9% { transform: none; animation-timing-function: steps(1, end); }
  68% { transform: translateY(2px); animation-timing-function: steps(1, end); }
  73% { transform: translateY(1px); animation-timing-function: steps(1, end); }
  77%, 100% { transform: none; }
}
@keyframes la-columns-3-chop-1 {
  0% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  26%, 36% { stroke-dasharray: 18.1 60; stroke-dashoffset: 15; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; }
}
@keyframes la-columns-3-chop-2 {
  0%, 4% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  30%, 56% { stroke-dasharray: 18.1 60; stroke-dashoffset: 15; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-columns-3 .la-columns-3__body, .la-columns-3 .la-columns-3__blade-1, .la-columns-3 .la-columns-3__blade-2 { animation: none !important; } }
`

export function Columns3Icon({ size = 24, animate, className, ...props }: Columns3IconProps) {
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
      className={`la-columns-3${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-columns-3__body">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-columns-3__blade-1" d="M9 3v18" />
        <path className="la-columns-3__blade-2" d="M15 3v18" />
      </g>
    </svg>
  )
}

export default Columns3Icon
