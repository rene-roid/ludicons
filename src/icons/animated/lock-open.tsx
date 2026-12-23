import type { SVGProps } from 'react'
import { useId } from 'react'

export interface LockOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Won't stay shut: the open shackle is drawn back and slammed down into the body on its left leg, jolting the
// padlock; it holds for a moment, then springs open again.
const css = `
.la-lock-open .la-lock-open__shackle { transform-box: view-box; transform-origin: 7px 11px; }
.la-lock-open:hover .la-lock-open__lock, .la-lock-open.la-on .la-lock-open__lock { animation: la-lock-open-jolt 1s both; }
.la-lock-open:hover .la-lock-open__shackle, .la-lock-open.la-on .la-lock-open__shackle { animation: la-lock-open-snap 1s both; }
@keyframes la-lock-open-jolt {
  0%, 31% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35%, 41% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54%, 100% { transform: none; }
}
@keyframes la-lock-open-snap {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  16%, 20% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32%, 54% { transform: translate(-.5px, 2.4px) rotate(14deg); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-lock-open .la-lock-open__lock, .la-lock-open .la-lock-open__shackle { animation: none !important; } }
`

export function LockOpenIcon({ size = 24, animate, className, ...props }: LockOpenIconProps) {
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
      className={`la-lock-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-lock-open-above`}>
          <path d="M-4-4h32v15H-4z" />
        </clipPath>
      </defs>
      <g className="la-lock-open__lock">
        <g clipPath={`url(#${id}-lock-open-above)`}>
          <path className="la-lock-open__shackle" d="M7 11V7a5 5 0 0 1 9.9-1" />
        </g>
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      </g>
    </svg>
  )
}

export default LockOpenIcon
