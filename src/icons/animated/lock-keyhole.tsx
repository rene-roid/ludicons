import type { SVGProps } from 'react'
import { useId } from 'react'

export interface LockKeyholeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unlocked with a key: a key goes into the keyhole and is seen end-on; it is turned a quarter, the shackle springs
// out and swings wide open; it slams shut as the key is turned back, and the key is pulled out.
const css = `
.la-lock-keyhole .la-lock-keyhole__shackle { transform-box: view-box; transform-origin: 7px 10px; }
.la-lock-keyhole .la-lock-keyhole__fx-bow { transform-box: view-box; transform-origin: 12px 16px; opacity: 0; }
.la-lock-keyhole:hover .la-lock-keyhole__lock, .la-lock-keyhole.la-on .la-lock-keyhole__lock { animation: la-lock-keyhole-jolt 1.2s both; }
.la-lock-keyhole:hover .la-lock-keyhole__fx-bow, .la-lock-keyhole.la-on .la-lock-keyhole__fx-bow { animation: la-lock-keyhole-key 1.2s both; }
.la-lock-keyhole:hover .la-lock-keyhole__shackle, .la-lock-keyhole.la-on .la-lock-keyhole__shackle { animation: la-lock-keyhole-snap 1.2s both; }
@keyframes la-lock-keyhole-jolt {
  0%, 65% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69%, 74% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-lock-keyhole-key {
  0%, 2% { opacity: 0; transform: rotate(0deg) scaleY(.571); animation-timing-function: steps(1, end); }
  2.01% { opacity: 1; transform: rotate(0deg) scaleY(.571); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 13% { opacity: 1; transform: rotate(0deg) scaleY(1); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  29%, 54% { opacity: 1; transform: rotate(90deg) scaleY(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66%, 74% { opacity: 1; transform: rotate(0deg) scaleY(1); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92% { opacity: 1; transform: rotate(0deg) scaleY(.571); animation-timing-function: steps(1, end); }
  92.01%, 100% { opacity: 0; transform: rotate(0deg) scaleY(.571); }
}
@keyframes la-lock-keyhole-snap {
  0%, 26% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 54% { transform: translate(2.657px, 2.657px) rotate(-45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-lock-keyhole .la-lock-keyhole__lock, .la-lock-keyhole .la-lock-keyhole__fx-bow, .la-lock-keyhole .la-lock-keyhole__shackle { animation: none !important; } }
`

export function LockKeyholeIcon({ size = 24, animate, className, ...props }: LockKeyholeIconProps) {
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
      className={`la-lock-keyhole${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-lock-keyhole-above`}>
          <path d="M-4-4h32v14H-4z" />
        </clipPath>
      </defs>
      <g className="la-lock-keyhole__lock">
        <g clipPath={`url(#${id}-lock-keyhole-above)`}>
          <path className="la-lock-keyhole__shackle" d="M7 10V7a5 5 0 0 1 10 0v3" />
        </g>
        <rect x="3" y="10" width="18" height="12" rx="2" />
        <circle cx="12" cy="16" r="1" />
        <path className="la-lock-keyhole__fx-bow" d="M12 12.5a2 2 0 0 1 2 2v3a2 2 0 0 1-4 0v-3a2 2 0 0 1 2-2z" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default LockKeyholeIcon
