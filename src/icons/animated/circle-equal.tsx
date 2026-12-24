import { type SVGProps } from 'react'

export interface CircleEqualIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Made equal: the two bars are out of balance, the top one long and the bottom one short, then the other way round;
// the difference runs out and they come to rest at exactly the same length.
const css = `
.la-circle-equal .la-circle-equal__top, .la-circle-equal .la-circle-equal__low { transform-box: view-box; transform-origin: 7px 12px; }
.la-circle-equal:hover .la-circle-equal__top, .la-circle-equal.la-on .la-circle-equal__top { animation: la-circle-equal-top 0.95s both; }
.la-circle-equal:hover .la-circle-equal__low, .la-circle-equal.la-on .la-circle-equal__low { animation: la-circle-equal-low 0.95s both; }
@keyframes la-circle-equal-top {
  0% { transform: none; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.05% { transform: scaleX(1.12); stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  54.74% { transform: none; stroke-dasharray: 0.35 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; stroke-dasharray: 1.05 2; }
}
@keyframes la-circle-equal-low {
  0% { transform: none; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.05% { transform: none; stroke-dasharray: 0.35 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  54.74% { transform: scaleX(1.12); stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; stroke-dasharray: 1.05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-equal .la-circle-equal__top, .la-circle-equal .la-circle-equal__low { animation: none !important; } }
`

export function CircleEqualIcon({ size = 24, animate, className, ...props }: CircleEqualIconProps) {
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
      className={`la-circle-equal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <path className="la-circle-equal__top" pathLength={1} d="M7 10h10" />
      <path className="la-circle-equal__low" pathLength={1} d="M7 14h10" />
    </svg>
  )
}

export default CircleEqualIcon
