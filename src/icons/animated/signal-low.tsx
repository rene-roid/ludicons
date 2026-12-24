import type { SVGProps } from 'react'

export interface SignalLowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Low signal: the one bar drops to the baseline and shoots up again thick, but beside it only dots come up, one
// after another, where the other three bars are missing; the dots go out again from the far end.
const css = `
.la-signal-low .la-signal-low__fx-two, .la-signal-low .la-signal-low__fx-three, .la-signal-low .la-signal-low__fx-four { opacity: 0; }
.la-signal-low:hover .la-signal-low__bar, .la-signal-low.la-on .la-signal-low__bar { animation: la-signal-low-bar .95s both; }
.la-signal-low:hover .la-signal-low__fx-two, .la-signal-low.la-on .la-signal-low__fx-two { animation: la-signal-low-two .95s both; }
.la-signal-low:hover .la-signal-low__fx-three, .la-signal-low.la-on .la-signal-low__fx-three { animation: la-signal-low-three .95s both; }
.la-signal-low:hover .la-signal-low__fx-four, .la-signal-low.la-on .la-signal-low__fx-four { animation: la-signal-low-four .95s both; }
@keyframes la-signal-low-bar {
  0% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.68% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  13.79% { opacity: 0; stroke-width: 4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  16.84% { opacity: 1; stroke-width: 4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.58%, 71.58% { opacity: 1; stroke-width: 4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.63%, 100% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-signal-low-two {
  0% { opacity: 0; stroke-width: 0px; animation-timing-function: steps(1, end); }
  27.37% { opacity: 1; stroke-width: 0px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.84% { opacity: 1; stroke-width: 3.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.42% { opacity: 1; stroke-width: 2px; animation-timing-function: linear; }
  80% { opacity: 1; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  89.47% { opacity: 1; stroke-width: 0px; animation-timing-function: steps(1, end); }
  89.58%, 100% { opacity: 0; stroke-width: 0px; }
}
@keyframes la-signal-low-three {
  0% { opacity: 0; stroke-width: 0px; animation-timing-function: steps(1, end); }
  35.79% { opacity: 1; stroke-width: 0px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.26% { opacity: 1; stroke-width: 3.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.84% { opacity: 1; stroke-width: 2px; animation-timing-function: linear; }
  73.68% { opacity: 1; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.16% { opacity: 1; stroke-width: 0px; animation-timing-function: steps(1, end); }
  83.26%, 100% { opacity: 0; stroke-width: 0px; }
}
@keyframes la-signal-low-four {
  0% { opacity: 0; stroke-width: 0px; animation-timing-function: steps(1, end); }
  44.21% { opacity: 1; stroke-width: 0px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.68% { opacity: 1; stroke-width: 3.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.26% { opacity: 1; stroke-width: 2px; animation-timing-function: linear; }
  67.37% { opacity: 1; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.84% { opacity: 1; stroke-width: 0px; animation-timing-function: steps(1, end); }
  76.95%, 100% { opacity: 0; stroke-width: 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-signal-low .la-signal-low__bar, .la-signal-low .la-signal-low__fx-two, .la-signal-low .la-signal-low__fx-three, .la-signal-low .la-signal-low__fx-four { animation: none !important; } }
`

export function SignalLowIcon({ size = 24, animate, className, ...props }: SignalLowIconProps) {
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
      className={`la-signal-low${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 20h.01" />
      <path className="la-signal-low__bar" pathLength={1} d="M7 20v-4" />
      <path className="la-signal-low__fx-two" d="M12 20h.01" />
      <path className="la-signal-low__fx-three" d="M17 20h.01" />
      <path className="la-signal-low__fx-four" d="M22 20h.01" />
    </svg>
  )
}

export default SignalLowIcon
