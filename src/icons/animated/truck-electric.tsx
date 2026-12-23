import type { SVGProps } from 'react'

export interface TruckElectricIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Instant torque: the bolt tilts back, strikes down into the truck and flashes, and the truck launches off the
// line, front wheels in the air, before it drops back level.
const css = `
.la-truck-electric__truck { transform-box: view-box; transform-origin: 7px 21px; }
.la-truck-electric__bolt { transform-box: fill-box; transform-origin: center; }
.la-truck-electric:hover .la-truck-electric__truck, .la-truck-electric.la-on .la-truck-electric__truck { animation: la-truck-electric-launch 1.15s both; }
.la-truck-electric:hover .la-truck-electric__bolt, .la-truck-electric.la-on .la-truck-electric__bolt { animation: la-truck-electric-strike 1.15s both, la-truck-electric-flash 1.15s steps(1, end) both; }
@keyframes la-truck-electric-launch {
  0%, 28% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  45%, 60% { transform: translateX(1.3px) rotate(-9deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-truck-electric-flash {
  0%, 28% { opacity: 1; }
  34% { opacity: 0; }
  40% { opacity: 1; }
  46% { opacity: 0; }
  52%, 100% { opacity: 1; }
}
@keyframes la-truck-electric-strike {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  15%, 19% { transform: translate(1.2px, -.4px) rotate(22deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28%, 41% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-truck-electric .la-truck-electric__truck, .la-truck-electric .la-truck-electric__bolt { animation: none !important; } }
`

export function TruckElectricIcon({ size = 24, animate, className, ...props }: TruckElectricIconProps) {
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
      className={`la-truck-electric${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-truck-electric__truck">
        <path d="M14 19V7a2 2 0 0 0-2-2H9" />
        <path d="M15 19H9" />
        <path d="M19 19h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 9.38a1 1 0 0 0-.78-.38H14" />
        <path d="M2 13v5a1 1 0 0 0 1 1h2" />
        <path className="la-truck-electric__bolt" d="M4 3 2.15 5.15a.495.495 0 0 0 .35.86h2.15a.47.47 0 0 1 .35.86L3 9.02" />
        <circle cx="17" cy="19" r="2" />
        <circle cx="7" cy="19" r="2" />
      </g>
    </svg>
  )
}

export default TruckElectricIcon
