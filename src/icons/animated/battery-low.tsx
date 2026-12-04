import type { SVGProps } from 'react'

export interface BatteryLowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Low battery warning: the last bar drains down to a stub and blinks like a warning light, off, on, off, on,
// the battery flinching with each beep; then it scrapes together enough to crawl back up to its level, slowly,
// with no bounce left in it, and the battery sags with relief.
const css = `
.la-battery-low__cell { transform-box: view-box; transform-origin: 12px 18px; }
.la-battery-low__bar { transform-box: fill-box; transform-origin: 50% 100%; }
.la-battery-low:hover .la-battery-low__cell, .la-battery-low.la-on .la-battery-low__cell { animation: la-battery-low-beep 1.3s both; }
.la-battery-low:hover .la-battery-low__bar, .la-battery-low.la-on .la-battery-low__bar { animation: la-battery-low-warn 1.3s both; }
@keyframes la-battery-low-beep {
  0%, 35% { transform: none; animation-timing-function: ease-out; }
  37% { transform: translateX(-.9px) rotate(-2.5deg); animation-timing-function: ease-in-out; }
  41% { transform: translateX(.5px) rotate(1.2deg); animation-timing-function: ease-in-out; }
  45%, 51% { transform: none; animation-timing-function: ease-out; }
  53% { transform: translateX(-.9px) rotate(-2.5deg); animation-timing-function: ease-in-out; }
  57% { transform: translateX(.5px) rotate(1.2deg); animation-timing-function: ease-in-out; }
  61%, 84% { transform: none; animation-timing-function: ease-in-out; }
  90% { transform: translateY(.9px); animation-timing-function: ease-in-out; }
  95% { transform: translateY(-.2px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-battery-low-warn {
  0%, 3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: ease-in; }
  20% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .72; opacity: 1; animation-timing-function: steps(1, end); }
  30% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .72; opacity: 0; animation-timing-function: steps(1, end); }
  36% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .72; opacity: 1; animation-timing-function: steps(1, end); }
  46% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .72; opacity: 0; animation-timing-function: steps(1, end); }
  52% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .72; opacity: 1; animation-timing-function: ease-in-out; }
  60% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .72; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-low .la-battery-low__cell, .la-battery-low .la-battery-low__bar { animation: none !important; } }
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
        <path d="M22 14v-4" />
        <path className="la-battery-low__bar" pathLength={1} d="M6 14v-4" />
        <rect x="2" y="6" width="16" height="12" rx="2" />
      </g>
    </svg>
  )
}

export default BatteryLowIcon
