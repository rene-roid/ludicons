import { type SVGProps, useId } from 'react'

export interface MicOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Muted: the slash draws back and the gaps in the mic close; a sound wave runs in from both sides and the level
// rises, but the slash comes down across the mic, the level sinks away and the gaps open again. The gaps have
// their own fillers, which grow out of the lines that are really there.
const css = `
.la-mic-off .la-mic-off__fx-in-l, .la-mic-off .la-mic-off__fx-in-r, .la-mic-off .la-mic-off__fx-level, .la-mic-off .la-mic-off__fx-gap-1, .la-mic-off .la-mic-off__fx-gap-2 { opacity: 0; }
.la-mic-off:hover .la-mic-off__slash, .la-mic-off.la-on .la-mic-off__slash { animation: la-mic-off-slash 1.06s both; }
.la-mic-off:hover .la-mic-off__fx-gap-1, .la-mic-off.la-on .la-mic-off__fx-gap-1 { animation: la-mic-off-gap-1 1.06s both; }
.la-mic-off:hover .la-mic-off__fx-gap-2, .la-mic-off.la-on .la-mic-off__fx-gap-2 { animation: la-mic-off-gap-2 1.06s both; }
.la-mic-off:hover .la-mic-off__fx-level, .la-mic-off.la-on .la-mic-off__fx-level { animation: la-mic-off-level 1.06s both; }
.la-mic-off:hover .la-mic-off__fx-in-l, .la-mic-off.la-on .la-mic-off__fx-in-l { animation: la-mic-off-in-l 1.06s both; }
.la-mic-off:hover .la-mic-off__fx-in-r, .la-mic-off.la-on .la-mic-off__fx-in-r { animation: la-mic-off-in-r 1.06s both; }
@keyframes la-mic-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.87% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  18.96% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  56.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  77.36%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-mic-off-gap-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  10.38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  60.38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.7% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  71.79%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; }
}
@keyframes la-mic-off-gap-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  3.77% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.04% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  66.04% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  77.45%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; }
}
@keyframes la-mic-off-level {
  0% { opacity: 1; transform: translate(0px, 14px); animation-timing-function: linear; }
  37.74% { opacity: 1; transform: translate(0px, 14px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  53.77% { opacity: 1; transform: translate(0px, 4px); animation-timing-function: linear; }
  60.38% { opacity: 1; transform: translate(0px, 4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.02%, 100% { opacity: 1; transform: translate(0px, 14px); }
}
@keyframes la-mic-off-in-l {
  0% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-1.4px, 0px); animation-timing-function: steps(1, end); }
  16.98% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-1.4px, 0px); animation-timing-function: linear; }
  27.55% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(-0.28px, 0px); animation-timing-function: linear; }
  36.6% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(0.6800000000000002px, 0px); animation-timing-function: linear; }
  47.17% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(1.8px, 0px); animation-timing-function: steps(1, end); }
  47.26%, 100% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(1.8px, 0px); }
}
@keyframes la-mic-off-in-r {
  0% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(1.4px, 0px); animation-timing-function: steps(1, end); }
  16.98% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(1.4px, 0px); animation-timing-function: linear; }
  27.55% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(0.28px, 0px); animation-timing-function: linear; }
  36.6% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(-0.6800000000000002px, 0px); animation-timing-function: linear; }
  47.17% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-1.8px, 0px); animation-timing-function: steps(1, end); }
  47.26%, 100% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-1.8px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-mic-off .la-mic-off__slash, .la-mic-off .la-mic-off__fx-gap-1, .la-mic-off .la-mic-off__fx-gap-2, .la-mic-off .la-mic-off__fx-level, .la-mic-off .la-mic-off__fx-in-l, .la-mic-off .la-mic-off__fx-in-r { animation: none !important; } }
`

export function MicOffIcon({ size = 24, animate, className, ...props }: MicOffIconProps) {
  const id = `la-mic-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-mic-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-capsule`}>
          <rect x="9" y="2" width="6" height="13" rx="3" />
        </clipPath>
      </defs>
      <path d="M12 19v3" />
      <path d="M15 9.34V5a3 3 0 0 0-5.68-1.33" />
      <path d="M16.95 16.95A7 7 0 0 1 5 12v-2" />
      <path d="M18.89 13.23A7 7 0 0 0 19 12v-2" />
      <path d="M9 9v3a3 3 0 0 0 5.12 2.12" />
      <path className="la-mic-off__fx-gap-1" pathLength={1} d="M9 9V5a3 3 0 0 1 .32-1.33" />
      <path className="la-mic-off__fx-gap-2" pathLength={1} d="M15 9.34V12a3 3 0 0 1-.88 2.12" />
      <path className="la-mic-off__fx-gap-2" pathLength={1} d="M18.89 13.23a7 7 0 0 1-1.94 3.72" />
      <g clipPath={`url(#${id}-capsule)`}>
        <rect className="la-mic-off__fx-level" x="8" y="1" width="8" height="15" fill="currentColor" stroke="none" />
      </g>
      <path className="la-mic-off__fx-in-l" pathLength={1} d="M3.6 1.6a5 5 0 0 1 0 5.4" />
      <path className="la-mic-off__fx-in-r" pathLength={1} d="M20.4 1.6a5 5 0 0 0 0 5.4" />
      <path className="la-mic-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default MicOffIcon
