import { type SVGProps, useId } from 'react'

export interface UserCheckPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Verified: the tick is wiped and flicked back in, and the moment it lands the avatar fills up solid from the
// shoulders to the crown and beams at you, chin up, with a wink; then the ink drains away again.
const css = `
.la-user-check-playful .la-user-check-playful__fx-solid, .la-user-check-playful .la-user-check-playful__fx-face, .la-user-check-playful .la-user-check-playful__fx-wink { opacity: 0; }
.la-user-check-playful .la-user-check-playful__fx-solid-level { transform: translateY(22px); }
.la-user-check-playful:hover .la-user-check-playful__tick, .la-user-check-playful.la-on .la-user-check-playful__tick { animation: la-user-check-playful-tick 1.15s both; }
.la-user-check-playful:hover .la-user-check-playful__gate, .la-user-check-playful.la-on .la-user-check-playful__gate { animation: la-user-check-playful-gate 1.15s steps(1, end) both; }
.la-user-check-playful:hover .la-user-check-playful__person, .la-user-check-playful.la-on .la-user-check-playful__person { animation: la-user-check-playful-proud 1.15s both; }
.la-user-check-playful:hover .la-user-check-playful__fx-solid, .la-user-check-playful.la-on .la-user-check-playful__fx-solid { animation: la-user-check-playful-ink 1.15s steps(1, end) both; }
.la-user-check-playful:hover .la-user-check-playful__fx-face, .la-user-check-playful.la-on .la-user-check-playful__fx-face { animation: la-user-check-playful-beam 1.15s steps(1, end) both; }
.la-user-check-playful:hover .la-user-check-playful__fx-wink, .la-user-check-playful.la-on .la-user-check-playful__fx-wink { animation: la-user-check-playful-wink 1.15s steps(1, end) both; }
.la-user-check-playful:hover .la-user-check-playful__eye, .la-user-check-playful.la-on .la-user-check-playful__eye { animation: la-user-check-playful-eye 1.15s steps(1, end) both; }
.la-user-check-playful:hover .la-user-check-playful__fx-solid-level, .la-user-check-playful.la-on .la-user-check-playful__fx-solid-level { animation: la-user-check-playful-flood 1.15s both; }
@keyframes la-user-check-playful-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.04% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  23.48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  37.39% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-check-playful-gate {
  0% { opacity: 1; }
  13.04% { opacity: 0; }
  23.48% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-user-check-playful-proud {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.61% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.91% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.48% { transform: translateY(-1px); }
  73.04% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.17% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-check-playful-ink {
  0% { opacity: 0; }
  33.91% { opacity: 1; }
  92.17% { opacity: 0; }
}
@keyframes la-user-check-playful-beam {
  0% { opacity: 0; }
  46.09% { opacity: 1; }
  80%, 100% { opacity: 0; }
}
@keyframes la-user-check-playful-eye {
  0% { opacity: 1; }
  59.13% { opacity: 0; }
  72.17%, 100% { opacity: 1; }
}
@keyframes la-user-check-playful-wink {
  0% { opacity: 0; }
  59.13% { opacity: 1; }
  72.17%, 100% { opacity: 0; }
}
@keyframes la-user-check-playful-flood {
  0% { transform: translateY(22px); }
  33.91% { transform: translateY(22px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  51.3% { transform: none; }
  73.04% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.17% { transform: translateY(22px); }
  100% { transform: translateY(22px); }
}
@media (prefers-reduced-motion: reduce) { .la-user-check-playful .la-user-check-playful__fx-face, .la-user-check-playful .la-user-check-playful__eye, .la-user-check-playful .la-user-check-playful__fx-wink, .la-user-check-playful .la-user-check-playful__tick, .la-user-check-playful .la-user-check-playful__gate, .la-user-check-playful .la-user-check-playful__person, .la-user-check-playful .la-user-check-playful__fx-solid, .la-user-check-playful .la-user-check-playful__fx-solid-level { animation: none !important; } }
`

export function UserCheckPlayfulIcon({ size = 24, animate, className, ...props }: UserCheckPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const faceId = `la-user-check-playful-face-${uid}`
  const levelId = `la-user-check-playful-level-${uid}`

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
      className={`la-user-check-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={levelId}>
          <rect className="la-user-check-playful__fx-solid-level" x="0" y="1" width="24" height="22" />
        </clipPath>
        <mask id={faceId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-user-check-playful__fx-face" stroke="black" strokeWidth={1.7}>
            <path d="M7.3 5.1v.3" />
            <path className="la-user-check-playful__eye" d="M10.7 5.1v.3" />
            <path className="la-user-check-playful__fx-wink" strokeWidth={1.3} d="M10 5.4h1.6" />
            <path strokeWidth={1.4} d="M6.7 7.9a2.7 2.7 0 0 0 4.6 0" />
          </g>
        </mask>
      </defs>
      <g className="la-user-check-playful__gate">
        <path className="la-user-check-playful__tick" pathLength={1} d="m16 11 2 2 4-4" />
      </g>
      <g className="la-user-check-playful__person">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
      </g>
      <g className="la-user-check-playful__fx-solid" clipPath={`url(#${levelId})`}>
        <g className="la-user-check-playful__person" fill="currentColor">
          <path className="la-user-check-playful__fx-solid-body" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2z" />
          <g mask={`url(#${faceId})`}>
            <circle className="la-user-check-playful__fx-solid-head" cx="9" cy="7" r="4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default UserCheckPlayfulIcon
