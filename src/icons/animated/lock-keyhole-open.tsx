import type { SVGProps } from 'react'
import { useId } from 'react'

export interface LockKeyholeOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Locked, then opened with the key: the open shackle is slammed down into the body on its left leg; a key goes
// into the keyhole, seen end-on, and as it is turned a quarter the shackle springs open again.
const css = `
.la-lock-keyhole-open .la-lock-keyhole-open__shackle { transform-box: view-box; transform-origin: 7px 10px; }
.la-lock-keyhole-open .la-lock-keyhole-open__fx-bow { transform-box: view-box; transform-origin: 12px 16px; opacity: 0; }
.la-lock-keyhole-open:hover .la-lock-keyhole-open__lock, .la-lock-keyhole-open.la-on .la-lock-keyhole-open__lock { animation: la-lock-keyhole-open-jolt 1.2s both; }
.la-lock-keyhole-open:hover .la-lock-keyhole-open__fx-bow, .la-lock-keyhole-open.la-on .la-lock-keyhole-open__fx-bow { animation: la-lock-keyhole-open-key 1.2s both; }
.la-lock-keyhole-open:hover .la-lock-keyhole-open__shackle, .la-lock-keyhole-open.la-on .la-lock-keyhole-open__shackle { animation: la-lock-keyhole-open-snap 1.2s both; }
@keyframes la-lock-keyhole-open-jolt {
  0%, 25% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29%, 34% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-lock-keyhole-open-key {
  0%, 26% { opacity: 0; transform: rotate(0deg) scaleY(.571); animation-timing-function: steps(1, end); }
  26.01% { opacity: 1; transform: rotate(0deg) scaleY(.571); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 40% { opacity: 1; transform: rotate(0deg) scaleY(1); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  56%, 68% { opacity: 1; transform: rotate(90deg) scaleY(1); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86%, 90% { opacity: 1; transform: rotate(180deg) scaleY(1); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  98% { opacity: 1; transform: rotate(180deg) scaleY(.571); animation-timing-function: steps(1, end); }
  98.01%, 100% { opacity: 0; transform: rotate(0deg) scaleY(.571); }
}
@keyframes la-lock-keyhole-open-snap {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  12%, 15% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26%, 53% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-lock-keyhole-open .la-lock-keyhole-open__lock, .la-lock-keyhole-open .la-lock-keyhole-open__fx-bow, .la-lock-keyhole-open .la-lock-keyhole-open__shackle { animation: none !important; } }
`

export function LockKeyholeOpenIcon({ size = 24, animate, className, ...props }: LockKeyholeOpenIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-lock-keyhole-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-lock-keyhole-open-above`}>
          <path d="M-4-4h32v14H-4z" />
        </clipPath>
      </defs>
      <g className="la-lock-keyhole-open__lock">
        <circle cx="12" cy="16" r="1" />
        <g clipPath={`url(#${id}-lock-keyhole-open-above)`}>
          <path className="la-lock-keyhole-open__shackle" d="M7 10V7a5 5 0 0 1 9.33-2.5" />
        </g>
        <rect width="18" height="12" x="3" y="10" rx="2" />
        <path className="la-lock-keyhole-open__fx-bow" d="M12 12.5a2 2 0 0 1 2 2v3a2 2 0 0 1-4 0v-3a2 2 0 0 1 2-2z" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default LockKeyholeOpenIcon
