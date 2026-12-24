import { type SVGProps } from 'react'

export interface SquareActivityIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heart monitor: a wide blank sweeps across the trace from left to right, wiping the old heartbeat away while the new
// one is drawn right behind it.
const css = `
.la-square-activity:hover .la-square-activity__line, .la-square-activity.la-on .la-square-activity__line { animation: la-square-activity-line 0.95s both; }
@keyframes la-square-activity-line {
  0% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, .15, .6, .85); }
  100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 1.55; }
}
@media (prefers-reduced-motion: reduce) { .la-square-activity .la-square-activity__line { animation: none !important; } }
`

export function SquareActivityIcon({ size = 24, animate, className, ...props }: SquareActivityIconProps) {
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
      className={`la-square-activity${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-activity__line" pathLength={1} d="M17 12h-2l-2 5-2-10-2 5H7" />
    </svg>
  )
}

export default SquareActivityIcon
