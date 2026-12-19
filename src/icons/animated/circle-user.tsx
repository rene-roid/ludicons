import { type SVGProps, useId } from 'react'

export interface CircleUserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Peekaboo: the person in the round window ducks down below the bottom of the rim, falling faster and faster, until
// only the head peeks over it; the head looks left, then right, and the person pops back up into place, slowing.
// The bust is masked to the ring's centre line, so it slips behind the rim; its shoulders end on that line, so at
// rest the mask hides nothing the ring's stroke doesn't already cover.
const css = `
.la-circle-user:hover .la-circle-user__bust, .la-circle-user.la-on .la-circle-user__bust { animation: la-circle-user-duck 1.2s both; }
.la-circle-user:hover .la-circle-user__head, .la-circle-user.la-on .la-circle-user__head { animation: la-circle-user-look 1.2s both; }
@keyframes la-circle-user-duck {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  18% { transform: translateY(7px); animation-timing-function: ease-out; }
  21%, 50% { transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-circle-user-look {
  0%, 22% { transform: none; animation-timing-function: ease-in-out; }
  29%, 33% { transform: translateX(-1.5px); animation-timing-function: ease-in-out; }
  41%, 45% { transform: translateX(1.5px); animation-timing-function: ease-in-out; }
  51%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-user .la-circle-user__bust, .la-circle-user .la-circle-user__head { animation: none !important; } }
`

export function CircleUserIcon({ size = 24, animate, className, ...props }: CircleUserIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const windowId = `la-circle-user-window-${uid}`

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
      className={`la-circle-user${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={windowId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="white" />
        </mask>
      </defs>
      <g mask={`url(#${windowId})`}>
        <g className="la-circle-user__bust">
          <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
          <g className="la-circle-user__head">
            <circle cx="12" cy="10" r="3" />
          </g>
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleUserIcon
