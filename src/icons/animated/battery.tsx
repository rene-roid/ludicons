import type { SVGProps } from 'react'

export interface BatteryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dead battery: it is shaken hard to squeeze out the last of its charge, a bar sputters on for a blink and
// dies, and the battery faints: it keels over and drops with a thud, lies there a beat, then picks itself up.
const css = `
.la-battery__cell { transform-box: view-box; transform-origin: 12px 12px; }
.la-battery__fx-bar { opacity: 0; transform-box: fill-box; transform-origin: 50% 100%; }
.la-battery:hover .la-battery__cell, .la-battery.la-on .la-battery__cell { animation: la-battery-faint 1.3s both; }
.la-battery:hover .la-battery__fx-bar, .la-battery.la-on .la-battery__fx-bar { animation: la-battery-flicker 1.3s both; }
@keyframes la-battery-faint {
  0% { transform: none; animation-timing-function: ease-in-out; }
  5% { transform: rotate(-9deg); animation-timing-function: ease-in-out; }
  10% { transform: rotate(9deg); animation-timing-function: ease-in-out; }
  15% { transform: rotate(-9deg); animation-timing-function: ease-in-out; }
  20% { transform: rotate(7deg); animation-timing-function: ease-in-out; }
  25% { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  30%, 52% { transform: none; animation-timing-function: ease-in-out; }
  58% { transform: translateY(-.8px) rotate(3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(3.2px) rotate(-7deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { transform: translateY(2.4px) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74%, 82% { transform: translateY(3px) rotate(-6deg); animation-timing-function: ease-in-out; }
  93% { transform: translateY(-.3px) rotate(.6deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-battery-flicker {
  0%, 31% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  39% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  50% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  51%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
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
