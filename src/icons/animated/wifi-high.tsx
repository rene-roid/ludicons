import type { SVGProps } from 'react'

export interface WifiHighIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the air, as in wifi: the dot beats once and a signal goes out through the two waves, one after the other:
// each narrows to its middle and opens out wide again.
const css = `
.la-wifi-high:hover .la-wifi-high__dot, .la-wifi-high.la-on .la-wifi-high__dot { animation: la-wifi-high-dot 0.9s both; }
.la-wifi-high:hover .la-wifi-high__near, .la-wifi-high.la-on .la-wifi-high__near { animation: la-wifi-high-near 0.9s both; }
.la-wifi-high:hover .la-wifi-high__mid, .la-wifi-high.la-on .la-wifi-high__mid { animation: la-wifi-high-mid 0.9s both; }
@keyframes la-wifi-high-dot {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 100% { stroke-width: 2px; }
}
@keyframes la-wifi-high-near {
  0%, 4% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  25% { transform: translateY(1.2px); stroke-dasharray: 0.32 3; stroke-dashoffset: -0.34; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  71.19999999999999%, 100% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-wifi-high-mid {
  0%, 20% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41% { transform: translateY(1.2px); stroke-dasharray: 0.32 3; stroke-dashoffset: -0.34; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  87.19999999999999%, 100% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-high .la-wifi-high__dot, .la-wifi-high .la-wifi-high__near, .la-wifi-high .la-wifi-high__mid { animation: none !important; } }
`

export function WifiHighIcon({ size = 24, animate, className, ...props }: WifiHighIconProps) {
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
      className={`la-wifi-high${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-wifi-high__dot" d="M12 20h.01" />
      <path className="la-wifi-high__mid" pathLength={1} d="M5 12.859a10 10 0 0 1 14 0" />
      <path className="la-wifi-high__near" pathLength={1} d="M8.5 16.429a5 5 0 0 1 7 0" />
    </svg>
  )
}

export default WifiHighIcon
