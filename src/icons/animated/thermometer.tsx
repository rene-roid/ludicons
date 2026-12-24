import { type SVGProps } from 'react'

export interface ThermometerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Getting warmer: the bulb fills, the mercury climbs the tube in three steps until it is full to the top, and after a
// beat it sinks all the way back into the bulb.
const css = `
.la-thermometer .la-thermometer__fx-bulb, .la-thermometer .la-thermometer__fx-mercury { opacity: 0; }
.la-thermometer .la-thermometer__fx-bulb { transform-box: view-box; transform-origin: 12px 18px; }
.la-thermometer:hover .la-thermometer__fx-bulb, .la-thermometer.la-on .la-thermometer__fx-bulb { animation: la-thermometer-bulb 1.05s both; }
.la-thermometer:hover .la-thermometer__fx-mercury, .la-thermometer.la-on .la-thermometer__fx-mercury { animation: la-thermometer-mercury 1.05s both; }
@keyframes la-thermometer-bulb {
  0% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  12.38%, 83.81% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.57% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  98.67%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-thermometer-mercury {
  0% { opacity: 0; stroke-dasharray: 1 300; animation-timing-function: steps(1, end); }
  8.57% { opacity: 1; stroke-dasharray: 1 300; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22.86%, 27.62% { opacity: 1; stroke-dasharray: 34 300; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  40.95%, 45.71% { opacity: 1; stroke-dasharray: 66 300; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  59.05%, 66.67% { opacity: 1; stroke-dasharray: 100 300; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43% { opacity: 1; stroke-dasharray: 1 300; animation-timing-function: steps(1, end); }
  91.52%, 100% { opacity: 0; stroke-dasharray: 1 300; }
}
@media (prefers-reduced-motion: reduce) { .la-thermometer .la-thermometer__fx-bulb, .la-thermometer .la-thermometer__fx-mercury { animation: none !important; } }
`

export function ThermometerIcon({ size = 24, animate, className, ...props }: ThermometerIconProps) {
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
      className={`la-thermometer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0" />
      <circle className="la-thermometer__fx-bulb" cx="12" cy="18" r="3.6" fill="currentColor" stroke="none" />
      <path className="la-thermometer__fx-mercury" pathLength={100} strokeLinecap="butt" strokeWidth={2.6} d="M12 16V3.6" />
    </svg>
  )
}

export default ThermometerIcon
