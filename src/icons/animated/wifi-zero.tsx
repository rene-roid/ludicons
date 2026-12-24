import type { SVGProps } from 'react'

export interface WifiZeroIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No signal: the dot swells and sends out a search, a dotted wave that steps out ring by ring to full range and
// is gone; nothing answers, and the dot swells once more, alone.
const css = `
.la-wifi-zero .la-wifi-zero__fx-near, .la-wifi-zero .la-wifi-zero__fx-mid, .la-wifi-zero .la-wifi-zero__fx-far { opacity: 0; }
.la-wifi-zero:hover .la-wifi-zero__dot, .la-wifi-zero.la-on .la-wifi-zero__dot { animation: la-wifi-zero-dot 1s both; }
.la-wifi-zero:hover .la-wifi-zero__fx-near, .la-wifi-zero.la-on .la-wifi-zero__fx-near { animation: la-wifi-zero-near 1s both; }
.la-wifi-zero:hover .la-wifi-zero__fx-mid, .la-wifi-zero.la-on .la-wifi-zero__fx-mid { animation: la-wifi-zero-mid 1s both; }
.la-wifi-zero:hover .la-wifi-zero__fx-far, .la-wifi-zero.la-on .la-wifi-zero__fx-far { animation: la-wifi-zero-far 1s both; }
@keyframes la-wifi-zero-dot {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13%, 17% { stroke-width: 5.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33% { stroke-width: 2px; animation-timing-function: linear; }
  69% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78%, 81% { stroke-width: 5.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { stroke-width: 2px; }
}
@keyframes la-wifi-zero-near {
  0% { opacity: 0; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  19% { opacity: 1; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  40%, 100% { opacity: 0; stroke-dasharray: .01 .99; }
}
@keyframes la-wifi-zero-mid {
  0% { opacity: 0; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  31% { opacity: 1; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  53%, 100% { opacity: 0; stroke-dasharray: .01 .99; }
}
@keyframes la-wifi-zero-far {
  0% { opacity: 0; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  43% { opacity: 1; stroke-dasharray: .01 .99; animation-timing-function: steps(1, end); }
  68%, 100% { opacity: 0; stroke-dasharray: .01 .99; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-zero .la-wifi-zero__dot, .la-wifi-zero .la-wifi-zero__fx-near, .la-wifi-zero .la-wifi-zero__fx-mid, .la-wifi-zero .la-wifi-zero__fx-far { animation: none !important; } }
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
      <path className="la-wifi-zero__fx-near" pathLength={2.01} d="M8.5 16.429a5 5 0 0 1 7 0" />
      <path className="la-wifi-zero__fx-mid" pathLength={4.01} d="M5 12.859a10 10 0 0 1 14 0" />
      <path className="la-wifi-zero__fx-far" pathLength={6.01} d="M2 8.82a15 15 0 0 1 20 0" />
    </svg>
  )
}

export default WifiZeroIcon
