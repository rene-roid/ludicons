import { type SVGProps, useId } from 'react'

export interface UserCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Verified: the tick is wiped and flicked back in, and as it lands the outline of the person closes in on itself into a
// solid avatar, shoulders first and the head just behind; then it opens up again the same way.
const css = `
.la-user-check .la-user-check__fx-solid { opacity: 0; }
.la-user-check .la-user-check__hollow-body { transform-box: view-box; transform-origin: 9px 22px; }
.la-user-check .la-user-check__hollow-head { transform-box: view-box; transform-origin: 9px 7px; }
.la-user-check:hover .la-user-check__tick, .la-user-check.la-on .la-user-check__tick { animation: la-user-check-tick 1.05s both; }
.la-user-check:hover .la-user-check__fx-solid, .la-user-check.la-on .la-user-check__fx-solid { animation: la-user-check-fx-solid 1.05s both; }
.la-user-check:hover .la-user-check__hollow-body, .la-user-check.la-on .la-user-check__hollow-body { animation: la-user-check-hollow-body 1.05s both; }
.la-user-check:hover .la-user-check__hollow-head, .la-user-check.la-on .la-user-check__hollow-head { animation: la-user-check-hollow-head 1.05s both; }
@keyframes la-user-check-tick {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  14.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  34.29%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-check-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.62% { opacity: 1; animation-timing-function: steps(1, end); }
  99.05% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-user-check-hollow-body {
  0%, 27.62% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51.43%, 64.76% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  92.38%, 99.9% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-user-check-hollow-head {
  0%, 34.29% { transform: scale(0.81); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58.1%, 71.43% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  99.05%, 99.9% { transform: scale(0.81); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-check .la-user-check__tick, .la-user-check .la-user-check__fx-solid, .la-user-check .la-user-check__hollow-body, .la-user-check .la-user-check__hollow-head { animation: none !important; } }
`

export function UserCheckIcon({ size = 24, animate, className, ...props }: UserCheckIconProps) {
  const id = `la-user-check-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-user-check__hollow-body" d="M16 23v-4a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v4z" />
            <circle className="la-user-check__hollow-head" cx="9" cy="7" r="4" />
          </g>
        </mask>
      </defs>
      <path className="la-user-check__tick" pathLength={1} d="m16 11 2 2 4-4" />
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <g className="la-user-check__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <path className="la-user-check__fx-solid-body" d="M16 22v-3a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v3z" />
        <circle className="la-user-check__fx-solid-head" cx="9" cy="7" r="4" />
      </g>
    </svg>
  )
}

export default UserCheckIcon
