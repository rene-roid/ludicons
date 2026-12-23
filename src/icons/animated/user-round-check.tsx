import { type SVGProps, useId } from 'react'

export interface UserRoundCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Verified: the tick is wiped and flicked back in, and the moment it lands the avatar fills up solid from the
// shoulders to the crown and stands tall; then the ink drains away again.
const css = `
.la-user-round-check .la-user-round-check__fx-solid { opacity: 0; }
.la-user-round-check .la-user-round-check__fx-solid-level { transform: translateY(22px); }
.la-user-round-check:hover .la-user-round-check__tick, .la-user-round-check.la-on .la-user-round-check__tick { animation: la-user-round-check-tick 1.15s both; }
.la-user-round-check:hover .la-user-round-check__gate, .la-user-round-check.la-on .la-user-round-check__gate { animation: la-user-round-check-gate 1.15s steps(1, end) both; }
.la-user-round-check:hover .la-user-round-check__person, .la-user-round-check.la-on .la-user-round-check__person { animation: la-user-round-check-proud 1.15s both; }
.la-user-round-check:hover .la-user-round-check__fx-solid, .la-user-round-check.la-on .la-user-round-check__fx-solid { animation: la-user-round-check-ink 1.15s steps(1, end) both; }
.la-user-round-check:hover .la-user-round-check__fx-solid-level, .la-user-round-check.la-on .la-user-round-check__fx-solid-level { animation: la-user-round-check-flood 1.15s both; }
@keyframes la-user-round-check-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.04% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  23.48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  37.39% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-round-check-gate {
  0% { opacity: 1; }
  13.04% { opacity: 0; }
  23.48% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-user-round-check-proud {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.61% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.91% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.48% { transform: translateY(-1px); }
  73.04% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.17% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-round-check-ink {
  0% { opacity: 0; }
  33.91% { opacity: 1; }
  92.17% { opacity: 0; }
}
@keyframes la-user-round-check-flood {
  0% { transform: translateY(22px); }
  33.91% { transform: translateY(22px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  51.3% { transform: none; }
  73.04% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.17% { transform: translateY(22px); }
  100% { transform: translateY(22px); }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-check .la-user-round-check__tick, .la-user-round-check .la-user-round-check__gate, .la-user-round-check .la-user-round-check__person, .la-user-round-check .la-user-round-check__fx-solid, .la-user-round-check .la-user-round-check__fx-solid-level { animation: none !important; } }
`

export function UserRoundCheckIcon({ size = 24, animate, className, ...props }: UserRoundCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const levelId = `la-user-round-check-level-${uid}`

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
      className={`la-user-round-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={levelId}>
          <rect className="la-user-round-check__fx-solid-level" x="0" y="1" width="24" height="22" />
        </clipPath>
      </defs>
      <g className="la-user-round-check__gate">
        <path className="la-user-round-check__tick" pathLength={1} d="m16 19 2 2 4-4" />
      </g>
      <g className="la-user-round-check__person">
        <path d="M2 21a8 8 0 0 1 13.292-6" />
        <circle cx="10" cy="8" r="5" />
      </g>
      <g className="la-user-round-check__fx-solid" clipPath={`url(#${levelId})`}>
        <g className="la-user-round-check__person" fill="currentColor">
          <path className="la-user-round-check__fx-solid-body" d="M2 21a8 8 0 0 1 13.292-6L13 18v3z" />
          <circle className="la-user-round-check__fx-solid-head" cx="10" cy="8" r="5" />
        </g>
      </g>
    </svg>
  )
}

export default UserRoundCheckIcon
