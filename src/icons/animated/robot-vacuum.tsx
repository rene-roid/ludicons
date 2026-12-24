import { type SVGProps } from 'react'

export interface RobotVacuumIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cleaning: the turret on top turns once all the way round to map the room while the two side brushes at the front
// whisk to and fro.
const css = `
.la-robot-vacuum .la-robot-vacuum__sensor { transform-box: view-box; transform-origin: 12px 12px; }
.la-robot-vacuum .la-robot-vacuum__left { transform-box: view-box; transform-origin: 5.5px 5.5px; }
.la-robot-vacuum .la-robot-vacuum__right { transform-box: view-box; transform-origin: 18.5px 5.5px; }
.la-robot-vacuum:hover .la-robot-vacuum__sensor, .la-robot-vacuum.la-on .la-robot-vacuum__sensor { animation: la-robot-vacuum-sensor 0.95s both; }
.la-robot-vacuum:hover .la-robot-vacuum__left, .la-robot-vacuum.la-on .la-robot-vacuum__left { animation: la-robot-vacuum-left 0.95s both; }
.la-robot-vacuum:hover .la-robot-vacuum__right, .la-robot-vacuum.la-on .la-robot-vacuum__right { animation: la-robot-vacuum-right 0.95s both; }
@keyframes la-robot-vacuum-sensor {
  0%, 3.16% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94.74% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  95.79%, 100% { transform: none; }
}
@keyframes la-robot-vacuum-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.68% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30.53% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.37% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64.21% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90.53%, 100% { transform: none; }
}
@keyframes la-robot-vacuum-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.68% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30.53% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.37% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64.21% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90.53%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-robot-vacuum .la-robot-vacuum__sensor, .la-robot-vacuum .la-robot-vacuum__left, .la-robot-vacuum .la-robot-vacuum__right { animation: none !important; } }
`

export function RobotVacuumIcon({ size = 24, animate, className, ...props }: RobotVacuumIconProps) {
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
      className={`la-robot-vacuum${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 12h.01" />
      <g className="la-robot-vacuum__sensor">
        <path d="M17 12a5 5 0 0 0-10 0" />
        <path d="M11 17h2" />
      </g>
      <g className="la-robot-vacuum__right">
        <path d="M19 2v2.8" />
        <path d="M22 5h-2.8" />
      </g>
      <g className="la-robot-vacuum__left">
        <path d="M2 5h2.8" />
        <path d="M5 2v2.8" />
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default RobotVacuumIcon
