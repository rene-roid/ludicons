import type { SVGProps } from 'react'

export interface WifiLowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Weak signal: the wave is drawn into the dot, which swells and pushes it out again thick, but the two waves
// beyond it only show as dots where they are missing, and go out again, the far one first.
const css = `
.la-wifi-low .la-wifi-low__fx-mid, .la-wifi-low .la-wifi-low__fx-far { opacity: 0; }
.la-wifi-low .la-wifi-low__wave { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-low:hover .la-wifi-low__wave, .la-wifi-low.la-on .la-wifi-low__wave { animation: la-wifi-low-wave .95s both; }
.la-wifi-low:hover .la-wifi-low__dot, .la-wifi-low.la-on .la-wifi-low__dot { animation: la-wifi-low-dot .95s both; }
.la-wifi-low:hover .la-wifi-low__fx-mid, .la-wifi-low.la-on .la-wifi-low__fx-mid { animation: la-wifi-low-mid .95s both; }
.la-wifi-low:hover .la-wifi-low__fx-far, .la-wifi-low.la-on .la-wifi-low__fx-far { animation: la-wifi-low-far .95s both; }
@keyframes la-wifi-low-wave {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.79% { opacity: 1; transform: scale(.3); stroke-width: 4px; animation-timing-function: steps(1, end); }
  15.89% { opacity: 0; transform: scale(.3); stroke-width: 4px; animation-timing-function: steps(1, end); }
  21.05% { opacity: 1; transform: scale(.5); stroke-width: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.79%, 72.63% { opacity: 1; transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.63%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-low-dot {
  0% { stroke-width: 2px; animation-timing-function: linear; }
  7.37% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.84%, 21.05% { stroke-width: 5.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.79% { stroke-width: 2.6px; animation-timing-function: linear; }
  72.63% { stroke-width: 2.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.63%, 100% { stroke-width: 2px; }
}
@keyframes la-wifi-low-mid {
  0% { opacity: 0; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  36.84% { opacity: 1; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  77.89%, 100% { opacity: 0; stroke-dasharray: .01 .99; }
}
@keyframes la-wifi-low-far {
  0% { opacity: 0; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  46.32% { opacity: 1; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  68.42%, 100% { opacity: 0; stroke-dasharray: .01 .99; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-low .la-wifi-low__wave, .la-wifi-low .la-wifi-low__dot, .la-wifi-low .la-wifi-low__fx-mid, .la-wifi-low .la-wifi-low__fx-far { animation: none !important; } }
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
      <path className="la-wifi-low__wave" d="M8.5 16.429a5 5 0 0 1 7 0" />
      <path className="la-wifi-low__fx-mid" pathLength={4.01} d="M5 12.859a10 10 0 0 1 14 0" />
      <path className="la-wifi-low__fx-far" pathLength={6.01} d="M2 8.82a15 15 0 0 1 20 0" />
    </svg>
  )
}

export default WifiLowIcon
