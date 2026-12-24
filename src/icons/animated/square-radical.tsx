import { type SVGProps } from 'react'

export interface SquareRadicalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written out: the root sign runs back to the little tick it starts with, then it is drawn bold in one sweep, down,
// up and out over the top, and settles to its normal weight.
const css = `
.la-square-radical:hover .la-square-radical__root, .la-square-radical.la-on .la-square-radical__root { animation: la-square-radical-root 0.95s both; }
@keyframes la-square-radical-root {
  0% { stroke-width: 2px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.26% { stroke-width: 2px; stroke-dasharray: 1.05 3; stroke-dashoffset: .87; animation-timing-function: linear; }
  30.53% { stroke-width: 3px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.87; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  63.16%, 72.63% { stroke-width: 3px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.89%, 100% { stroke-width: 2px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-radical .la-square-radical__root { animation: none !important; } }
`

export function SquareRadicalIcon({ size = 24, animate, className, ...props }: SquareRadicalIconProps) {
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
      className={`la-square-radical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-radical__root" pathLength={1} d="M7 12h2l2 5 2-10h4" />
    </svg>
  )
}

export default SquareRadicalIcon
