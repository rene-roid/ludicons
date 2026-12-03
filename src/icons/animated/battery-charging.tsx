import type { SVGProps } from 'react'

export interface BatteryChargingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charging: the bolt is sucked back up to its top, then falls from above and strikes down through the
// battery like lightning, and keeps hammering power in, squashing down with each surge; the battery jumps with
// every surge, each weaker than the last, and the terminal sparks.
const css = `
.la-battery-charging__cell { transform-box: view-box; transform-origin: 12px 18px; }
.la-battery-charging__nub { transform-box: fill-box; transform-origin: center; }
.la-battery-charging__bolt { transform-box: fill-box; transform-origin: 50% 100%; }
.la-battery-charging:hover .la-battery-charging__cell, .la-battery-charging.la-on .la-battery-charging__cell { animation: la-battery-charging-jolt 1.05s ease-in-out both; }
.la-battery-charging:hover .la-battery-charging__nub, .la-battery-charging.la-on .la-battery-charging__nub { animation: la-battery-charging-spark 1.05s ease-in-out both; }
.la-battery-charging:hover .la-battery-charging__bolt, .la-battery-charging.la-on .la-battery-charging__bolt { animation: la-battery-charging-strike 1.05s both; }
@keyframes la-battery-charging-jolt {
  0% { transform: none; }
  28.5% { transform: none; }
  31.5% { transform: translateY(-1.4px); }
  35% { transform: translateY(0.7px); }
  38.5% { transform: translateY(-0.3px); }
  42% { transform: none; }
  44.5% { transform: none; }
  47.5% { transform: translateY(-1.0499999999999998px); }
  51% { transform: translateY(0.5249999999999999px); }
  54.5% { transform: translateY(-0.22499999999999998px); }
  58% { transform: none; }
  59.5% { transform: none; }
  62.5% { transform: translateY(-0.7px); }
  66% { transform: translateY(0.35px); }
  69.5% { transform: translateY(-0.15px); }
  73% { transform: none; }
  75.5% { transform: none; }
  78.5% { transform: translateY(-0.42px); }
  82% { transform: translateY(0.21px); }
  85.5% { transform: translateY(-0.09px); }
  89% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-charging-spark {
  0% { transform: none; }
  28.5% { transform: none; }
  31.5% { transform: scaleY(1.5); }
  36% { transform: scaleY(0.85); }
  40% { transform: none; }
  44.5% { transform: none; }
  47.5% { transform: scaleY(1.375); }
  52% { transform: scaleY(0.8875); }
  56% { transform: none; }
  59.5% { transform: none; }
  62.5% { transform: scaleY(1.25); }
  67% { transform: scaleY(0.925); }
  71% { transform: none; }
  75.5% { transform: none; }
  78.5% { transform: scaleY(1.15); }
  83% { transform: scaleY(0.955); }
  87% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-charging-strike {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  11% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; transform: none; animation-timing-function: steps(1, end); }
  12% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; transform: translateY(-3px); animation-timing-function: cubic-bezier(.55, 0, 1, .6); }
  28% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translateY(1px) scale(1.25, .82); animation-timing-function: ease-in-out; }
  39% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translateY(-.8px) scale(.92, 1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translateY(.9px) scale(1.2, .85); animation-timing-function: ease-in-out; }
  54% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translateY(-.6px) scale(.95, 1.06); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translateY(.6px) scale(1.12, .9); animation-timing-function: ease-in-out; }
  70% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translateY(-.3px) scale(.97, 1.03); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translateY(.3px) scale(1.05, .96); animation-timing-function: ease-in-out; }
  88%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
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
