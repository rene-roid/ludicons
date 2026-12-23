import type { SVGProps } from 'react'
import { useId } from 'react'

export interface LockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Popped and snapped shut: the shackle springs out of the body and swings wide open on its left leg, kicking the
// padlock down; it hangs open, then slams shut and the padlock jolts.
const css = `
.la-lock .la-lock__shackle { transform-box: view-box; transform-origin: 7px 11px; }
.la-lock:hover .la-lock__lock, .la-lock.la-on .la-lock__lock { animation: la-lock-jolt 1s both; }
.la-lock:hover .la-lock__shackle, .la-lock.la-on .la-lock__shackle { animation: la-lock-snap 1s both; }
@keyframes la-lock-jolt {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30%, 60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 70% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-lock-snap {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 46% { transform: translate(2.364px, 2.364px) rotate(-45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-lock .la-lock__lock, .la-lock .la-lock__shackle { animation: none !important; } }
`

export function LockIcon({ size = 24, animate, className, ...props }: LockIconProps) {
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
      className={`la-lock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-lock-above`}>
          <path d="M-4-4h32v15H-4z" />
        </clipPath>
      </defs>
      <g className="la-lock__lock">
        <g clipPath={`url(#${id}-lock-above)`}>
          <path className="la-lock__shackle" d="M7 11V7a5 5 0 0 1 10 0v4" />
        </g>
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      </g>
    </svg>
  )
}

export default LockIcon
