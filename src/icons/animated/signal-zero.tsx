import { type SVGProps } from 'react'

export interface SignalZeroIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No signal: the dot swells and a search runs out along the baseline, leaving a small dot in every place where a
// bar should be; no bar comes up, and they go out again from the far end.
const css = `
.la-signal-zero .la-signal-zero__fx-one { opacity: 0; }
.la-signal-zero .la-signal-zero__fx-two { opacity: 0; }
.la-signal-zero .la-signal-zero__fx-three { opacity: 0; }
.la-signal-zero .la-signal-zero__fx-four { opacity: 0; }
.la-signal-zero:hover .la-signal-zero__dot, .la-signal-zero.la-on .la-signal-zero__dot { animation: la-signal-zero-dot 0.98s both; }
.la-signal-zero:hover .la-signal-zero__fx-one, .la-signal-zero.la-on .la-signal-zero__fx-one { animation: la-signal-zero-fx-one 0.98s both; }
.la-signal-zero:hover .la-signal-zero__fx-two, .la-signal-zero.la-on .la-signal-zero__fx-two { animation: la-signal-zero-fx-two 0.98s both; }
.la-signal-zero:hover .la-signal-zero__fx-three, .la-signal-zero.la-on .la-signal-zero__fx-three { animation: la-signal-zero-fx-three 0.98s both; }
.la-signal-zero:hover .la-signal-zero__fx-four, .la-signal-zero.la-on .la-signal-zero__fx-four { animation: la-signal-zero-fx-four 0.98s both; }
@keyframes la-signal-zero-dot {
  0% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  16.33%, 61.22% { stroke-width: 3.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.88%, 100% { stroke-width: 2; }
}
@keyframes la-signal-zero-fx-one {
  0% { opacity: 0; stroke-width: 0; animation-timing-function: steps(1, end); }
  18.37% { opacity: 1; stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  33.67% { opacity: 1; stroke-width: 2.6; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.88%, 70.41% { opacity: 1; stroke-width: 1.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.8% { opacity: 1; stroke-width: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; stroke-width: 0; }
}
@keyframes la-signal-zero-fx-two {
  0% { opacity: 0; stroke-width: 0; animation-timing-function: steps(1, end); }
  26.53% { opacity: 1; stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  41.84% { opacity: 1; stroke-width: 2.6; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52.04%, 66.33% { opacity: 1; stroke-width: 1.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71% { opacity: 1; stroke-width: 0; animation-timing-function: steps(1, end); }
  85.92%, 100% { opacity: 0; stroke-width: 0; }
}
@keyframes la-signal-zero-fx-three {
  0% { opacity: 0; stroke-width: 0; animation-timing-function: steps(1, end); }
  34.69% { opacity: 1; stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  50% { opacity: 1; stroke-width: 2.6; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60.2%, 62.24% { opacity: 1; stroke-width: 1.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.63% { opacity: 1; stroke-width: 0; animation-timing-function: steps(1, end); }
  81.84%, 100% { opacity: 0; stroke-width: 0; }
}
@keyframes la-signal-zero-fx-four {
  0% { opacity: 0; stroke-width: 0; animation-timing-function: steps(1, end); }
  42.86% { opacity: 1; stroke-width: 0; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  58.16% { opacity: 1; stroke-width: 2.6; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  68.37%, 58.16% { opacity: 1; stroke-width: 1.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.55% { opacity: 1; stroke-width: 0; animation-timing-function: steps(1, end); }
  77.76%, 100% { opacity: 0; stroke-width: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-signal-zero .la-signal-zero__dot, .la-signal-zero .la-signal-zero__fx-one, .la-signal-zero .la-signal-zero__fx-two, .la-signal-zero .la-signal-zero__fx-three, .la-signal-zero .la-signal-zero__fx-four { animation: none !important; } }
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
      <path className="la-signal-zero__fx-one" d="M7 20h.01" />
      <path className="la-signal-zero__fx-two" d="M12 20h.01" />
      <path className="la-signal-zero__fx-three" d="M17 20h.01" />
      <path className="la-signal-zero__fx-four" d="M22 20h.01" />
    </svg>
  )
}

export default SignalZeroIcon
