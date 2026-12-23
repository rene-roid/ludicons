import type { SVGProps } from 'react'

export interface SignalHighIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Almost full: the signal drops out, then climbs bar after bar right up to full strength (the last bar is __fx),
// holds it for a moment, and loses the last bar again.
const css = `
.la-signal-high .la-signal-high__fx-bar-4 { opacity: 0; }
.la-signal-high:hover .la-signal-high__bar-1, .la-signal-high.la-on .la-signal-high__bar-1 { animation: la-signal-high-bar-1 1.1s both; }
.la-signal-high:hover .la-signal-high__bar-2, .la-signal-high.la-on .la-signal-high__bar-2 { animation: la-signal-high-bar-2 1.1s both; }
.la-signal-high:hover .la-signal-high__bar-3, .la-signal-high.la-on .la-signal-high__bar-3 { animation: la-signal-high-bar-3 1.1s both; }
.la-signal-high:hover .la-signal-high__fx-bar-4, .la-signal-high.la-on .la-signal-high__fx-bar-4 { animation: la-signal-high-bar-4 1.1s both; }
@keyframes la-signal-high-bar-1 {
  0%, 8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  16.1%, 23.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-signal-high-bar-2 {
  0%, 4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  12.1%, 31.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  32% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-signal-high-bar-3 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  8.1%, 39.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-signal-high-bar-4 {
  0%, 47.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; }
  48% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61%, 76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; }
  85.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; }
}
@media (prefers-reduced-motion: reduce) { .la-signal-high .la-signal-high__bar-1, .la-signal-high .la-signal-high__bar-2, .la-signal-high .la-signal-high__bar-3, .la-signal-high .la-signal-high__fx-bar-4 { animation: none !important; } }
`

export function SignalHighIcon({ size = 24, animate, className, ...props }: SignalHighIconProps) {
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
      className={`la-signal-high${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 20h.01" />
      <path className="la-signal-high__bar-1" pathLength={1} d="M7 20v-4" />
      <path className="la-signal-high__bar-2" pathLength={1} d="M12 20v-8" />
      <path className="la-signal-high__bar-3" pathLength={1} d="M17 20V8" />
      <path className="la-signal-high__fx-bar-4" pathLength={1} d="M22 4v16" />
    </svg>
  )
}

export default SignalHighIcon
