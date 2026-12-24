import { type SVGProps } from 'react'

export interface SignalMediumIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Medium signal: both bars drop to the baseline and shoot up again thick, the short one first, but beside them
// only dots come up where the other two bars are missing; the dots go out again from the far end.
const css = `
.la-signal-medium .la-signal-medium__fx-three, .la-signal-medium .la-signal-medium__fx-four { opacity: 0; }
.la-signal-medium:hover .la-signal-medium__one, .la-signal-medium.la-on .la-signal-medium__one { animation: la-signal-medium-one 0.98s both; }
.la-signal-medium:hover .la-signal-medium__two, .la-signal-medium.la-on .la-signal-medium__two { animation: la-signal-medium-two 0.98s both; }
.la-signal-medium:hover .la-signal-medium__fx-three, .la-signal-medium.la-on .la-signal-medium__fx-three { animation: la-signal-medium-three 0.98s both; }
.la-signal-medium:hover .la-signal-medium__fx-four, .la-signal-medium.la-on .la-signal-medium__fx-four { animation: la-signal-medium-four 0.98s both; }
@keyframes la-signal-medium-one {
  0% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.27% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  13.37% { opacity: 0; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  16.33% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.63%, 70.41% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.88%, 100% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-signal-medium-two {
  0% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.27% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  13.37% { opacity: 0; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  25% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.82%, 70.41% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.88%, 100% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-signal-medium-three {
  0% { opacity: 0; stroke-width: 0px; animation-timing-function: steps(1, end); }
  42.86% { opacity: 1; stroke-width: 0px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.04% { opacity: 1; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.24% { opacity: 1; stroke-width: 2px; animation-timing-function: linear; }
  78.57% { opacity: 1; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.76% { opacity: 1; stroke-width: 0px; animation-timing-function: steps(1, end); }
  87.86%, 100% { opacity: 0; stroke-width: 0px; }
}
@keyframes la-signal-medium-four {
  0% { opacity: 0; stroke-width: 0px; animation-timing-function: steps(1, end); }
  51.02% { opacity: 1; stroke-width: 0px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.2% { opacity: 1; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.41% { opacity: 1; stroke-width: 2px; animation-timing-function: linear; }
  71.43% { opacity: 1; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.61% { opacity: 1; stroke-width: 0px; animation-timing-function: steps(1, end); }
  80.71%, 100% { opacity: 0; stroke-width: 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-signal-medium .la-signal-medium__one, .la-signal-medium .la-signal-medium__two, .la-signal-medium .la-signal-medium__fx-three, .la-signal-medium .la-signal-medium__fx-four { animation: none !important; } }
`

export function SignalMediumIcon({ size = 24, animate, className, ...props }: SignalMediumIconProps) {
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
      className={`la-signal-medium${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 20h.01" />
      <path className="la-signal-medium__one" pathLength={1} d="M7 20v-4" />
      <path className="la-signal-medium__two" pathLength={1} d="M12 20v-8" />
      <path className="la-signal-medium__fx-three" d="M17 20h.01" />
      <path className="la-signal-medium__fx-four" d="M22 20h.01" />
    </svg>
  )
}

export default SignalMediumIcon
