import { type SVGProps } from 'react'

export interface SignalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Full signal: the four bars drop to the baseline and shoot up again thick, one after another, stand at full
// strength for a beat and settle to their normal weight.
const css = `
.la-signal:hover .la-signal__one, .la-signal.la-on .la-signal__one { animation: la-signal-one 0.98s both; }
.la-signal:hover .la-signal__two, .la-signal.la-on .la-signal__two { animation: la-signal-two 0.98s both; }
.la-signal:hover .la-signal__three, .la-signal.la-on .la-signal__three { animation: la-signal-three 0.98s both; }
.la-signal:hover .la-signal__four, .la-signal.la-on .la-signal__four { animation: la-signal-four 0.98s both; }
@keyframes la-signal-one {
  0% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  13.27% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  13.37% { opacity: 0; stroke-width: 3.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  16.33% { opacity: 1; stroke-width: 3.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.63%, 70.41% { opacity: 1; stroke-width: 3.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.88%, 100% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-signal-two {
  0% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  13.27% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  13.37% { opacity: 0; stroke-width: 3.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  25% { opacity: 1; stroke-width: 3.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.31%, 70.41% { opacity: 1; stroke-width: 3.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.88%, 100% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-signal-three {
  0% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  13.27% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  13.37% { opacity: 0; stroke-width: 3.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  33.67% { opacity: 1; stroke-width: 3.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.98%, 70.41% { opacity: 1; stroke-width: 3.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.88%, 100% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-signal-four {
  0% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  13.27% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  13.37% { opacity: 0; stroke-width: 3.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  42.35% { opacity: 1; stroke-width: 3.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.65%, 70.41% { opacity: 1; stroke-width: 3.4; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.88%, 100% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-signal .la-signal__one, .la-signal .la-signal__two, .la-signal .la-signal__three, .la-signal .la-signal__four { animation: none !important; } }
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
      <path className="la-signal__one" pathLength={1} d="M7 20v-4" />
      <path className="la-signal__two" pathLength={1} d="M12 20v-8" />
      <path className="la-signal__three" pathLength={1} d="M17 20V8" />
      <path className="la-signal__four" pathLength={1} d="M22 4v16" />
    </svg>
  )
}

export default SignalIcon
