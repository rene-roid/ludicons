import { useId, type SVGProps } from 'react'

export interface ShieldUserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The guard drops out of sight behind the shield as it leans back, stays down while it bashes forward, then stands
// up again.
const css = `
.la-shield-user .la-shield-user__guard { transform-box: view-box; transform-origin: 12px 22px; }
.la-shield-user:hover .la-shield-user__guard, .la-shield-user.la-on .la-shield-user__guard { animation: la-shield-user-guard 1s both; }
.la-shield-user:hover .la-shield-user__user, .la-shield-user.la-on .la-shield-user__user { animation: la-shield-user-duck 1s both; }
@keyframes la-shield-user-guard {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: translateX(1.5px) rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-user-duck {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .5); }
  30%, 50% { transform: translateY(16px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-user .la-shield-user__guard, .la-shield-user .la-shield-user__user { animation: none !important; } }
`

export function ShieldUserIcon({ size = 24, animate, className, ...props }: ShieldUserIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-shield-user${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-shield-user-${id}`}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </clipPath>
      </defs>
      <g className="la-shield-user__guard">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <g clipPath={`url(#la-shield-user-${id})`}>
          <g className="la-shield-user__user">
            <path d="M6.376 18.91a6 6 0 0 1 11.249.003" />
            <circle cx="12" cy="11" r="4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ShieldUserIcon
