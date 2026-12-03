import type { SVGProps } from 'react'

export interface BatteryChargingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charging: the bolt is sucked back up to its top, then strikes back in all at once, huge, and slams down
// into place so the battery jumps hard; then it crackles, twitching side to side, and the battery jumps again with
// each crackle while the terminal sparks.
const css = `
.la-battery-charging__cell { transform-box: view-box; transform-origin: 12px 18px; }
.la-battery-charging__nub { transform-box: fill-box; transform-origin: center; }
.la-battery-charging__bolt { transform-box: fill-box; transform-origin: center; }
.la-battery-charging:hover .la-battery-charging__cell, .la-battery-charging.la-on .la-battery-charging__cell { animation: la-battery-charging-jolt .95s ease-in-out both; }
.la-battery-charging:hover .la-battery-charging__nub, .la-battery-charging.la-on .la-battery-charging__nub { animation: la-battery-charging-spark .95s ease-in-out both; }
.la-battery-charging:hover .la-battery-charging__bolt, .la-battery-charging.la-on .la-battery-charging__bolt { animation: la-battery-charging-strike .95s both; }
@keyframes la-battery-charging-jolt {
  0% { transform: none; }
  29.5% { transform: none; }
  32.5% { transform: translateY(-2.2399999999999998px); }
  36% { transform: translateY(1.1199999999999999px); }
  39.5% { transform: translateY(-0.48px); }
  43% { transform: none; }
  60.5% { transform: none; }
  63.5% { transform: translateY(-1.1199999999999999px); }
  67% { transform: translateY(0.5599999999999999px); }
  70.5% { transform: translateY(-0.24px); }
  74% { transform: none; }
  72.5% { transform: none; }
  75.5% { transform: translateY(-0.7px); }
  79% { transform: translateY(0.35px); }
  82.5% { transform: translateY(-0.15px); }
  86% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-charging-spark {
  0% { transform: none; }
  29.5% { transform: none; }
  32.5% { transform: scaleY(1.8); }
  37% { transform: scaleY(0.76); }
  41% { transform: none; }
  60.5% { transform: none; }
  63.5% { transform: scaleY(1.4); }
  68% { transform: scaleY(0.88); }
  72% { transform: none; }
  72.5% { transform: none; }
  75.5% { transform: scaleY(1.25); }
  80% { transform: scaleY(0.925); }
  84% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-charging-strike {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  12% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; transform: none; animation-timing-function: steps(1, end); }
  24% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translateY(-1.5px) scale(1.6) rotate(-12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translateY(.6px) scale(.8, .74); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(1.14) rotate(6deg); animation-timing-function: ease-in-out; }
  48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(.95) rotate(-3deg); animation-timing-function: ease-in-out; }
  56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in-out; }
  61% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: rotate(-11deg) scale(1.1); animation-timing-function: ease-in-out; }
  67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: rotate(9deg); animation-timing-function: ease-in-out; }
  73% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: rotate(-6deg) scale(1.05); animation-timing-function: ease-in-out; }
  80% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: rotate(3deg); animation-timing-function: ease-in-out; }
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
