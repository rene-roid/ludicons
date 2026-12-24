import type { SVGProps } from 'react'

export interface WifiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the air: the dot beats once and sends a signal out through the waves, which draw in for it, swell bold as it
// passes, one after another, and thin out again.
const css = `
.la-wifi .la-wifi__near { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi .la-wifi__mid { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi .la-wifi__far { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi:hover .la-wifi__dot, .la-wifi.la-on .la-wifi__dot { animation: la-wifi-dot 0.9s both; }
.la-wifi:hover .la-wifi__near, .la-wifi.la-on .la-wifi__near { animation: la-wifi-near 0.9s both; }
.la-wifi:hover .la-wifi__mid, .la-wifi.la-on .la-wifi__mid { animation: la-wifi-mid 0.9s both; }
.la-wifi:hover .la-wifi__far, .la-wifi.la-on .la-wifi__far { animation: la-wifi-far 0.9s both; }
@keyframes la-wifi-dot {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.44% { stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.22%, 100% { stroke-width: 2px; }
}
@keyframes la-wifi-near {
  0%, 3.33% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.56% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.11%, 38.89% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.22%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-mid {
  0%, 14.44% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.22%, 50% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.33%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-far {
  0%, 25.56% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.78% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33%, 61.11% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.44%, 100% { transform: none; stroke-width: 2px; }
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
      <path className="la-wifi__far" d="M2 8.82a15 15 0 0 1 20 0" />
      <path className="la-wifi__mid" d="M5 12.859a10 10 0 0 1 14 0" />
      <path className="la-wifi__near" d="M8.5 16.429a5 5 0 0 1 7 0" />
    </svg>
  )
}

export default WifiIcon
