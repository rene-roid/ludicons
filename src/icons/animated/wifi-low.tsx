import type { SVGProps } from 'react'

export interface WifiLowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the air, as in wifi: the dot beats once and its only wave narrows to its middle and opens out wide again.
const css = `
.la-wifi-low:hover .la-wifi-low__dot, .la-wifi-low.la-on .la-wifi-low__dot { animation: la-wifi-low-dot 0.9s both; }
.la-wifi-low:hover .la-wifi-low__near, .la-wifi-low.la-on .la-wifi-low__near { animation: la-wifi-low-near 0.9s both; }
@keyframes la-wifi-low-dot {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 100% { stroke-width: 2px; }
}
@keyframes la-wifi-low-near {
  0%, 6% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30% { transform: translateY(1.2px); stroke-dasharray: 0.32 3; stroke-dashoffset: -0.34; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  82.80000000000001%, 100% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-low .la-wifi-low__dot, .la-wifi-low .la-wifi-low__near { animation: none !important; } }
`

export function WifiLowIcon({ size = 24, animate, className, ...props }: WifiLowIconProps) {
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
      className={`la-wifi-low${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-wifi-low__dot" d="M12 20h.01" />
      <path className="la-wifi-low__near" pathLength={1} d="M8.5 16.429a5 5 0 0 1 7 0" />
    </svg>
  )
}

export default WifiLowIcon
