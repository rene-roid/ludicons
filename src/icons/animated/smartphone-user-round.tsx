import { type SVGProps, useId } from 'react'

export interface SmartphoneUserRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed in on the phone: the outline of the person closes in on itself into a solid avatar and a tick is written on the
// screen for them; then the tick runs off the way it came in and the avatar opens up again.
const css = `
.la-smartphone-user-round .la-smartphone-user-round__fx-tick { opacity: 0; }
.la-smartphone-user-round .la-smartphone-user-round__fx-solid { opacity: 0; }
.la-smartphone-user-round .la-smartphone-user-round__hollow-body { transform-box: view-box; transform-origin: 17px 23px; }
.la-smartphone-user-round .la-smartphone-user-round__hollow-head { transform-box: view-box; transform-origin: 17px 15px; }
.la-smartphone-user-round:hover .la-smartphone-user-round__fx-solid, .la-smartphone-user-round.la-on .la-smartphone-user-round__fx-solid { animation: la-smartphone-user-round-fx-solid 1.05s both; }
.la-smartphone-user-round:hover .la-smartphone-user-round__hollow-body, .la-smartphone-user-round.la-on .la-smartphone-user-round__hollow-body { animation: la-smartphone-user-round-hollow-body 1.05s both; }
.la-smartphone-user-round:hover .la-smartphone-user-round__hollow-head, .la-smartphone-user-round.la-on .la-smartphone-user-round__hollow-head { animation: la-smartphone-user-round-hollow-head 1.05s both; }
.la-smartphone-user-round:hover .la-smartphone-user-round__fx-tick, .la-smartphone-user-round.la-on .la-smartphone-user-round__fx-tick { animation: la-smartphone-user-round-fx-tick 1.05s both; }
@keyframes la-smartphone-user-round-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  99.05% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-smartphone-user-round-hollow-body {
  0% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  25.71%, 65.71% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  91.43%, 99.9% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-smartphone-user-round-hollow-head {
  0%, 5.71% { transform: scale(0.75); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31.43%, 72.38% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  99.05%, 99.9% { transform: scale(0.75); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-smartphone-user-round-fx-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  28.57% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.52%, 65.71% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  85.81%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -.99; }
}
@media (prefers-reduced-motion: reduce) { .la-smartphone-user-round .la-smartphone-user-round__fx-solid, .la-smartphone-user-round .la-smartphone-user-round__hollow-body, .la-smartphone-user-round .la-smartphone-user-round__hollow-head, .la-smartphone-user-round .la-smartphone-user-round__fx-tick { animation: none !important; } }
`

export function SmartphoneUserRoundIcon({ size = 24, animate, className, ...props }: SmartphoneUserRoundIconProps) {
  const id = `la-smartphone-user-round-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-smartphone-user-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-smartphone-user-round__hollow-body" d="M21 24v-2a4 4 0 0 0-8 0v2z" />
            <circle className="la-smartphone-user-round__hollow-head" cx="17" cy="15" r="3" />
          </g>
        </mask>
      </defs>
      <path d="M10 18h.01" />
      <path d="M21 22a4 4 0 0 0-8 0" />
      <path d="M9 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" />
      <path className="la-smartphone-user-round__fx-tick" pathLength={1} d="m7.5 8.5 2 2 3.5-3.5" />
      <circle cx="17" cy="15" r="3" />
      <g className="la-smartphone-user-round__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <path className="la-smartphone-user-round__fx-solid-body" d="M21 23v-1a4 4 0 0 0-8 0v1z" />
        <circle className="la-smartphone-user-round__fx-solid-head" cx="17" cy="15" r="3" />
      </g>
    </svg>
  )
}

export default SmartphoneUserRoundIcon
