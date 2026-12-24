import type { SVGProps } from 'react'

export interface WifiLowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the air, like wifi with a single wave: the dot beats once and its signal swells the one wave bold; where the
// others are missing only rows of dots show, and shrink away.
const css = `
.la-wifi-low .la-wifi-low__near { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-low .la-wifi-low__fx-mid { opacity: 0; }
.la-wifi-low .la-wifi-low__fx-far { opacity: 0; }
.la-wifi-low:hover .la-wifi-low__dot, .la-wifi-low.la-on .la-wifi-low__dot { animation: la-wifi-low-dot 0.9s both; }
.la-wifi-low:hover .la-wifi-low__near, .la-wifi-low.la-on .la-wifi-low__near { animation: la-wifi-low-near 0.9s both; }
.la-wifi-low:hover .la-wifi-low__fx-mid, .la-wifi-low.la-on .la-wifi-low__fx-mid { animation: la-wifi-low-fx-mid 0.9s both; }
.la-wifi-low:hover .la-wifi-low__fx-far, .la-wifi-low.la-on .la-wifi-low__fx-far { animation: la-wifi-low-fx-far 0.9s both; }
@keyframes la-wifi-low-dot {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.44% { stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.22%, 100% { stroke-width: 2px; }
}
@keyframes la-wifi-low-near {
  0%, 3.33% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.56% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.11%, 38.89% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.22%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-low-fx-mid {
  0% { opacity: 0; stroke-width: 0px; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  26.67% { opacity: 1; stroke-width: 0px; stroke-dasharray: .01 .99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.22%, 54.44% { opacity: 1; stroke-width: 2px; stroke-dasharray: .01 .99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.67% { opacity: 1; stroke-width: 0px; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  76.78% { opacity: 0; stroke-width: 0px; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 0px; stroke-dasharray: .01 .99; }
}
@keyframes la-wifi-low-fx-far {
  0% { opacity: 0; stroke-width: 0px; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  37.78% { opacity: 1; stroke-width: 0px; stroke-dasharray: .01 .99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33%, 65.56% { opacity: 1; stroke-width: 2px; stroke-dasharray: .01 .99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.78% { opacity: 1; stroke-width: 0px; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  87.89% { opacity: 0; stroke-width: 0px; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 0px; stroke-dasharray: .01 .99; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-low .la-wifi-low__dot, .la-wifi-low .la-wifi-low__near, .la-wifi-low .la-wifi-low__fx-mid, .la-wifi-low .la-wifi-low__fx-far { animation: none !important; } }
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
      <path className="la-wifi-low__near" d="M8.5 16.429a5 5 0 0 1 7 0" />
      <path className="la-wifi-low__fx-mid" pathLength={4.01} d="M5 12.859a10 10 0 0 1 14 0" />
      <path className="la-wifi-low__fx-far" pathLength={6.01} d="M2 8.82a15 15 0 0 1 20 0" />
    </svg>
  )
}

export default WifiLowIcon
