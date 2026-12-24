import { type SVGProps, useId } from 'react'

export interface UserRoundCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Verified: the tick is wiped and flicked back in, and the moment it lands the person fills up solid from the
// shoulders to the crown; then the ink drains away again.
const css = `
.la-user-round-check .la-user-round-check__fx-solid { opacity: 0; }
.la-user-round-check .la-user-round-check__fx-solid-level { transform: translateY(22.5px); }
.la-user-round-check:hover .la-user-round-check__tick, .la-user-round-check.la-on .la-user-round-check__tick { animation: la-user-round-check-tick 1s both; }
.la-user-round-check:hover .la-user-round-check__gate, .la-user-round-check.la-on .la-user-round-check__gate { animation: la-user-round-check-gate 1s both; }
.la-user-round-check:hover .la-user-round-check__fx-solid, .la-user-round-check.la-on .la-user-round-check__fx-solid { animation: la-user-round-check-solid 1s both; }
.la-user-round-check:hover .la-user-round-check__fx-solid-level, .la-user-round-check.la-on .la-user-round-check__fx-solid-level { animation: la-user-round-check-level 1s both; }
@keyframes la-user-round-check-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  23.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  37.4%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-round-check-gate {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13% { opacity: 0; animation-timing-function: steps(1, end); }
  23.5%, 100% { opacity: 1; }
}
@keyframes la-user-round-check-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.9% { opacity: 1; animation-timing-function: steps(1, end); }
  92.2%, 100% { opacity: 0; }
}
@keyframes la-user-round-check-level {
  0%, 33.9% { transform: translate(0px, 22.5px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  51.3%, 73% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.2%, 100% { transform: translate(0px, 22.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-check .la-user-round-check__tick, .la-user-round-check .la-user-round-check__gate, .la-user-round-check .la-user-round-check__fx-solid, .la-user-round-check .la-user-round-check__fx-solid-level { animation: none !important; } }
`

export function UserRoundCheckIcon({ size = 24, animate, className, ...props }: UserRoundCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const levelId = `la-user-round-check-level-${uid}`
  const haloId = `la-user-round-check-halo-${uid}`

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
          <path className="la-user-round-check__fx-solid-level" d="M0 1h24v23H0z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={haloId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path d="m16 19 2 2 4-4" stroke="#000" strokeWidth={5} />
        </mask>
      </defs>
      <path d="M2 21a8 8 0 0 1 13.292-6" />
      <circle cx="10" cy="8" r="5" />
      <g className="la-user-round-check__fx-solid" clipPath={`url(#${levelId})`} fill="currentColor">
        <path className="la-user-round-check__fx-solid-body" mask={`url(#${haloId})`} d="M2 21a8 8 0 0 1 13.292-6V21z" />
        <circle className="la-user-round-check__fx-solid-head" cx="10" cy="8" r="5" />
      </g>
      <g className="la-user-round-check__gate">
        <path className="la-user-round-check__tick" pathLength={1} d="m16 19 2 2 4-4" />
      </g>
    </svg>
  )
}

export default UserRoundCheckIcon
