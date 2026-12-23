import type { SVGProps } from 'react'

export interface Rows4IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Interlocking teeth (columns-4 on its side): the outer dividers are drawn back into the left edge and the middle one
// into the right edge until only their tips show, then the outer pair shoots across and hits the right wall and the
// middle one shoots back between them and hits the left wall, each blow knocking the frame its own way.
const css = `
.la-rows-4:hover .la-rows-4__body, .la-rows-4.la-on .la-rows-4__body { animation: la-rows-4-jolt 1.05s both; }
.la-rows-4:hover .la-rows-4__outer, .la-rows-4.la-on .la-rows-4__outer { animation: la-rows-4-shoot 1.05s both; }
.la-rows-4:hover .la-rows-4__middle, .la-rows-4.la-on .la-rows-4__middle { animation: la-rows-4-return 1.05s both; }
@keyframes la-rows-4-jolt {
  0%, 47.9% { transform: none; animation-timing-function: steps(1, end); }
  48% { transform: translateX(2px); animation-timing-function: steps(1, end); }
  53% { transform: translateX(1px); animation-timing-function: steps(1, end); }
  57%, 67.9% { transform: none; animation-timing-function: steps(1, end); }
  68% { transform: translateX(-2px); animation-timing-function: steps(1, end); }
  73% { transform: translateX(-1px); animation-timing-function: steps(1, end); }
  77%, 100% { transform: none; }
}
@keyframes la-rows-4-shoot {
  0% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  26%, 36% { stroke-dasharray: 18.1 60; stroke-dashoffset: -15; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; }
}
@keyframes la-rows-4-return {
  0%, 4% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  30%, 56% { stroke-dasharray: 18.1 60; stroke-dashoffset: 15; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-rows-4 .la-rows-4__body, .la-rows-4 .la-rows-4__outer, .la-rows-4 .la-rows-4__middle { animation: none !important; } }
`

export function Rows4Icon({ size = 24, animate, className, ...props }: Rows4IconProps) {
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
      className={`la-rows-4${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-rows-4__body">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-rows-4__outer" d="M21 7.5H3" />
        <path className="la-rows-4__middle" d="M21 12H3" />
        <path className="la-rows-4__outer" d="M21 16.5H3" />
      </g>
    </svg>
  )
}

export default Rows4Icon
