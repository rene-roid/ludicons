import type { SVGProps } from 'react'

export interface WifiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the air: the dot beats once and a signal goes out through the waves, one after another: each narrows to
// its middle and opens out wide again. The strokes keep their width, and there are never fewer or more waves
// than the icon has.
const css = `
.la-wifi:hover .la-wifi__dot, .la-wifi.la-on .la-wifi__dot { animation: la-wifi-dot 0.9s both; }
.la-wifi:hover .la-wifi__near, .la-wifi.la-on .la-wifi__near { animation: la-wifi-near 0.9s both; }
.la-wifi:hover .la-wifi__mid, .la-wifi.la-on .la-wifi__mid { animation: la-wifi-mid 0.9s both; }
.la-wifi:hover .la-wifi__far, .la-wifi.la-on .la-wifi__far { animation: la-wifi-far 0.9s both; }
@keyframes la-wifi-dot {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 100% { stroke-width: 2px; }
}
@keyframes la-wifi-near {
  0%, 4% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  21.25% { transform: translateY(1.2px); stroke-dasharray: 0.32 3; stroke-dashoffset: -0.34; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  59.199999999999996%, 100% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-wifi-mid {
  0%, 17% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.25% { transform: translateY(1.2px); stroke-dasharray: 0.32 3; stroke-dashoffset: -0.34; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  72.19999999999999%, 100% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-wifi-far {
  0%, 30% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.25% { transform: translateY(1.2px); stroke-dasharray: 0.32 3; stroke-dashoffset: -0.34; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  85.19999999999999%, 100% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi .la-wifi__dot, .la-wifi .la-wifi__near, .la-wifi .la-wifi__mid, .la-wifi .la-wifi__far { animation: none !important; } }
`

export function WifiIcon({ size = 24, animate, className, ...props }: WifiIconProps) {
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
      className={`la-wifi${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-wifi__dot" d="M12 20h.01" />
      <path className="la-wifi__far" pathLength={1} d="M2 8.82a15 15 0 0 1 20 0" />
      <path className="la-wifi__mid" pathLength={1} d="M5 12.859a10 10 0 0 1 14 0" />
      <path className="la-wifi__near" pathLength={1} d="M8.5 16.429a5 5 0 0 1 7 0" />
    </svg>
  )
}

export default WifiIcon
