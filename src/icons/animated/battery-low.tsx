import type { SVGProps } from 'react'

export interface BatteryLowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Running low: the last bar drains away, the terminal sparks weakly, and the bar sputters back on like a
// dying bulb, off, on, off, before it catches and just holds; the battery gives a feeble shiver.
const css = `
.la-battery-low__cell { transform-box: view-box; transform-origin: 12px 18px; }
.la-battery-low__nub { transform-box: fill-box; transform-origin: center; }
.la-battery-low__bar { transform-box: fill-box; transform-origin: 50% 100%; }
.la-battery-low:hover .la-battery-low__cell, .la-battery-low.la-on .la-battery-low__cell { animation: la-battery-low-shiver 1.05s ease-in-out both; }
.la-battery-low:hover .la-battery-low__nub, .la-battery-low.la-on .la-battery-low__nub { animation: la-battery-low-spark 1.05s ease-in-out both; }
.la-battery-low:hover .la-battery-low__bar, .la-battery-low.la-on .la-battery-low__bar { animation: la-battery-low-sputter 1.05s both; }
@keyframes la-battery-low-shiver {
  0%, 66% { transform: none; }
  70% { transform: translateY(-.8px) rotate(-2.5deg); }
  75% { transform: translateY(-.4px) rotate(2deg); }
  80% { transform: rotate(-1.4deg); }
  85% { transform: rotate(.8deg); }
  91%, 100% { transform: none; }
}
@keyframes la-battery-low-spark {
  0% { transform: none; }
  29.5% { transform: none; }
  32.5% { transform: scaleY(1.35); }
  37% { transform: scaleY(0.895); }
  41% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-low-sputter {
  0%, 4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; transform: none; animation-timing-function: ease-in; }
  20%, 34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; transform: scaleY(.6); animation-timing-function: steps(1, end); }
  43% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 0; transform: scaleY(.6); animation-timing-function: steps(1, end); }
  50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; transform: scaleY(.85); animation-timing-function: steps(1, end); }
  54% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 0; transform: scaleY(.85); animation-timing-function: steps(1, end); }
  62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; transform: scaleY(.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; transform: scaleY(1.15); animation-timing-function: ease-in-out; }
  80%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-low .la-battery-low__cell, .la-battery-low .la-battery-low__nub, .la-battery-low .la-battery-low__bar { animation: none !important; } }
`

export function BatteryLowIcon({ size = 24, animate, className, ...props }: BatteryLowIconProps) {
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
      className={`la-battery-low${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-battery-low__cell">
        <path className="la-battery-low__nub" d="M22 14v-4" />
        <path className="la-battery-low__bar" pathLength={1} d="M6 14v-4" />
        <rect x="2" y="6" width="16" height="12" rx="2" />
      </g>
    </svg>
  )
}

export default BatteryLowIcon
