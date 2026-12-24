import type { SVGProps } from 'react'

export interface WifiHighIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the air, like wifi with one wave fewer: the dot beats once and its signal passes through the two waves, which
// swell bold one after the other; where the third is missing only a row of dots shows, and shrinks away.
const css = `
.la-wifi-high .la-wifi-high__near { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-high .la-wifi-high__mid { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-high .la-wifi-high__fx-far { opacity: 0; }
.la-wifi-high:hover .la-wifi-high__dot, .la-wifi-high.la-on .la-wifi-high__dot { animation: la-wifi-high-dot 0.9s both; }
.la-wifi-high:hover .la-wifi-high__near, .la-wifi-high.la-on .la-wifi-high__near { animation: la-wifi-high-near 0.9s both; }
.la-wifi-high:hover .la-wifi-high__mid, .la-wifi-high.la-on .la-wifi-high__mid { animation: la-wifi-high-mid 0.9s both; }
.la-wifi-high:hover .la-wifi-high__fx-far, .la-wifi-high.la-on .la-wifi-high__fx-far { animation: la-wifi-high-fx-far 0.9s both; }
@keyframes la-wifi-high-dot {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.44% { stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.22%, 100% { stroke-width: 2px; }
}
@keyframes la-wifi-high-near {
  0%, 3.33% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.56% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.11%, 38.89% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.22%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-high-mid {
  0%, 14.44% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.22%, 50% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.33%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-high-fx-far {
  0% { opacity: 0; stroke-width: 0px; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  37.78% { opacity: 1; stroke-width: 0px; stroke-dasharray: .01 .99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33%, 65.56% { opacity: 1; stroke-width: 2px; stroke-dasharray: .01 .99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.78% { opacity: 1; stroke-width: 0px; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  87.89% { opacity: 0; stroke-width: 0px; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 0px; stroke-dasharray: .01 .99; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-high .la-wifi-high__dot, .la-wifi-high .la-wifi-high__near, .la-wifi-high .la-wifi-high__mid, .la-wifi-high .la-wifi-high__fx-far { animation: none !important; } }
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
      <path className="la-wifi-high__mid" d="M5 12.859a10 10 0 0 1 14 0" />
      <path className="la-wifi-high__near" d="M8.5 16.429a5 5 0 0 1 7 0" />
      <path className="la-wifi-high__fx-far" pathLength={6.01} d="M2 8.82a15 15 0 0 1 20 0" />
    </svg>
  )
}

export default WifiHighIcon
