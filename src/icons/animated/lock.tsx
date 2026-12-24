import { type SVGProps, useId } from 'react'

export interface LockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Locked up tight: the shackle springs out and swings wide open, hangs there, then slams shut, and with the click
// the whole lock turns solid black with a white keyhole; then the ink runs back out through the keyhole.
const css = `
.la-lock .la-lock__shackle { transform-box: view-box; transform-origin: 7px 11px; }
.la-lock .la-lock__fx-ink { transform-box: view-box; transform-origin: 12px 16.5px; }
.la-lock .la-lock__fx-ink { opacity: 0; }
.la-lock:hover .la-lock__lock, .la-lock.la-on .la-lock__lock { animation: la-lock-lock 1.2s both; }
.la-lock:hover .la-lock__shackle, .la-lock.la-on .la-lock__shackle { animation: la-lock-shackle 1.2s both; }
.la-lock:hover .la-lock__fx-ink, .la-lock.la-on .la-lock__fx-ink { animation: la-lock-show-ink 1.2s both; }
@keyframes la-lock-lock {
  0% { transform: none; animation-timing-function: linear; }
  4.167% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.5% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20.833% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.333% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  61.667%, 100% { transform: none; }
}
@keyframes la-lock-shackle {
  0% { transform: none; animation-timing-function: linear; }
  3.333% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.167% { transform: translate(2.364px, 2.364px) rotate(-45deg); animation-timing-function: linear; }
  35% { transform: translate(2.364px, 2.364px) rotate(-45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.833%, 100% { transform: none; }
}
@keyframes la-lock-show-ink {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  45.833% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.667% { opacity: 1; transform: none; animation-timing-function: linear; }
  78.333% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  90.833% { opacity: 1; transform: scale(.28); animation-timing-function: steps(1, end); }
  90.917%, 100% { opacity: 0; transform: scale(.28); }
}
@media (prefers-reduced-motion: reduce) { .la-lock .la-lock__lock, .la-lock .la-lock__shackle, .la-lock .la-lock__fx-ink { animation: none !important; } }
`

export function LockIcon({ size = 24, animate, className, ...props }: LockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
        <clipPath id={`la-lock-above-${uid}`}>
          <path d="M-4-4h32v15H-4z" />
        </clipPath>
        <clipPath id={`la-lock-body-${uid}`}>
          <rect x="3" y="11" width="18" height="11" rx="2" />
        </clipPath>
        <mask id={`la-lock-hole-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path fill="#000" stroke="none" d="M12 13.9a1.8 1.8 0 0 1 .9 3.36v1.94a.9.9 0 0 1-1.8 0v-1.94a1.8 1.8 0 0 1 .9-3.36z" />
        </mask>
      </defs>
      <g className="la-lock__lock">
        <g clipPath={`url(#la-lock-above-${uid})`}>
          <path className="la-lock__shackle" d="M7 11V7a5 5 0 0 1 10 0v4" />
        </g>
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <g mask={`url(#la-lock-hole-${uid})`}>
          <g clipPath={`url(#la-lock-body-${uid})`}>
            <circle className="la-lock__fx-ink" cx="12" cy="16.5" r="11" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LockIcon
