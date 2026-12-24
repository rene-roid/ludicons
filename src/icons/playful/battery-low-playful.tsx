import type { SVGProps } from 'react'

export interface BatteryLowPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Running out: the last bar sinks to a stub and starts to flicker, and the battery notices: a worried face appears
// beside it, watching it go out and come back. It holds, creeps back up to its level, and the face relaxes into a
// smile.
const css = `
.la-battery-low-playful .la-battery-low-playful__fx-eyes, .la-battery-low-playful .la-battery-low-playful__fx-worry, .la-battery-low-playful .la-battery-low-playful__fx-smile { opacity: 0; }
.la-battery-low-playful .la-battery-low-playful__fx-eyes { transform-box: view-box; transform-origin: 12.8px 10.6px; }
.la-battery-low-playful:hover .la-battery-low-playful__bar, .la-battery-low-playful.la-on .la-battery-low-playful__bar { animation: la-battery-low-playful-bar 1250ms both; }
.la-battery-low-playful:hover .la-battery-low-playful__fx-eyes, .la-battery-low-playful.la-on .la-battery-low-playful__fx-eyes { animation: la-battery-low-playful-fx-eyes 1250ms both; }
.la-battery-low-playful:hover .la-battery-low-playful__fx-worry, .la-battery-low-playful.la-on .la-battery-low-playful__fx-worry { animation: la-battery-low-playful-fx-worry 1250ms both; }
.la-battery-low-playful:hover .la-battery-low-playful__fx-smile, .la-battery-low-playful.la-on .la-battery-low-playful__fx-smile { animation: la-battery-low-playful-fx-smile 1250ms both; }
@keyframes la-battery-low-playful-bar {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.62; animation-timing-function: steps(1, end); }
  26.4% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.62; animation-timing-function: steps(1, end); }
  33.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.62; animation-timing-function: steps(1, end); }
  41.6% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.62; animation-timing-function: steps(1, end); }
  48.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.62; animation-timing-function: steps(1, end); }
  52.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.62; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-battery-low-playful-fx-eyes {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  15.2% { opacity: 1; transform: scale(1, 0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.4% { opacity: 1; transform: translate(-1.2px, 0) scale(1, 1.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.8% { opacity: 1; transform: translate(-1.2px, 0) scale(1, 1.25); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  73.6% { opacity: 1; transform: scale(1, 0.2); animation-timing-function: steps(1, end); }
  78.4% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.4% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-battery-low-playful-fx-worry {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.2% { opacity: 1; animation-timing-function: steps(1, end); }
  64% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-battery-low-playful-fx-smile {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  64% { opacity: 1; animation-timing-function: steps(1, end); }
  90.4% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-low-playful .la-battery-low-playful__bar, .la-battery-low-playful .la-battery-low-playful__fx-eyes, .la-battery-low-playful .la-battery-low-playful__fx-worry, .la-battery-low-playful .la-battery-low-playful__fx-smile { animation: none !important; } }
`

export function BatteryLowPlayfulIcon({ size = 24, animate, className, ...props }: BatteryLowPlayfulIconProps) {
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
      className={`la-battery-low-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M22 14v-4" />
      <path className="la-battery-low-playful__bar" pathLength={1} d="M6 14v-4" />
      <rect x="2" y="6" width="16" height="12" rx="2" />
      <path className="la-battery-low-playful__fx-eyes" strokeWidth={2.2} d="M10.7 10.3v.3M14.9 10.3v.3" />
      <path className="la-battery-low-playful__fx-worry" strokeWidth={1.6} d="M11 14.8q1.8-1.9 3.6 0" />
      <path className="la-battery-low-playful__fx-smile" strokeWidth={1.6} d="M11 13.8q1.8 1.9 3.6 0" />
    </svg>
  )
}

export default BatteryLowPlayfulIcon
