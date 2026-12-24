import { type SVGProps } from 'react'

export interface SquareEqualIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Made equal: the two bars are out of balance, the top one long and the bottom one short, then the other way round;
// the difference runs out and they come to rest at exactly the same length.
const css = `
.la-square-equal .la-square-equal__top, .la-square-equal .la-square-equal__low { transform-box: view-box; transform-origin: 7px 12px; }
.la-square-equal:hover .la-square-equal__top, .la-square-equal.la-on .la-square-equal__top { animation: la-square-equal-top 0.95s both; }
.la-square-equal:hover .la-square-equal__low, .la-square-equal.la-on .la-square-equal__low { animation: la-square-equal-low 0.95s both; }
@keyframes la-square-equal-top {
  0% { transform: none; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.05% { transform: scaleX(1.06); stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  54.74% { transform: none; stroke-dasharray: 0.35 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; stroke-dasharray: 1.05 2; }
}
@keyframes la-square-equal-low {
  0% { transform: none; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.05% { transform: none; stroke-dasharray: 0.35 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  54.74% { transform: scaleX(1.06); stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; stroke-dasharray: 1.05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-square-equal .la-square-equal__top, .la-square-equal .la-square-equal__low { animation: none !important; } }
`

export function SquareEqualIcon({ size = 24, animate, className, ...props }: SquareEqualIconProps) {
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
      className={`la-square-equal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-equal__top" pathLength={1} d="M7 10h10" />
      <path className="la-square-equal__low" pathLength={1} d="M7 14h10" />
    </svg>
  )
}

export default SquareEqualIcon
