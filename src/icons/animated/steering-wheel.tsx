import type { SVGProps } from 'react'

export interface SteeringWheelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Beep beep! Somebody is in the way: the horn in the hub is punched twice, each time sounding a ring between the
// spokes, and then two hands grab the rim and haul the wheel hard over to swerve round
// them before it runs back to straight ahead.
const css = `
.la-steering-wheel .la-steering-wheel__wheel, .la-steering-wheel .la-steering-wheel__hub, .la-steering-wheel .la-steering-wheel__fx-beep { transform-box: view-box; transform-origin: 12px 12px; }
.la-steering-wheel .la-steering-wheel__fx-beep, .la-steering-wheel .la-steering-wheel__fx-hands { opacity: 0; }
.la-steering-wheel:hover .la-steering-wheel__fx-hands, .la-steering-wheel.la-on .la-steering-wheel__fx-hands { animation: la-steering-wheel-fx-hands 1.2s both; }
.la-steering-wheel:hover .la-steering-wheel__wheel, .la-steering-wheel.la-on .la-steering-wheel__wheel { animation: la-steering-wheel-wheel 1.2s both; }
.la-steering-wheel:hover .la-steering-wheel__hub, .la-steering-wheel.la-on .la-steering-wheel__hub { animation: la-steering-wheel-hub 1.2s both; }
.la-steering-wheel:hover .la-steering-wheel__fx-beep, .la-steering-wheel.la-on .la-steering-wheel__fx-beep { animation: la-steering-wheel-fx-beep 1.2s both; }
@keyframes la-steering-wheel-fx-hands {
  0% { opacity: 0; stroke-width: 2px; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.17%, 86.67% { opacity: 1; stroke-width: 4.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { opacity: 1; stroke-width: 2px; animation-timing-function: steps(1, end); }
  95.08%, 100% { opacity: 0; stroke-width: 2px; }
}
@keyframes la-steering-wheel-wheel {
  0%, 35.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.83% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.5%, 65% { transform: rotate(-125deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-steering-wheel-hub {
  0% { transform: none; fill: transparent; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  4.17% { transform: scale(1.45); fill: currentColor; animation-timing-function: steps(1, end); }
  14.17% { transform: none; fill: transparent; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17% { transform: scale(1.45); fill: currentColor; animation-timing-function: steps(1, end); }
  33.33%, 100% { transform: none; fill: transparent; }
}
@keyframes la-steering-wheel-fx-beep {
  0% { opacity: 0; transform: scale(.85); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: scale(.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.33% { opacity: 1; transform: scale(1.08); animation-timing-function: steps(1, end); }
  13.75% { opacity: 0; transform: scale(1.08); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scale(.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.5% { opacity: 1; transform: scale(1.08); animation-timing-function: steps(1, end); }
  32.92%, 100% { opacity: 0; transform: scale(1.08); }
}
@media (prefers-reduced-motion: reduce) { .la-steering-wheel .la-steering-wheel__fx-hands, .la-steering-wheel .la-steering-wheel__wheel, .la-steering-wheel .la-steering-wheel__hub, .la-steering-wheel .la-steering-wheel__fx-beep { animation: none !important; } }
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
        <path className="la-steering-wheel__fx-hands" d="M6.00 5.56A8.8 8.8 0 0 1 7.21 4.62M16.79 4.62A8.8 8.8 0 0 1 18.00 5.56" />
      </g>
      <circle className="la-steering-wheel__hub" cx="12" cy="12" r="2" />
      <path className="la-steering-wheel__fx-beep" d="M7.47 8.06A6 6 0 0 1 16.53 8.06M17.87 13.25A6 6 0 0 1 14.63 17.39M9.37 17.39A6 6 0 0 1 6.13 13.25" />
    </svg>
  )
}

export default SteeringWheelIcon
