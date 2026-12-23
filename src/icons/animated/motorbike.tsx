import type { SVGProps } from 'react'

export interface MotorbikeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Wheelie: it rolls back, opens the throttle and rears up on its back wheel, rides the
// balance point for a beat, then the front wheel drops back onto the road.
const css = `
.la-motorbike__bike { transform-box: view-box; transform-origin: 5px 17px; }
.la-motorbike:hover .la-motorbike__bike, .la-motorbike.la-on .la-motorbike__bike { animation: la-motorbike-bike 1.15s both; }
@keyframes la-motorbike-bike {
  0% { transform: none; animation-timing-function: ease-in-out; }
  15% { transform: translateX(-1.5px) rotate(2deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  40% { transform: translateX(2px) rotate(-32deg); animation-timing-function: ease-in-out; }
  56% { transform: translateX(2.6px) rotate(-29deg); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  74% { transform: translateX(1.6px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-motorbike .la-motorbike__bike { animation: none !important; } }
`

export function MotorbikeIcon({ size = 24, animate, className, ...props }: MotorbikeIconProps) {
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
      className={`la-motorbike${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-motorbike__bike">
        <path d="m18 14-1-3" />
        <path d="m3 9 6 2a2 2 0 0 1 2-2h2a2 2 0 0 1 1.99 1.81" />
        <path d="M8 17h3a1 1 0 0 0 1-1 6 6 0 0 1 6-6 1 1 0 0 0 1-1v-.75A5 5 0 0 0 17 5" />
        <circle cx="19" cy="17" r="3" />
        <circle cx="5" cy="17" r="3" />
      </g>
    </svg>
  )
}

export default MotorbikeIcon
