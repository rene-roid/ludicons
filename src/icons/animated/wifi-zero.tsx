import { type SVGProps } from 'react'

export interface WifiZeroIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No signal: the dot beats once like in wifi and sends one short wave up, which meets nothing and shrinks away.
const css = `
.la-wifi-zero .la-wifi-zero__fx-call { opacity: 0; }
.la-wifi-zero:hover .la-wifi-zero__dot, .la-wifi-zero.la-on .la-wifi-zero__dot { animation: la-wifi-zero-dot 0.9s both; }
.la-wifi-zero:hover .la-wifi-zero__fx-call, .la-wifi-zero.la-on .la-wifi-zero__fx-call { animation: la-wifi-zero-fx-call 0.9s both; }
@keyframes la-wifi-zero-dot {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 100% { stroke-width: 2px; }
}
@keyframes la-wifi-zero-fx-call {
  0% { opacity: 0; transform: translateY(4.5px); stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translateY(4.5px); stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.3, .4, .5, .9); }
  45% { opacity: 1; transform: translateY(-1px); stroke-dasharray: 0.52 3; stroke-dashoffset: -0.24; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, .2, .4, 1); }
  88% { opacity: 1; transform: translateY(-6px); stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; stroke-width: 0px; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; transform: translateY(-6px); stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; stroke-width: 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-zero .la-wifi-zero__dot, .la-wifi-zero .la-wifi-zero__fx-call { animation: none !important; } }
`

export function WifiZeroIcon({ size = 24, animate, className, ...props }: WifiZeroIconProps) {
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
      className={`la-wifi-zero${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-wifi-zero__dot" d="M12 20h.01" />
      <path className="la-wifi-zero__fx-call" pathLength={1} d="M8.5 16.429a5 5 0 0 1 7 0" />
    </svg>
  )
}

export default WifiZeroIcon
