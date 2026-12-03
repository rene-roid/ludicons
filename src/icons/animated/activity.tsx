import type { SVGProps } from 'react'

export interface ActivityIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-activity:hover .la-line, .la-activity.la-on .la-line { animation: la-activity-draw .9s ease-out both; }
@keyframes la-activity-draw {
  from { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  to   { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-activity .la-line { animation: none !important; } }
`

export function ActivityIcon({ size = 24, animate, className, ...props }: ActivityIconProps) {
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
      className={`la-activity${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path
        className="la-line"
        pathLength={1}
        d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"
      />
    </svg>
  )
}

export default ActivityIcon
