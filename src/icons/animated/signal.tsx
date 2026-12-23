import type { SVGProps } from 'react'

export interface SignalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No bars, full bars: the signal drops out, the bars falling one after another down to the dot, then it is found
// again and they climb back up, each taller than the last.
const css = `
.la-signal:hover .la-signal__bar-1, .la-signal.la-on .la-signal__bar-1 { animation: la-signal-bar-1 0.88s both; }
.la-signal:hover .la-signal__bar-2, .la-signal.la-on .la-signal__bar-2 { animation: la-signal-bar-2 0.88s both; }
.la-signal:hover .la-signal__bar-3, .la-signal.la-on .la-signal__bar-3 { animation: la-signal-bar-3 0.88s both; }
.la-signal:hover .la-signal__bar-4, .la-signal.la-on .la-signal__bar-4 { animation: la-signal-bar-4 0.88s both; }
@keyframes la-signal-bar-1 {
  0%, 15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  25.13%, 29.87% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  30% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.25%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-signal-bar-2 {
  0%, 10% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  20.13%, 39.87% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.25%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-signal-bar-3 {
  0%, 5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  15.12%, 49.87% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  50% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.25%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-signal-bar-4 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; }
  10.12%, 59.87% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.25%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-signal .la-signal__bar-1, .la-signal .la-signal__bar-2, .la-signal .la-signal__bar-3, .la-signal .la-signal__bar-4 { animation: none !important; } }
`

export function SignalIcon({ size = 24, animate, className, ...props }: SignalIconProps) {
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
      className={`la-signal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 20h.01" />
      <path className="la-signal__bar-1" pathLength={1} d="M7 20v-4" />
      <path className="la-signal__bar-2" pathLength={1} d="M12 20v-8" />
      <path className="la-signal__bar-3" pathLength={1} d="M17 20V8" />
      <path className="la-signal__bar-4" pathLength={1} d="M22 4v16" />
    </svg>
  )
}

export default SignalIcon
