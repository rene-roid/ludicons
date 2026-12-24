import { type SVGProps, useId } from 'react'

export interface MicIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picking up a voice: sound waves run in from both sides, and with each one that reaches the mic the level inside
// the capsule rises, until it is full; then it sinks back and the capsule is empty.
const css = `
.la-mic .la-mic__fx-in-1l, .la-mic .la-mic__fx-in-1r, .la-mic .la-mic__fx-in-2l, .la-mic .la-mic__fx-in-2r, .la-mic .la-mic__fx-level { opacity: 0; }
.la-mic:hover .la-mic__fx-level, .la-mic.la-on .la-mic__fx-level { animation: la-mic-level 1.06s both; }
.la-mic:hover .la-mic__fx-in-1l, .la-mic.la-on .la-mic__fx-in-1l { animation: la-mic-in-1l 1.06s both; }
.la-mic:hover .la-mic__fx-in-1r, .la-mic.la-on .la-mic__fx-in-1r { animation: la-mic-in-1r 1.06s both; }
.la-mic:hover .la-mic__fx-in-2l, .la-mic.la-on .la-mic__fx-in-2l { animation: la-mic-in-2l 1.06s both; }
.la-mic:hover .la-mic__fx-in-2r, .la-mic.la-on .la-mic__fx-in-2r { animation: la-mic-in-2r 1.06s both; }
@keyframes la-mic-level {
  0% { opacity: 1; transform: translate(0px, 14px); animation-timing-function: linear; }
  21.7% { opacity: 1; transform: translate(0px, 14px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  37.74% { opacity: 1; transform: translate(0px, 7.5px); animation-timing-function: linear; }
  42.45% { opacity: 1; transform: translate(0px, 7.5px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  58.49% { opacity: 1; transform: none; animation-timing-function: linear; }
  67.92% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.17%, 100% { opacity: 1; transform: translate(0px, 14px); }
}
@keyframes la-mic-in-1l {
  0% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-1.4px, 0px); animation-timing-function: steps(1, end); }
  1.89% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-1.4px, 0px); animation-timing-function: linear; }
  11.46% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(-0.28px, 0px); animation-timing-function: linear; }
  19.67% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(0.6800000000000002px, 0px); animation-timing-function: linear; }
  29.25% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(1.8px, 0px); animation-timing-function: steps(1, end); }
  29.34%, 100% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(1.8px, 0px); }
}
@keyframes la-mic-in-1r {
  0% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(1.4px, 0px); animation-timing-function: steps(1, end); }
  1.89% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(1.4px, 0px); animation-timing-function: linear; }
  11.46% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(0.28px, 0px); animation-timing-function: linear; }
  19.67% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(-0.6800000000000002px, 0px); animation-timing-function: linear; }
  29.25% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-1.8px, 0px); animation-timing-function: steps(1, end); }
  29.34%, 100% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-1.8px, 0px); }
}
@keyframes la-mic-in-2l {
  0% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-1.4px, 0px); animation-timing-function: steps(1, end); }
  22.64% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-1.4px, 0px); animation-timing-function: linear; }
  32.22% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(-0.28px, 0px); animation-timing-function: linear; }
  40.42% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(0.6800000000000002px, 0px); animation-timing-function: linear; }
  50% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(1.8px, 0px); animation-timing-function: steps(1, end); }
  50.09%, 100% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(1.8px, 0px); }
}
@keyframes la-mic-in-2r {
  0% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(1.4px, 0px); animation-timing-function: steps(1, end); }
  22.64% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(1.4px, 0px); animation-timing-function: linear; }
  32.22% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(0.28px, 0px); animation-timing-function: linear; }
  40.42% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(-0.6800000000000002px, 0px); animation-timing-function: linear; }
  50% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-1.8px, 0px); animation-timing-function: steps(1, end); }
  50.09%, 100% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-1.8px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-mic .la-mic__fx-level, .la-mic .la-mic__fx-in-1l, .la-mic .la-mic__fx-in-1r, .la-mic .la-mic__fx-in-2l, .la-mic .la-mic__fx-in-2r { animation: none !important; } }
`

export function MicIcon({ size = 24, animate, className, ...props }: MicIconProps) {
  const id = `la-mic-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-mic${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-capsule`}>
          <rect x="9" y="2" width="6" height="13" rx="3" />
        </clipPath>
      </defs>
      <path d="M12 19v3" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <rect x="9" y="2" width="6" height="13" rx="3" />
      <g clipPath={`url(#${id}-capsule)`}>
        <rect className="la-mic__fx-level" x="8" y="1" width="8" height="15" fill="currentColor" stroke="none" />
      </g>
      <path className="la-mic__fx-in-1l" pathLength={1} d="M3.6 1.6a5 5 0 0 1 0 5.4" />
      <path className="la-mic__fx-in-1r" pathLength={1} d="M20.4 1.6a5 5 0 0 0 0 5.4" />
      <path className="la-mic__fx-in-2l" pathLength={1} d="M3.6 1.6a5 5 0 0 1 0 5.4" />
      <path className="la-mic__fx-in-2r" pathLength={1} d="M20.4 1.6a5 5 0 0 0 0 5.4" />
    </svg>
  )
}

export default MicIcon
