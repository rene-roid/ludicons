import { type SVGProps } from 'react'

export interface WifiHighIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Good signal: the two waves are drawn into the dot, which swells and pushes them out again thick, one after
// the other, but the third one only shows as dots where it is missing, and goes out again.
const css = `
.la-wifi-high .la-wifi-high__fx-far { opacity: 0; }
.la-wifi-high .la-wifi-high__near, .la-wifi-high .la-wifi-high__mid { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-high:hover .la-wifi-high__dot, .la-wifi-high.la-on .la-wifi-high__dot { animation: la-wifi-high-dot 0.98s both; }
.la-wifi-high:hover .la-wifi-high__near, .la-wifi-high.la-on .la-wifi-high__near { animation: la-wifi-high-near 0.98s both; }
.la-wifi-high:hover .la-wifi-high__mid, .la-wifi-high.la-on .la-wifi-high__mid { animation: la-wifi-high-mid 0.98s both; }
.la-wifi-high:hover .la-wifi-high__fx-far, .la-wifi-high.la-on .la-wifi-high__fx-far { animation: la-wifi-high-far 0.98s both; }
@keyframes la-wifi-high-dot {
  0% { stroke-width: 2px; animation-timing-function: linear; }
  7.14% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.33%, 20.41% { stroke-width: 5.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.69% { stroke-width: 2.6px; animation-timing-function: linear; }
  71.43% { stroke-width: 2.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.9%, 100% { stroke-width: 2px; }
}
@keyframes la-wifi-high-near {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.31% { opacity: 1; transform: scale(0.4); stroke-width: 3px; animation-timing-function: steps(1, end); }
  15.41% { opacity: 0; transform: scale(0.4); stroke-width: 3px; animation-timing-function: steps(1, end); }
  20.41% { opacity: 1; transform: scale(0.5599999999999999); stroke-width: 4.59px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.71%, 71.43% { opacity: 1; transform: none; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.9%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-high-mid {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.31% { opacity: 1; transform: scale(0.32); stroke-width: 3px; animation-timing-function: steps(1, end); }
  15.41% { opacity: 0; transform: scale(0.32); stroke-width: 3px; animation-timing-function: steps(1, end); }
  30.61% { opacity: 1; transform: scale(0.44799999999999995); stroke-width: 4.59px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.92%, 71.43% { opacity: 1; transform: none; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.9%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-high-far {
  0% { opacity: 0; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  46.94% { opacity: 1; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  73.47%, 100% { opacity: 0; stroke-dasharray: .01 .99; }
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
      <path className="la-wifi-high__fx-far" pathLength="6.01" d="M2 8.82a15 15 0 0 1 20 0" />
    </svg>
  )
}

export default WifiHighIcon
