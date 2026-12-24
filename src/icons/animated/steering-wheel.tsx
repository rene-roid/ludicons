import type { SVGProps } from 'react'

export interface SteeringWheelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taking a bend: the wheel is turned hard over to the left, held through the curve, and runs back to straight ahead.
const css = `
.la-steering-wheel .la-steering-wheel__wheel { transform-box: view-box; transform-origin: 12px 12px; }
.la-steering-wheel:hover .la-steering-wheel__wheel, .la-steering-wheel.la-on .la-steering-wheel__wheel { animation: la-steering-wheel-wheel 0.95s both; }
@keyframes la-steering-wheel-wheel {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  40%, 49.47% { transform: rotate(-80deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  97.89%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-steering-wheel .la-steering-wheel__wheel { animation: none !important; } }
`

export function SteeringWheelIcon({ size = 24, animate, className, ...props }: SteeringWheelIconProps) {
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
      className={`la-steering-wheel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <g className="la-steering-wheel__wheel">
        <path d="M10.07 11.483 2.341 9.412" />
        <path d="M12 22v-8" />
        <path d="m13.933 11.483 7.728-2.071" />
      </g>
      <circle cx="12" cy="12" r="2" />
    </svg>
  )
}

export default SteeringWheelIcon
