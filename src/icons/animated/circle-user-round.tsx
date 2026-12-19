import { type SVGProps, useId } from 'react'

export interface CircleUserRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Peekaboo: circle-user's duck with the round bust: the person ducks down behind the bottom of the rim, falling
// faster and faster, until only the head and the top of the shoulders peek over it; the head looks left, then right,
// and the person pops back up into place, slowing. The bust is masked to the ring's centre line, so it slips behind
// the rim; its shoulders end on that line, so at rest the mask hides nothing the ring's stroke doesn't already cover.
const css = `
.la-circle-user-round:hover .la-circle-user-round__bust, .la-circle-user-round.la-on .la-circle-user-round__bust { animation: la-circle-user-round-duck 1.2s both; }
.la-circle-user-round:hover .la-circle-user-round__head, .la-circle-user-round.la-on .la-circle-user-round__head { animation: la-circle-user-round-look 1.2s both; }
@keyframes la-circle-user-round-duck {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  18% { transform: translateY(5px); animation-timing-function: ease-out; }
  21%, 50% { transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-circle-user-round-look {
  0%, 22% { transform: none; animation-timing-function: ease-in-out; }
  29%, 33% { transform: translateX(-1.5px); animation-timing-function: ease-in-out; }
  41%, 45% { transform: translateX(1.5px); animation-timing-function: ease-in-out; }
  51%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-user-round .la-circle-user-round__bust, .la-circle-user-round .la-circle-user-round__head { animation: none !important; } }
`

export function CircleUserRoundIcon({ size = 24, animate, className, ...props }: CircleUserRoundIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const windowId = `la-circle-user-round-window-${uid}`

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
      className={`la-circle-user-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={windowId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="white" />
        </mask>
      </defs>
      <g mask={`url(#${windowId})`}>
        <g className="la-circle-user-round__bust">
          <path d="M17.925 20.056a6 6 0 0 0-11.851.001" />
          <g className="la-circle-user-round__head">
            <circle cx="12" cy="11" r="4" />
          </g>
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleUserRoundIcon
