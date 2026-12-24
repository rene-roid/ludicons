import { type SVGProps } from 'react'

export interface WifiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Full signal: the three waves are drawn into the dot, which swells and pushes them out again thick, one after
// another, all the way to the top; they stand there in full strength for a beat and settle to their normal
// weight.
const css = `
.la-wifi .la-wifi__near, .la-wifi .la-wifi__mid, .la-wifi .la-wifi__far { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi:hover .la-wifi__dot, .la-wifi.la-on .la-wifi__dot { animation: la-wifi-dot 0.98s both; }
.la-wifi:hover .la-wifi__near, .la-wifi.la-on .la-wifi__near { animation: la-wifi-near 0.98s both; }
.la-wifi:hover .la-wifi__mid, .la-wifi.la-on .la-wifi__mid { animation: la-wifi-mid 0.98s both; }
.la-wifi:hover .la-wifi__far, .la-wifi.la-on .la-wifi__far { animation: la-wifi-far 0.98s both; }
@keyframes la-wifi-dot {
  0% { stroke-width: 2px; animation-timing-function: linear; }
  7.14% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.33%, 20.41% { stroke-width: 5.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.69% { stroke-width: 2.6px; animation-timing-function: linear; }
  71.43% { stroke-width: 2.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.9%, 100% { stroke-width: 2px; }
}
@keyframes la-wifi-near {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.31% { opacity: 1; transform: scale(0.4); stroke-width: 3px; animation-timing-function: steps(1, end); }
  15.41% { opacity: 0; transform: scale(0.4); stroke-width: 3px; animation-timing-function: steps(1, end); }
  20.41% { opacity: 1; transform: scale(0.5599999999999999); stroke-width: 4.59px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.71%, 71.43% { opacity: 1; transform: none; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.9%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-mid {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.31% { opacity: 1; transform: scale(0.32); stroke-width: 3px; animation-timing-function: steps(1, end); }
  15.41% { opacity: 0; transform: scale(0.32); stroke-width: 3px; animation-timing-function: steps(1, end); }
  29.59% { opacity: 1; transform: scale(0.44799999999999995); stroke-width: 4.59px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.9%, 71.43% { opacity: 1; transform: none; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.9%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-far {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.31% { opacity: 1; transform: scale(0.3); stroke-width: 3px; animation-timing-function: steps(1, end); }
  15.41% { opacity: 0; transform: scale(0.3); stroke-width: 3px; animation-timing-function: steps(1, end); }
  38.78% { opacity: 1; transform: scale(0.42); stroke-width: 4.59px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.08%, 71.43% { opacity: 1; transform: none; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.9%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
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
