import { type SVGProps, useId } from 'react'

export interface UserRoundCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Verified: the tick is wiped and flicked back in, and as it lands the outline of the person closes in on itself into a
// solid avatar, shoulders first and the head just behind; then it opens up again the same way.
const css = `
.la-user-round-check .la-user-round-check__fx-solid { opacity: 0; }
.la-user-round-check .la-user-round-check__hollow-body { transform-box: view-box; transform-origin: 9px 22px; }
.la-user-round-check .la-user-round-check__hollow-head { transform-box: view-box; transform-origin: 10px 8px; }
.la-user-round-check:hover .la-user-round-check__tick, .la-user-round-check.la-on .la-user-round-check__tick { animation: la-user-round-check-tick 1.05s both; }
.la-user-round-check:hover .la-user-round-check__fx-solid, .la-user-round-check.la-on .la-user-round-check__fx-solid { animation: la-user-round-check-fx-solid 1.05s both; }
.la-user-round-check:hover .la-user-round-check__hollow-body, .la-user-round-check.la-on .la-user-round-check__hollow-body { animation: la-user-round-check-hollow-body 1.05s both; }
.la-user-round-check:hover .la-user-round-check__hollow-head, .la-user-round-check.la-on .la-user-round-check__hollow-head { animation: la-user-round-check-hollow-head 1.05s both; }
@keyframes la-user-round-check-tick {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  14.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  34.29%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-round-check-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.62% { opacity: 1; animation-timing-function: steps(1, end); }
  99.05% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-user-round-check-hollow-body {
  0%, 27.62% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51.43%, 64.76% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  92.38%, 99.9% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-user-round-check-hollow-head {
  0%, 34.29% { transform: scale(0.85); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58.1%, 71.43% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  99.05%, 99.9% { transform: scale(0.85); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-check .la-user-round-check__tick, .la-user-round-check .la-user-round-check__fx-solid, .la-user-round-check .la-user-round-check__hollow-body, .la-user-round-check .la-user-round-check__hollow-head { animation: none !important; } }
`

export function UserRoundCheckIcon({ size = 24, animate, className, ...props }: UserRoundCheckIconProps) {
  const id = `la-user-round-check-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-user-round-check__hollow-body" d="M2 23v-2a8 8 0 0 1 13.292-6l5.708 3v5z" />
            <circle className="la-user-round-check__hollow-head" cx="10" cy="8" r="5" />
          </g>
          <path d="m16 19 2 2 4-4" stroke="#000" strokeWidth={5} />
        </mask>
      </defs>
      <path d="M2 21a8 8 0 0 1 13.292-6" />
      <circle cx="10" cy="8" r="5" />
      <path className="la-user-round-check__tick" pathLength={1} d="m16 19 2 2 4-4" />
      <g className="la-user-round-check__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <path className="la-user-round-check__fx-solid-body" d="M2 22v-1a8 8 0 0 1 16 0v1z" />
        <circle className="la-user-round-check__fx-solid-head" cx="10" cy="8" r="5" />
      </g>
    </svg>
  )
}

export default UserRoundCheckIcon
