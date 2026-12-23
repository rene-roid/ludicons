import type { SVGProps } from 'react'

export interface MicSignalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On air: the signal falls silent, the voice fills the mic up from the bottom, and it goes out as a pulse that jumps
// from the near waves to the far ones, twice, until all of them are on.
const css = `
.la-mic-signal .la-mic-signal__fx-level { opacity: 0; }
.la-mic-signal:hover .la-mic-signal__fx-level, .la-mic-signal.la-on .la-mic-signal__fx-level { animation: la-mic-signal-level 1.1s both; }
.la-mic-signal:hover .la-mic-signal__near, .la-mic-signal.la-on .la-mic-signal__near { animation: la-mic-signal-near 1.1s steps(1, end) both; }
.la-mic-signal:hover .la-mic-signal__far, .la-mic-signal.la-on .la-mic-signal__far { animation: la-mic-signal-far 1.1s steps(1, end) both; }
@keyframes la-mic-signal-level {
  0%, 10% { opacity: 0; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  10.1% { opacity: 1; stroke-dasharray: .01 2; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  26%, 66% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  82% { opacity: 1; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  83%, 100% { opacity: 0; stroke-dasharray: .01 2; }
}

@keyframes la-mic-signal-near {
  0% { opacity: 1; }
  12% { opacity: 0; }
  28% { opacity: 1; }
  40% { opacity: 0; }
  54%, 100% { opacity: 1; }
}
@keyframes la-mic-signal-far {
  0% { opacity: 1; }
  5% { opacity: 0; }
  40% { opacity: 1; }
  54% { opacity: 0; }
  68%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-mic-signal .la-mic-signal__fx-level, .la-mic-signal .la-mic-signal__near, .la-mic-signal .la-mic-signal__far { animation: none !important; } }
`

export function MicSignalIcon({ size = 24, animate, className, ...props }: MicSignalIconProps) {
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
      <path d="M12 17v4" />
      <path d="M9 21h6" />
      <path className="la-mic-signal__near" d="M18 11a6 6 0 0 0-3-5.197" />
      <path className="la-mic-signal__near" d="M6 11a6 6 0 0 1 3-5.197" />
      <path className="la-mic-signal__far" d="M2 11a10 10 0 0 1 5-8.662" />
      <path className="la-mic-signal__far" d="M22 11a10 10 0 0 0-5-8.662" />
      <rect x="10" y="9" width="4" height="8" rx="2" />
      <path className="la-mic-signal__fx-level" pathLength={1} strokeWidth={3} d="M12 15v-4" />
    </svg>
  )
}

export default MicSignalIcon
