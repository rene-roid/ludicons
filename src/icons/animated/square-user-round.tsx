import { useId, type SVGProps } from 'react'

export interface SquareUserRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Peekaboo: circle-user-round's duck behind a square window: the person drops down behind the bottom of the frame and is gone for
// a moment; the top of the head slowly rises back over the edge and peeks, cut off by it, and the whole person pops
// back up into place. The bust is masked to the frame's centre line, where its shoulders end, so rest is untouched.
const css = `
.la-square-user-round:hover .la-square-user-round__bust, .la-square-user-round.la-on .la-square-user-round__bust { animation: la-square-user-round-duck 1.2s both; }
@keyframes la-square-user-round-duck {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, .3); }
  16%, 20% { transform: translateY(15.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  36%, 56% { transform: translateY(8px); animation-timing-function: cubic-bezier(.3, .6, .3, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-user-round .la-square-user-round__bust { animation: none !important; } }
`

export function SquareUserRoundIcon({ size = 24, animate, className, ...props }: SquareUserRoundIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const windowId = `la-square-user-round-window-${uid}`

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
      className={`la-square-user-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={windowId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="3" y="3" width="18" height="18" rx="2" fill="white" />
        </mask>
      </defs>
      <g mask={`url(#${windowId})`}>
        <g className="la-square-user-round__bust">
          <path d="M18 21a6 6 0 0 0-12 0" />
          <circle cx="12" cy="11" r="4" />
        </g>
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquareUserRoundIcon
