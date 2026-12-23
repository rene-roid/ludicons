import type { SVGProps } from 'react'

export interface SquareRadicalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taking the root: the sign is reeled back along its stroke until only the little tick is left, then a flick of the pen
// cracks it down, up and out along the bar in one whip, and the bar's end shoves the button 1px.
const css = `
.la-square-radical:hover .la-square-radical__button, .la-square-radical.la-on .la-square-radical__button { animation: la-square-radical-shove 1s both; }
.la-square-radical:hover .la-square-radical__root, .la-square-radical.la-on .la-square-radical__root { animation: la-square-radical-flick 1s both; }
@keyframes la-square-radical-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  28%, 38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .7; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  62%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-square-radical-shove {
  0%, 61% { transform: none; animation-timing-function: ease-out; }
  65%, 70% { transform: translateX(1px); animation-timing-function: ease-out; }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-radical .la-square-radical__button, .la-square-radical .la-square-radical__root { animation: none !important; } }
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
      <g className="la-square-radical__button">
        <path className="la-square-radical__root" pathLength={1} d="M7 12h2l2 5 2-10h4" />
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </g>
    </svg>
  )
}

export default SquareRadicalIcon
