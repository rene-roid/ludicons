import { type SVGProps } from 'react'

export interface SignalHighIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Good signal: the three bars drop to the baseline and shoot up again thick, one after another, but at the end
// only a dot comes up where the last bar is missing; the dot goes out again.
const css = `
.la-signal-high .la-signal-high__fx-four { opacity: 0; }
.la-signal-high:hover .la-signal-high__one, .la-signal-high.la-on .la-signal-high__one { animation: la-signal-high-one 0.98s both; }
.la-signal-high:hover .la-signal-high__two, .la-signal-high.la-on .la-signal-high__two { animation: la-signal-high-two 0.98s both; }
.la-signal-high:hover .la-signal-high__three, .la-signal-high.la-on .la-signal-high__three { animation: la-signal-high-three 0.98s both; }
.la-signal-high:hover .la-signal-high__fx-four, .la-signal-high.la-on .la-signal-high__fx-four { animation: la-signal-high-four 0.98s both; }
@keyframes la-signal-high-one {
  0% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.27% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  13.37% { opacity: 0; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  16.33% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.63%, 70.41% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.88%, 100% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-signal-high-two {
  0% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.27% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  13.37% { opacity: 0; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  25% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.82%, 70.41% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.88%, 100% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-signal-high-three {
  0% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.27% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  13.37% { opacity: 0; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  33.67% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 70.41% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.88%, 100% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-signal-high-four {
  0% { opacity: 0; stroke-width: 0px; animation-timing-function: steps(1, end); }
  48.98% { opacity: 1; stroke-width: 0px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.16% { opacity: 1; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.37% { opacity: 1; stroke-width: 2px; animation-timing-function: linear; }
  75.51% { opacity: 1; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.69% { opacity: 1; stroke-width: 0px; animation-timing-function: steps(1, end); }
  84.8%, 100% { opacity: 0; stroke-width: 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-signal-high .la-signal-high__one, .la-signal-high .la-signal-high__two, .la-signal-high .la-signal-high__three, .la-signal-high .la-signal-high__fx-four { animation: none !important; } }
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
      <path className="la-signal-high__one" pathLength={1} d="M7 20v-4" />
      <path className="la-signal-high__two" pathLength={1} d="M12 20v-8" />
      <path className="la-signal-high__three" pathLength={1} d="M17 20V8" />
      <path className="la-signal-high__fx-four" d="M22 20h.01" />
    </svg>
  )
}

export default SignalHighIcon
