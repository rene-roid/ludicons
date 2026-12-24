import type { SVGProps } from 'react'

export interface SignalZeroIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No signal: the search runs along the baseline, a dot hopping up in every place where a bar should be, and
// none of them grows; they go out again from the far end and the first dot swells once, alone.
const css = `
.la-signal-zero .la-signal-zero__fx-one, .la-signal-zero .la-signal-zero__fx-two, .la-signal-zero .la-signal-zero__fx-three, .la-signal-zero .la-signal-zero__fx-four { opacity: 0; }
.la-signal-zero:hover .la-signal-zero__dot, .la-signal-zero.la-on .la-signal-zero__dot { animation: la-signal-zero-alone 1s both; }
.la-signal-zero:hover .la-signal-zero__fx-one, .la-signal-zero.la-on .la-signal-zero__fx-one { animation: la-signal-zero-one 1s both; }
.la-signal-zero:hover .la-signal-zero__fx-two, .la-signal-zero.la-on .la-signal-zero__fx-two { animation: la-signal-zero-two 1s both; }
.la-signal-zero:hover .la-signal-zero__fx-three, .la-signal-zero.la-on .la-signal-zero__fx-three { animation: la-signal-zero-three 1s both; }
.la-signal-zero:hover .la-signal-zero__fx-four, .la-signal-zero.la-on .la-signal-zero__fx-four { animation: la-signal-zero-four 1s both; }
@keyframes la-signal-zero-alone {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  9% { transform: translateY(-4px); stroke-width: 3px; animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  19% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  72% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80%, 83% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-signal-zero-one {
  0% { opacity: 0; transform: translateY(0px); stroke-width: 1px; animation-timing-function: steps(1, end); }
  8% { opacity: 1; transform: none; stroke-width: 1px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  18% { opacity: 1; transform: translateY(-4px); stroke-width: 3px; animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  28% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  69% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77% { opacity: 1; transform: none; stroke-width: 0px; animation-timing-function: steps(1, end); }
  77.1%, 100% { opacity: 0; transform: none; stroke-width: 0px; }
}
@keyframes la-signal-zero-two {
  0% { opacity: 0; transform: translateY(0px); stroke-width: 1px; animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: none; stroke-width: 1px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  26% { opacity: 1; transform: translateY(-4px); stroke-width: 3px; animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  36% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  64% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72% { opacity: 1; transform: none; stroke-width: 0px; animation-timing-function: steps(1, end); }
  72.1%, 100% { opacity: 0; transform: none; stroke-width: 0px; }
}
@keyframes la-signal-zero-three {
  0% { opacity: 0; transform: translateY(0px); stroke-width: 1px; animation-timing-function: steps(1, end); }
  24% { opacity: 1; transform: none; stroke-width: 1px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  34% { opacity: 1; transform: translateY(-4px); stroke-width: 3px; animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  44% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  59% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67% { opacity: 1; transform: none; stroke-width: 0px; animation-timing-function: steps(1, end); }
  67.1%, 100% { opacity: 0; transform: none; stroke-width: 0px; }
}
@keyframes la-signal-zero-four {
  0% { opacity: 0; transform: translateY(0px); stroke-width: 1px; animation-timing-function: steps(1, end); }
  32% { opacity: 1; transform: none; stroke-width: 1px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  42% { opacity: 1; transform: translateY(-4px); stroke-width: 3px; animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  52% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  54% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62% { opacity: 1; transform: none; stroke-width: 0px; animation-timing-function: steps(1, end); }
  62.1%, 100% { opacity: 0; transform: none; stroke-width: 0px; }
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
