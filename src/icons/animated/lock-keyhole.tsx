import { type SVGProps, useId } from 'react'

export interface LockKeyholeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Locked, the same way as lock: the shackle springs up and swings open, slams shut, and with the click the body turns
// solid round a white keyhole; then the ink runs back out through the keyhole.
const css = `
.la-lock-keyhole .la-lock-keyhole__shackle { transform-box: view-box; transform-origin: 7px 10px; }
.la-lock-keyhole .la-lock-keyhole__fx-ink { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-lock-keyhole:hover .la-lock-keyhole__lock, .la-lock-keyhole.la-on .la-lock-keyhole__lock { animation: la-lock-keyhole-lock 1.1s both; }
.la-lock-keyhole:hover .la-lock-keyhole__shackle, .la-lock-keyhole.la-on .la-lock-keyhole__shackle { animation: la-lock-keyhole-shackle 1.1s both; }
.la-lock-keyhole:hover .la-lock-keyhole__keyhole, .la-lock-keyhole.la-on .la-lock-keyhole__keyhole { animation: la-lock-keyhole-keyhole 1.1s both; }
.la-lock-keyhole:hover .la-lock-keyhole__fx-ink, .la-lock-keyhole.la-on .la-lock-keyhole__fx-ink { animation: la-lock-keyhole-fx-ink 1.1s both; }
@keyframes la-lock-keyhole-lock {
  0%, 45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.182% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.818%, 100% { transform: none; }
}
@keyframes la-lock-keyhole-shackle {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.636% { transform: translate(2.364px, 2.364px) rotate(-45deg); animation-timing-function: linear; }
  34.091% { transform: translate(2.364px, 2.364px) rotate(-45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 100% { transform: none; }
}
@keyframes la-lock-keyhole-keyhole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  45.455% { opacity: 0; animation-timing-function: steps(1, end); }
  92.727%, 100% { opacity: 1; }
}
@keyframes la-lock-keyhole-fx-ink {
  0% { opacity: 0; transform: scale(.18); animation-timing-function: steps(1, end); }
  45.455% { opacity: 1; transform: scale(.18); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.364% { opacity: 1; transform: none; animation-timing-function: linear; }
  77.273% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.727% { opacity: 1; transform: scale(.18); animation-timing-function: steps(1, end); }
  92.818%, 100% { opacity: 0; transform: scale(.18); }
}
@media (prefers-reduced-motion: reduce) { .la-lock-keyhole .la-lock-keyhole__lock, .la-lock-keyhole .la-lock-keyhole__shackle, .la-lock-keyhole .la-lock-keyhole__keyhole, .la-lock-keyhole .la-lock-keyhole__fx-ink { animation: none !important; } }
`

export function LockKeyholeIcon({ size = 24, animate, className, ...props }: LockKeyholeIconProps) {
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
      className={`la-lock-keyhole${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-lock-keyhole-above-${uid}`}>
          <path d="M-4-4h32v14H-4z" />
        </clipPath>
        <clipPath id={`la-lock-keyhole-body-${uid}`}>
          <rect x="3" y="10" width="18" height="12" rx="2" />
        </clipPath>
        <mask id={`la-lock-keyhole-hole-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle cx="12" cy="16" r="2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-lock-keyhole__lock">
        <circle className="la-lock-keyhole__keyhole" cx="12" cy="16" r="1" />
        <g clipPath={`url(#la-lock-keyhole-above-${uid})`}>
          <path className="la-lock-keyhole__shackle" d="M7 10V7a5 5 0 0 1 10 0v3" />
        </g>
        <rect x="3" y="10" width="18" height="12" rx="2" />
        <g mask={`url(#la-lock-keyhole-hole-${uid})`}>
          <g clipPath={`url(#la-lock-keyhole-body-${uid})`}>
            <circle className="la-lock-keyhole__fx-ink" cx="12" cy="16" r="11" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LockKeyholeIcon
