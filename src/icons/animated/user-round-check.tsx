import { type SVGProps, useId } from 'react'

export interface UserRoundCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: the person lifts their chin as the tick's long stroke is drawn back, the tick is flicked out, and they
// give it one deep nod, the shoulders dipping with it. The head comes down in front of the shoulders: a disc that
// moves with it masks their line.
const css = `
.la-user-round-check:hover .la-user-round-check__head, .la-user-round-check.la-on .la-user-round-check__head { animation: la-user-round-check-nod 1s both; }
.la-user-round-check:hover .la-user-round-check__body, .la-user-round-check.la-on .la-user-round-check__body { animation: la-user-round-check-dip 1s both; }
.la-user-round-check:hover .la-user-round-check__tick, .la-user-round-check.la-on .la-user-round-check__tick { animation: la-user-round-check-flick 1s both; }
@keyframes la-user-round-check-nod {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  26%, 32% { transform: translateY(-1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 56% { transform: translateY(2.8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-user-round-check-dip {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 56% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-user-round-check-flick {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  26%, 32% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .45; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  44%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-check .la-user-round-check__head, .la-user-round-check .la-user-round-check__body, .la-user-round-check .la-user-round-check__tick { animation: none !important; } }
`

export function UserRoundCheckIcon({ size = 24, animate, className, ...props }: UserRoundCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-user-round-check-behind-${uid}`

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
        <mask id={behindId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" />
          <circle className="la-user-round-check__head" cx="10" cy="8" r="5" fill="black" />
        </mask>
      </defs>
      <g mask={`url(#${behindId})`}>
        <path className="la-user-round-check__body" d="M2 21a8 8 0 0 1 13.292-6" />
      </g>
      <circle className="la-user-round-check__head" cx="10" cy="8" r="5" />
      <path className="la-user-round-check__tick" pathLength={1} d="m16 19 2 2 4-4" />
    </svg>
  )
}

export default UserRoundCheckIcon
