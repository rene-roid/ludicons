import type { SVGProps } from 'react'

export interface FileSignalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Full bars: the signal dies away wave by wave until only the dot is left; the dot drops to the foot of the page and is the first
// bar, and the others shoot up beside it, two, three, four, each taller than the last; then it is on the air again.
const css = `
.la-file-signal__fx-bar-2, .la-file-signal__fx-bar-3, .la-file-signal__fx-bar-4 { opacity: 0; }
.la-file-signal:hover .la-file-signal__dot, .la-file-signal.la-on .la-file-signal__dot { animation: la-file-signal-dot 1.2s both; }
.la-file-signal:hover .la-file-signal__wave-1, .la-file-signal.la-on .la-file-signal__wave-1 { animation: la-file-signal-wave-1 1.2s both; }
.la-file-signal:hover .la-file-signal__wave-2, .la-file-signal.la-on .la-file-signal__wave-2 { animation: la-file-signal-wave-2 1.2s both; }
.la-file-signal:hover .la-file-signal__fx-bar-2, .la-file-signal.la-on .la-file-signal__fx-bar-2 { animation: la-file-signal-bar-2 1.2s both; }
.la-file-signal:hover .la-file-signal__fx-bar-3, .la-file-signal.la-on .la-file-signal__fx-bar-3 { animation: la-file-signal-bar-3 1.2s both; }
.la-file-signal:hover .la-file-signal__fx-bar-4, .la-file-signal.la-on .la-file-signal__fx-bar-4 { animation: la-file-signal-bar-4 1.2s both; }
@keyframes la-file-signal-wave-1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9% { opacity: 0; animation-timing-function: steps(1, end); }
  89% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-signal-wave-2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4% { opacity: 0; animation-timing-function: steps(1, end); }
  95% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-signal-dot {
  0%, 9% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  18%, 74% { transform: translate(-.8px, 4px); stroke-width: 2.4; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-file-signal-bar-2 {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  26% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 74% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; stroke-dasharray: .1 2; }
}
@keyframes la-file-signal-bar-3 {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  34% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 72% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  82.1%, 100% { opacity: 0; stroke-dasharray: .1 2; }
}
@keyframes la-file-signal-bar-4 {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  42% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 70% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; stroke-dasharray: .1 2; }
}
@media (prefers-reduced-motion: reduce) { .la-file-signal .la-file-signal__dot, .la-file-signal .la-file-signal__wave-1, .la-file-signal .la-file-signal__wave-2, .la-file-signal .la-file-signal__fx-bar-2, .la-file-signal .la-file-signal__fx-bar-3, .la-file-signal .la-file-signal__fx-bar-4 { animation: none !important; } }
`

export function FileSignalIcon({ size = 24, animate, className, ...props }: FileSignalIconProps) {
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
      className={`la-file-signal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-signal__dot" d="M8 15h.01" />
      <path className="la-file-signal__wave-1" d="M11.5 13.5a2.5 2.5 0 0 1 0 3" />
      <path className="la-file-signal__wave-2" d="M15 12a5 5 0 0 1 0 6" />
      <path className="la-file-signal__fx-bar-2" pathLength={1} strokeWidth={2.4} d="M10.4 19v-3" />
      <path className="la-file-signal__fx-bar-3" pathLength={1} strokeWidth={2.4} d="M13.6 19v-5.6" />
      <path className="la-file-signal__fx-bar-4" pathLength={1} strokeWidth={2.4} d="M16.8 19v-8.2" />
    </svg>
  )
}

export default FileSignalIcon
