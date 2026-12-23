import { type SVGProps, useId } from 'react'

export interface UserCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Verified: the tick is wiped and flicked back in, and the moment it lands the avatar fills up solid from the
// shoulders to the crown and beams at you, chin up, with a wink; then the ink drains away again.
const css = `
.la-user-check .la-user-check__fx-solid, .la-user-check .la-user-check__fx-face, .la-user-check .la-user-check__fx-wink { opacity: 0; }
.la-user-check .la-user-check__fx-solid-level { transform: translateY(22px); }
.la-user-check:hover .la-user-check__tick, .la-user-check.la-on .la-user-check__tick { animation: la-user-check-tick 1.15s both; }
.la-user-check:hover .la-user-check__gate, .la-user-check.la-on .la-user-check__gate { animation: la-user-check-gate 1.15s steps(1, end) both; }
.la-user-check:hover .la-user-check__person, .la-user-check.la-on .la-user-check__person { animation: la-user-check-proud 1.15s both; }
.la-user-check:hover .la-user-check__fx-solid, .la-user-check.la-on .la-user-check__fx-solid { animation: la-user-check-ink 1.15s steps(1, end) both; }
.la-user-check:hover .la-user-check__fx-face, .la-user-check.la-on .la-user-check__fx-face { animation: la-user-check-beam 1.15s steps(1, end) both; }
.la-user-check:hover .la-user-check__fx-wink, .la-user-check.la-on .la-user-check__fx-wink { animation: la-user-check-wink 1.15s steps(1, end) both; }
.la-user-check:hover .la-user-check__eye, .la-user-check.la-on .la-user-check__eye { animation: la-user-check-eye 1.15s steps(1, end) both; }
.la-user-check:hover .la-user-check__fx-solid-level, .la-user-check.la-on .la-user-check__fx-solid-level { animation: la-user-check-flood 1.15s both; }
@keyframes la-user-check-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.04% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  23.48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  37.39% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-check-gate {
  0% { opacity: 1; }
  13.04% { opacity: 0; }
  23.48% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-user-check-proud {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.61% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.91% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.48% { transform: translateY(-1px); }
  73.04% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.17% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-check-ink {
  0% { opacity: 0; }
  33.91% { opacity: 1; }
  92.17% { opacity: 0; }
}
@keyframes la-user-check-beam {
  0% { opacity: 0; }
  46.09% { opacity: 1; }
  80%, 100% { opacity: 0; }
}
@keyframes la-user-check-eye {
  0% { opacity: 1; }
  59.13% { opacity: 0; }
  72.17%, 100% { opacity: 1; }
}
@keyframes la-user-check-wink {
  0% { opacity: 0; }
  59.13% { opacity: 1; }
  72.17%, 100% { opacity: 0; }
}
@keyframes la-user-check-flood {
  0% { transform: translateY(22px); }
  33.91% { transform: translateY(22px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  51.3% { transform: none; }
  73.04% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.17% { transform: translateY(22px); }
  100% { transform: translateY(22px); }
}
@media (prefers-reduced-motion: reduce) { .la-user-check .la-user-check__fx-face, .la-user-check .la-user-check__eye, .la-user-check .la-user-check__fx-wink, .la-user-check .la-user-check__tick, .la-user-check .la-user-check__gate, .la-user-check .la-user-check__person, .la-user-check .la-user-check__fx-solid, .la-user-check .la-user-check__fx-solid-level { animation: none !important; } }
`

export function UserCheckIcon({ size = 24, animate, className, ...props }: UserCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const faceId = `la-user-check-face-${uid}`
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
        <mask id={faceId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-user-check__fx-face" stroke="black" strokeWidth={1.7}>
            <path d="M7.3 5.1v.3" />
            <path className="la-user-check__eye" d="M10.7 5.1v.3" />
            <path className="la-user-check__fx-wink" strokeWidth={1.3} d="M10 5.4h1.6" />
            <path strokeWidth={1.4} d="M6.7 7.9a2.7 2.7 0 0 0 4.6 0" />
          </g>
        </mask>
      </defs>
      <g className="la-user-check__gate">
        <path className="la-user-check__tick" pathLength={1} d="m16 11 2 2 4-4" />
      </g>
      <g className="la-user-check__person">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
      </g>
      <g className="la-user-check__fx-solid" clipPath={`url(#${levelId})`}>
        <g className="la-user-check__person" fill="currentColor">
          <path className="la-user-check__fx-solid-body" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2z" />
          <g mask={`url(#${faceId})`}>
            <circle className="la-user-check__fx-solid-head" cx="9" cy="7" r="4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default UserCheckIcon
