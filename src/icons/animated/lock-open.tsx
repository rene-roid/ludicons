import { type SVGProps, useId } from 'react'

export interface LockOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Click, and it is free: the open shackle is slammed shut and the lock turns solid black, holds, then the shackle
// springs open again with a click that sparks at its tip and all the ink runs out of the lock.
const css = `
.la-lock-open .la-lock-open__shackle { transform-box: view-box; transform-origin: 7px 11px; }
.la-lock-open .la-lock-open__fx-ink { transform-box: view-box; transform-origin: 12px 16.5px; }
.la-lock-open .la-lock-open__fx-ink, .la-lock-open .la-lock-open__fx-spark { opacity: 0; }
.la-lock-open:hover .la-lock-open__lock, .la-lock-open.la-on .la-lock-open__lock { animation: la-lock-open-lock 1.2s both; }
.la-lock-open:hover .la-lock-open__shackle, .la-lock-open.la-on .la-lock-open__shackle { animation: la-lock-open-shackle 1.2s both; }
.la-lock-open:hover .la-lock-open__fx-ink, .la-lock-open.la-on .la-lock-open__fx-ink { animation: la-lock-open-show-ink 1.2s both; }
.la-lock-open:hover .la-lock-open__fx-spark, .la-lock-open.la-on .la-lock-open__fx-spark { animation: la-lock-open-show-spark 1.2s both; }
@keyframes la-lock-open-lock {
  0% { transform: none; animation-timing-function: linear; }
  19.167% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.5% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  35.833% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.333% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.667% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-lock-open-shackle {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  10% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { transform: rotate(29deg); animation-timing-function: linear; }
  51.667% { transform: rotate(29deg); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  66.667%, 100% { transform: none; }
}
@keyframes la-lock-open-show-ink {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.833% { opacity: 1; transform: none; animation-timing-function: linear; }
  53.333% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  65.833% { opacity: 1; transform: scale(.28); animation-timing-function: steps(1, end); }
  65.917%, 100% { opacity: 0; transform: scale(.28); }
}
@keyframes la-lock-open-show-spark {
  0% { opacity: 0; stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  56.667% { opacity: 1; stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  76.667% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.8; animation-timing-function: steps(1, end); }
  77.083%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -.8; }
}
@media (prefers-reduced-motion: reduce) { .la-lock-open .la-lock-open__lock, .la-lock-open .la-lock-open__shackle, .la-lock-open .la-lock-open__fx-ink, .la-lock-open .la-lock-open__fx-spark { animation: none !important; } }
`

export function LockOpenIcon({ size = 24, animate, className, ...props }: LockOpenIconProps) {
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
      className={`la-lock-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-lock-open-above-${uid}`}>
          <path d="M-4-4h32v15H-4z" />
        </clipPath>
        <clipPath id={`la-lock-open-body-${uid}`}>
          <rect x="3" y="11" width="18" height="11" rx="2" />
        </clipPath>
        <mask id={`la-lock-open-hole-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path fill="#000" stroke="none" d="M12 13.9a1.8 1.8 0 0 1 .9 3.36v1.94a.9.9 0 0 1-1.8 0v-1.94a1.8 1.8 0 0 1 .9-3.36z" />
        </mask>
      </defs>
      <g className="la-lock-open__lock">
        <g clipPath={`url(#la-lock-open-above-${uid})`}>
          <path className="la-lock-open__shackle" d="M7 11V7a5 5 0 0 1 9.9-1" />
        </g>
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <g mask={`url(#la-lock-open-hole-${uid})`}>
          <g clipPath={`url(#la-lock-open-body-${uid})`}>
            <circle className="la-lock-open__fx-ink" cx="12" cy="16.5" r="11" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <path className="la-lock-open__fx-spark" pathLength={1} d="m19.3 3.6 1.9-1.6" />
      <path className="la-lock-open__fx-spark" pathLength={1} d="M20.1 7.2h2.6" />
    </svg>
  )
}

export default LockOpenIcon
