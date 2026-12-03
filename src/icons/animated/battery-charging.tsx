import type { SVGProps } from 'react'

export interface BatteryChargingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charging: the bolt is sucked back up to its top, then strikes down through the battery like lightning
// and keeps crackling, kicking out bigger and twisting with each surge; the battery jumps with every surge and the
// terminal sparks.
const css = `
.la-battery-charging__cell { transform-box: view-box; transform-origin: 12px 18px; }
.la-battery-charging__nub { transform-box: fill-box; transform-origin: center; }
.la-battery-charging__bolt { transform-box: fill-box; transform-origin: center; }
.la-battery-charging:hover .la-battery-charging__cell, .la-battery-charging.la-on .la-battery-charging__cell { animation: la-battery-charging-jolt 1.05s ease-in-out both; }
.la-battery-charging:hover .la-battery-charging__nub, .la-battery-charging.la-on .la-battery-charging__nub { animation: la-battery-charging-spark 1.05s ease-in-out both; }
.la-battery-charging:hover .la-battery-charging__bolt, .la-battery-charging.la-on .la-battery-charging__bolt { animation: la-battery-charging-strike 1.05s both; }
@keyframes la-battery-charging-jolt {
  0% { transform: none; }
  26.5% { transform: none; }
  29.5% { transform: translateY(-1.4px); }
  33% { transform: translateY(0.7px); }
  36.5% { transform: translateY(-0.3px); }
  40% { transform: none; }
  42.5% { transform: none; }
  45.5% { transform: translateY(-1.0499999999999998px); }
  49% { transform: translateY(0.5249999999999999px); }
  52.5% { transform: translateY(-0.22499999999999998px); }
  56% { transform: none; }
  57.5% { transform: none; }
  60.5% { transform: translateY(-0.63px); }
  64% { transform: translateY(0.315px); }
  67.5% { transform: translateY(-0.135px); }
  71% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-charging-spark {
  0% { transform: none; }
  26.5% { transform: none; }
  29.5% { transform: scaleY(1.5); }
  34% { transform: scaleY(0.85); }
  38% { transform: none; }
  42.5% { transform: none; }
  45.5% { transform: scaleY(1.375); }
  50% { transform: scaleY(0.8875); }
  54% { transform: none; }
  57.5% { transform: none; }
  60.5% { transform: scaleY(1.225); }
  65% { transform: scaleY(0.9325); }
  69% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-charging-strike {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  13%, 19% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  27% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(1.28) rotate(-9deg); animation-timing-function: ease-in-out; }
  38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(.94) rotate(5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(1.2) rotate(8deg); animation-timing-function: ease-in-out; }
  53% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(.96) rotate(-4deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(1.1) rotate(-4deg); animation-timing-function: ease-in-out; }
  70% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(.98) rotate(1deg); animation-timing-function: ease-in-out; }
  80%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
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
