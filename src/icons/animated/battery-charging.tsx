import type { SVGProps } from 'react'

export interface BatteryChargingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charging: the bolt is sucked back up to its top, then strikes down through the battery like lightning
// and flashes twice; the battery jumps with each flash and the terminal sparks.
const css = `
.la-battery-charging__cell { transform-box: view-box; transform-origin: 12px 18px; }
.la-battery-charging__nub { transform-box: fill-box; transform-origin: center; }
.la-battery-charging:hover .la-battery-charging__cell, .la-battery-charging.la-on .la-battery-charging__cell { animation: la-battery-charging-jolt 1.05s ease-in-out both; }
.la-battery-charging:hover .la-battery-charging__nub, .la-battery-charging.la-on .la-battery-charging__nub { animation: la-battery-charging-spark 1.05s ease-in-out both; }
.la-battery-charging:hover .la-battery-charging__bolt, .la-battery-charging.la-on .la-battery-charging__bolt { animation: la-battery-charging-strike 1.05s both; }
@keyframes la-battery-charging-jolt {
  0% { transform: none; }
  35.5% { transform: none; }
  38.5% { transform: translateY(-1.4px); }
  42% { transform: translateY(0.7px); }
  45.5% { transform: translateY(-0.3px); }
  49% { transform: none; }
  49.5% { transform: none; }
  52.5% { transform: translateY(-0.84px); }
  56% { transform: translateY(0.42px); }
  59.5% { transform: translateY(-0.18px); }
  63% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-charging-spark {
  0% { transform: none; }
  35.5% { transform: none; }
  38.5% { transform: scaleY(1.5); }
  43% { transform: scaleY(0.85); }
  47% { transform: none; }
  49.5% { transform: none; }
  52.5% { transform: scaleY(1.3); }
  57% { transform: scaleY(0.91); }
  61% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-charging-strike {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: ease-in; }
  18%, 27% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  35% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: steps(1, end); }
  42% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: .2; animation-timing-function: steps(1, end); }
  48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: steps(1, end); }
  55% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: .2; animation-timing-function: steps(1, end); }
  61%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-charging .la-battery-charging__cell, .la-battery-charging .la-battery-charging__nub, .la-battery-charging .la-battery-charging__bolt { animation: none !important; } }
`

export function BatteryChargingIcon({ size = 24, animate, className, ...props }: BatteryChargingIconProps) {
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
      className={`la-battery-charging${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-battery-charging__cell">
        <path className="la-battery-charging__bolt" pathLength={1} d="m11 7-3 5h4l-3 5" />
        <path d="M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935" />
        <path className="la-battery-charging__nub" d="M22 14v-4" />
        <path d="M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936" />
      </g>
    </svg>
  )
}

export default BatteryChargingIcon
