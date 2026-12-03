import type { SVGProps } from 'react'

export interface BatteryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dead battery: it is shaken hard to squeeze out the last of its charge, a bar sputters on, holds for a
// moment, then drains away to nothing, and the battery slumps.
const css = `
.la-battery__cell { transform-box: view-box; transform-origin: 12px 12px; }
.la-battery__fx-bar { opacity: 0; transform-box: fill-box; transform-origin: 50% 100%; }
.la-battery:hover .la-battery__cell, .la-battery.la-on .la-battery__cell { animation: la-battery-shake 1.15s ease-in-out both; }
.la-battery:hover .la-battery__fx-bar, .la-battery.la-on .la-battery__fx-bar { animation: la-battery-flicker 1.15s both; }
@keyframes la-battery-shake {
  0% { transform: none; }
  6% { transform: rotate(-9deg); }
  12% { transform: rotate(9deg); }
  18% { transform: rotate(-9deg); }
  24% { transform: rotate(8deg); }
  30% { transform: rotate(-6deg); }
  36% { transform: rotate(3deg); }
  42%, 76% { transform: none; }
  84% { transform: translateY(1.2px) scale(1.02, .88); }
  92% { transform: translateY(-.2px) scale(1, 1.01); }
  100% { transform: none; }
}
@keyframes la-battery-flicker {
  0%, 42% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(.6); animation-timing-function: steps(1, end); }
  44% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(.6); animation-timing-function: steps(1, end); }
  48% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(.6); animation-timing-function: steps(1, end); }
  51% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(1.12); animation-timing-function: ease-in-out; }
  63%, 67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; transform: none; animation-timing-function: steps(1, end); }
  79%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-battery .la-battery__cell, .la-battery .la-battery__fx-bar { animation: none !important; } }
`

export function BatteryIcon({ size = 24, animate, className, ...props }: BatteryIconProps) {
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
      className={`la-battery${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-battery__cell">
        <path d="M22 14v-4" />
        <rect x="2" y="6" width="16" height="12" rx="2" />
        {/* the last of the charge: only exists while it is shaken */}
        <path className="la-battery__fx-bar" pathLength={1} d="M6 14v-4" />
      </g>
    </svg>
  )
}

export default BatteryIcon
