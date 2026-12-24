import { type SVGProps, useId } from 'react'

export interface UserCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Verified: the tick is wiped and flicked back in, and the moment it lands the avatar fills up solid from the
// shoulders to the crown; then the ink drains away again.
const css = `
.la-user-check .la-user-check__fx-solid { opacity: 0; }
.la-user-check .la-user-check__fx-solid-level { transform: translateY(22px); }
.la-user-check:hover .la-user-check__tick, .la-user-check.la-on .la-user-check__tick { animation: la-user-check-tick 1s both; }
.la-user-check:hover .la-user-check__gate, .la-user-check.la-on .la-user-check__gate { animation: la-user-check-gate 1s steps(1, end) both; }
.la-user-check:hover .la-user-check__fx-solid, .la-user-check.la-on .la-user-check__fx-solid { animation: la-user-check-fx-solid 1s steps(1, end) both; }
.la-user-check:hover .la-user-check__fx-solid-level, .la-user-check.la-on .la-user-check__fx-solid-level { animation: la-user-check-fx-solid-level 1s both; }
@keyframes la-user-check-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  23.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  37.4%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-check-gate {
  0% { opacity: 1; }
  13% { opacity: 0; }
  23.5%, 100% { opacity: 1; }
}
@keyframes la-user-check-fx-solid {
  0% { opacity: 0; }
  33.9% { opacity: 1; }
  92.2% { opacity: 0; }
}
@keyframes la-user-check-fx-solid-level {
  0%, 33.9% { transform: translateY(22px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  51.3%, 73% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.2%, 100% { transform: translateY(22px); }
}
@media (prefers-reduced-motion: reduce) { .la-user-check .la-user-check__tick, .la-user-check .la-user-check__gate, .la-user-check .la-user-check__fx-solid, .la-user-check .la-user-check__fx-solid-level { animation: none !important; } }
`

export function UserCheckIcon({ size = 24, animate, className, ...props }: UserCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const levelId = `la-user-check-level-${uid}`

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
      className={`la-user-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={levelId}>
          <rect className="la-user-check__fx-solid-level" x="0" y="1" width="24" height="22" />
        </clipPath>
      </defs>
      <g className="la-user-check__gate">
        <path className="la-user-check__tick" pathLength={1} d="m16 11 2 2 4-4" />
      </g>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <g className="la-user-check__fx-solid" clipPath={`url(#${levelId})`} fill="currentColor">
        <path className="la-user-check__fx-solid-body" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2z" />
        <circle className="la-user-check__fx-solid-head" cx="9" cy="7" r="4" />
      </g>
    </svg>
  )
}

export default UserCheckIcon
