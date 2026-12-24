import { type SVGProps, useId } from 'react'

export interface MicSignalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On air: the signal goes quiet, the far waves first, a voice fills the mic up from the bottom, and the waves go
// out again one after the other, first the near ones, then the far ones; then the mic sinks back to empty.
const css = `
.la-mic-signal .la-mic-signal__fx-level { opacity: 0; }
.la-mic-signal:hover .la-mic-signal__far, .la-mic-signal.la-on .la-mic-signal__far { animation: la-mic-signal-far 1.04s both; }
.la-mic-signal:hover .la-mic-signal__near, .la-mic-signal.la-on .la-mic-signal__near { animation: la-mic-signal-near 1.04s both; }
.la-mic-signal:hover .la-mic-signal__fx-level, .la-mic-signal.la-on .la-mic-signal__fx-level { animation: la-mic-signal-level 1.04s both; }
@keyframes la-mic-signal-far {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.35% { opacity: 1; stroke-dasharray: 0.03 2; stroke-dashoffset: -0.485; animation-timing-function: steps(1, end); }
  16.44% { opacity: 0; stroke-dasharray: 0.03 2; stroke-dashoffset: -0.485; animation-timing-function: steps(1, end); }
  53.85% { opacity: 1; stroke-dasharray: 0.03 2; stroke-dashoffset: -0.485; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  71.15%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-mic-signal-near {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.73% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.08% { opacity: 1; stroke-dasharray: 0.03 2; stroke-dashoffset: -0.485; animation-timing-function: steps(1, end); }
  23.17% { opacity: 0; stroke-dasharray: 0.03 2; stroke-dashoffset: -0.485; animation-timing-function: steps(1, end); }
  40.38% { opacity: 1; stroke-dasharray: 0.03 2; stroke-dashoffset: -0.485; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  57.69%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-mic-signal-level {
  0% { opacity: 1; transform: translate(0px, 9px); animation-timing-function: linear; }
  16.35% { opacity: 1; transform: translate(0px, 9px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  38.46% { opacity: 1; transform: none; animation-timing-function: linear; }
  69.23% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.12%, 100% { opacity: 1; transform: translate(0px, 9px); }
}
@media (prefers-reduced-motion: reduce) { .la-mic-signal .la-mic-signal__far, .la-mic-signal .la-mic-signal__near, .la-mic-signal .la-mic-signal__fx-level { animation: none !important; } }
`

export function MicSignalIcon({ size = 24, animate, className, ...props }: MicSignalIconProps) {
  const id = `la-mic-signal-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-mic-signal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-capsule`}>
          <rect x="10" y="9" width="4" height="8" rx="2" />
        </clipPath>
      </defs>
      <path d="M12 17v4" />
      <path d="M9 21h6" />
      <path className="la-mic-signal__near" pathLength={1} d="M18 11a6 6 0 0 0-3-5.197" />
      <path className="la-mic-signal__near" pathLength={1} d="M6 11a6 6 0 0 1 3-5.197" />
      <path className="la-mic-signal__far" pathLength={1} d="M2 11a10 10 0 0 1 5-8.662" />
      <path className="la-mic-signal__far" pathLength={1} d="M22 11a10 10 0 0 0-5-8.662" />
      <rect x="10" y="9" width="4" height="8" rx="2" />
      <g clipPath={`url(#${id}-capsule)`}>
        <rect className="la-mic-signal__fx-level" x="9" y="8" width="6" height="10" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default MicSignalIcon
