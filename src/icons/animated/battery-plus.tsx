import type { SVGProps } from 'react'

export interface BatteryPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Power added: the plus drains away like spent charge, the terminal sparks, and it charges back up stroke by
// stroke, the upright rising from the bottom and the crossbar from the left, each shooting past full; the battery
// jumps as the plus completes.
const css = `
.la-battery-plus__cell { transform-box: view-box; transform-origin: 12px 18px; }
.la-battery-plus__nub { transform-box: fill-box; transform-origin: center; }
.la-battery-plus__up { transform-box: fill-box; transform-origin: 50% 100%; }
.la-battery-plus__cross { transform-box: fill-box; transform-origin: 0% 50%; }
.la-battery-plus:hover .la-battery-plus__cell, .la-battery-plus.la-on .la-battery-plus__cell { animation: la-battery-plus-jolt 1.1s ease-in-out both; }
.la-battery-plus:hover .la-battery-plus__nub, .la-battery-plus.la-on .la-battery-plus__nub { animation: la-battery-plus-spark 1.1s ease-in-out both; }
.la-battery-plus:hover .la-battery-plus__up, .la-battery-plus.la-on .la-battery-plus__up { animation: la-battery-plus-up 1.1s both; }
.la-battery-plus:hover .la-battery-plus__cross, .la-battery-plus.la-on .la-battery-plus__cross { animation: la-battery-plus-cross 1.1s both; }
@keyframes la-battery-plus-jolt {
  0% { transform: none; }
  36.5% { transform: none; }
  39.5% { transform: translateY(-0.7px); }
  43% { transform: translateY(0.35px); }
  46.5% { transform: translateY(-0.15px); }
  50% { transform: none; }
  51.5% { transform: none; }
  54.5% { transform: translateY(-1.4px); }
  58% { transform: translateY(0.7px); }
  61.5% { transform: translateY(-0.3px); }
  65% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-plus-spark {
  0% { transform: none; }
  23.5% { transform: none; }
  26.5% { transform: scaleY(1.5); }
  31% { transform: scaleY(0.85); }
  35% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-plus-up {
  0%, 4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  16%, 28% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; transform: none; animation-timing-function: cubic-bezier(.3, .8, .4, 1); }
  37% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(1.3); animation-timing-function: ease-in-out; }
  45% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(.88); animation-timing-function: ease-in-out; }
  52%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-battery-plus-cross {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  12%, 40% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; transform: none; animation-timing-function: cubic-bezier(.3, .8, .4, 1); }
  52% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleX(1.28); animation-timing-function: ease-in-out; }
  60% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleX(.9); animation-timing-function: ease-in-out; }
  68%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-plus .la-battery-plus__cell, .la-battery-plus .la-battery-plus__nub, .la-battery-plus .la-battery-plus__up, .la-battery-plus .la-battery-plus__cross { animation: none !important; } }
`

export function BatteryPlusIcon({ size = 24, animate, className, ...props }: BatteryPlusIconProps) {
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
      className={`la-battery-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-battery-plus__cell">
        <path className="la-battery-plus__up" pathLength={1} d="M10 9v6" />
        <path d="M12.543 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-3.605" />
        <path className="la-battery-plus__nub" d="M22 14v-4" />
        <path className="la-battery-plus__cross" pathLength={1} d="M7 12h6" />
        <path d="M7.606 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.606" />
      </g>
    </svg>
  )
}

export default BatteryPlusIcon
