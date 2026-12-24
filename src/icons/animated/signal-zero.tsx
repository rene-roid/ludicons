import type { SVGProps } from 'react'

export interface SignalZeroIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No service: the lone dot thumps twice, searching, and finds it: the bars climb one after another right up to full
// strength (all of them __fx), it holds for a moment, and they are lost again down to nothing but the dot.
const css = `
.la-signal-zero .la-signal-zero__fx-bar-1, .la-signal-zero .la-signal-zero__fx-bar-2, .la-signal-zero .la-signal-zero__fx-bar-3, .la-signal-zero .la-signal-zero__fx-bar-4 { opacity: 0; }
.la-signal-zero .la-signal-zero__dot { transform-box: view-box; transform-origin: 2px 20px; }
.la-signal-zero:hover .la-signal-zero__dot, .la-signal-zero.la-on .la-signal-zero__dot { animation: la-signal-zero-search 1.1s both; }
.la-signal-zero:hover .la-signal-zero__fx-bar-1, .la-signal-zero.la-on .la-signal-zero__fx-bar-1 { animation: la-signal-zero-bar-1 1.1s both; }
.la-signal-zero:hover .la-signal-zero__fx-bar-2, .la-signal-zero.la-on .la-signal-zero__fx-bar-2 { animation: la-signal-zero-bar-2 1.1s both; }
.la-signal-zero:hover .la-signal-zero__fx-bar-3, .la-signal-zero.la-on .la-signal-zero__fx-bar-3 { animation: la-signal-zero-bar-3 1.1s both; }
.la-signal-zero:hover .la-signal-zero__fx-bar-4, .la-signal-zero.la-on .la-signal-zero__fx-bar-4 { animation: la-signal-zero-bar-4 1.1s both; }
@keyframes la-signal-zero-search {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5% { transform: scale(1.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { transform: scale(1.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 100% { transform: none; }
}
@keyframes la-signal-zero-bar-1 {
  0%, 23.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37%, 88% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  95.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
}
@keyframes la-signal-zero-bar-2 {
  0%, 31.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  32% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  90.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
}
@keyframes la-signal-zero-bar-3 {
  0%, 39.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53%, 77% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
  85.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
}
@keyframes la-signal-zero-bar-4 {
  0%, 47.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; }
  48% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61%, 72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; }
  80.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; }
}
@media (prefers-reduced-motion: reduce) { .la-signal-zero .la-signal-zero__dot, .la-signal-zero .la-signal-zero__fx-bar-1, .la-signal-zero .la-signal-zero__fx-bar-2, .la-signal-zero .la-signal-zero__fx-bar-3, .la-signal-zero .la-signal-zero__fx-bar-4 { animation: none !important; } }
`

export function SignalZeroIcon({ size = 24, animate, className, ...props }: SignalZeroIconProps) {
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
      className={`la-signal-zero${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-signal-zero__dot" d="M2 20h.01" />
      <path className="la-signal-zero__fx-bar-1" pathLength={1} d="M7 20v-4" />
      <path className="la-signal-zero__fx-bar-2" pathLength={1} d="M12 20v-8" />
      <path className="la-signal-zero__fx-bar-3" pathLength={1} d="M17 20V8" />
      <path className="la-signal-zero__fx-bar-4" pathLength={1} d="M22 4v16" />
    </svg>
  )
}

export default SignalZeroIcon
