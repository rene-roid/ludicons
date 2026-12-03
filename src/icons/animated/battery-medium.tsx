import type { SVGProps } from 'react'

export interface BatteryMediumIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Half charged: the two bars drain away from the right, power comes in at the terminal, and they charge
// back up one by one from the left, each shooting past full and settling as the battery jumps; the third slot
// stays empty.
const css = `
.la-battery-medium__cell { transform-box: view-box; transform-origin: 12px 18px; }
.la-battery-medium__nub { transform-box: fill-box; transform-origin: center; }
.la-battery-medium__bar-0, .la-battery-medium__bar-1 { transform-box: fill-box; transform-origin: 50% 100%; }
.la-battery-medium:hover .la-battery-medium__cell, .la-battery-medium.la-on .la-battery-medium__cell { animation: la-battery-medium-jolt 1.1s ease-in-out both; }
.la-battery-medium:hover .la-battery-medium__nub, .la-battery-medium.la-on .la-battery-medium__nub { animation: la-battery-medium-spark 1.1s ease-in-out both; }
.la-battery-medium:hover .la-battery-medium__bar-0, .la-battery-medium.la-on .la-battery-medium__bar-0 { animation: la-battery-medium-bar-0 1.1s both; }
.la-battery-medium:hover .la-battery-medium__bar-1, .la-battery-medium.la-on .la-battery-medium__bar-1 { animation: la-battery-medium-bar-1 1.1s both; }
@keyframes la-battery-medium-jolt {
  0% { transform: none; }
  45.5% { transform: none; }
  48.5% { transform: translateY(-0.77px); }
  52% { transform: translateY(0.385px); }
  55.5% { transform: translateY(-0.165px); }
  59% { transform: none; }
  58.5% { transform: none; }
  61.5% { transform: translateY(-1.1199999999999999px); }
  65% { transform: translateY(0.5599999999999999px); }
  68.5% { transform: translateY(-0.24px); }
  72% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-medium-spark {
  0% { transform: none; }
  33.5% { transform: none; }
  36.5% { transform: scaleY(1.5); }
  41% { transform: scaleY(0.85); }
  45% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-medium-bar-0 {
  0%, 6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  16%, 37% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; transform: none; animation-timing-function: cubic-bezier(.3, .8, .4, 1); }
  46% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(1.3); animation-timing-function: ease-in-out; }
  54% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(.88); animation-timing-function: ease-in-out; }
  61%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-battery-medium-bar-1 {
  0%, 2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  12%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; transform: none; animation-timing-function: cubic-bezier(.3, .8, .4, 1); }
  59% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(1.3); animation-timing-function: ease-in-out; }
  67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(.88); animation-timing-function: ease-in-out; }
  74%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-medium .la-battery-medium__cell, .la-battery-medium .la-battery-medium__nub, .la-battery-medium .la-battery-medium__bar-0, .la-battery-medium .la-battery-medium__bar-1 { animation: none !important; } }
`

export function BatteryMediumIcon({ size = 24, animate, className, ...props }: BatteryMediumIconProps) {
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
      className={`la-battery-medium${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-battery-medium__cell">
        <path className="la-battery-medium__bar-1" pathLength={1} d="M10 14v-4" />
        <path className="la-battery-medium__nub" d="M22 14v-4" />
        <path className="la-battery-medium__bar-0" pathLength={1} d="M6 14v-4" />
        <rect x="2" y="6" width="16" height="12" rx="2" />
      </g>
    </svg>
  )
}

export default BatteryMediumIcon
