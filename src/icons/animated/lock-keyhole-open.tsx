import { type SVGProps, useId } from 'react'

export interface LockKeyholeOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened with the key: the shackle is slammed shut and the lock turns solid black; a key goes into the white
// keyhole, turns a quarter, and with the click the shackle springs open and the ink runs out of the lock.
const css = `
.la-lock-keyhole-open .la-lock-keyhole-open__shackle { transform-box: view-box; transform-origin: 7px 10px; }
.la-lock-keyhole-open .la-lock-keyhole-open__fx-ink { transform-box: view-box; transform-origin: 12px 16px; }
.la-lock-keyhole-open .la-lock-keyhole-open__key { transform-box: view-box; transform-origin: 12px 16px; }
.la-lock-keyhole-open .la-lock-keyhole-open__fx-key, .la-lock-keyhole-open .la-lock-keyhole-open__fx-ink { opacity: 0; }
.la-lock-keyhole-open:hover .la-lock-keyhole-open__lock, .la-lock-keyhole-open.la-on .la-lock-keyhole-open__lock { animation: la-lock-keyhole-open-lock 1.2s both; }
.la-lock-keyhole-open:hover .la-lock-keyhole-open__shackle, .la-lock-keyhole-open.la-on .la-lock-keyhole-open__shackle { animation: la-lock-keyhole-open-shackle 1.2s both; }
.la-lock-keyhole-open:hover .la-lock-keyhole-open__fx-ink, .la-lock-keyhole-open.la-on .la-lock-keyhole-open__fx-ink { animation: la-lock-keyhole-open-show-ink 1.2s both; }
.la-lock-keyhole-open:hover .la-lock-keyhole-open__dot, .la-lock-keyhole-open.la-on .la-lock-keyhole-open__dot { animation: la-lock-keyhole-open-dot 1.2s both; }
.la-lock-keyhole-open:hover .la-lock-keyhole-open__fx-key, .la-lock-keyhole-open.la-on .la-lock-keyhole-open__fx-key { animation: la-lock-keyhole-open-show-key 1.2s both; }
.la-lock-keyhole-open:hover .la-lock-keyhole-open__key, .la-lock-keyhole-open.la-on .la-lock-keyhole-open__key { animation: la-lock-keyhole-open-key 1.2s both; }
@keyframes la-lock-keyhole-open-lock {
  0% { transform: none; animation-timing-function: linear; }
  20.833% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.167% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  37.5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.333% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.667% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-lock-keyhole-open-shackle {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  11.667% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.667% { transform: rotate(30deg); animation-timing-function: linear; }
  61.667% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  76.667%, 100% { transform: none; }
}
@keyframes la-lock-keyhole-open-show-ink {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  21.667% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.5% { opacity: 1; transform: none; animation-timing-function: linear; }
  65.833% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  78.333% { opacity: 1; transform: scale(.28); animation-timing-function: steps(1, end); }
  78.417%, 100% { opacity: 0; transform: scale(.28); }
}
@keyframes la-lock-keyhole-open-dot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  27.5% { opacity: 0; animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 1; }
}
@keyframes la-lock-keyhole-open-show-key {
  0% { opacity: 0; stroke-width: 1px; animation-timing-function: steps(1, end); }
  28.333% { opacity: 1; stroke-width: 1px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.667% { opacity: 1; stroke-width: 3.2px; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; stroke-width: 3.2px; }
}
@keyframes la-lock-keyhole-open-key {
  0% { transform: none; animation-timing-function: linear; }
  43.333% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  61.667% { transform: rotate(90deg); animation-timing-function: linear; }
  79.167% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  82.5%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-lock-keyhole-open .la-lock-keyhole-open__lock, .la-lock-keyhole-open .la-lock-keyhole-open__shackle, .la-lock-keyhole-open .la-lock-keyhole-open__fx-ink, .la-lock-keyhole-open .la-lock-keyhole-open__dot, .la-lock-keyhole-open .la-lock-keyhole-open__fx-key, .la-lock-keyhole-open .la-lock-keyhole-open__key { animation: none !important; } }
`

export function LockKeyholeOpenIcon({ size = 24, animate, className, ...props }: LockKeyholeOpenIconProps) {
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
      className={`la-lock-keyhole-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-lock-keyhole-open-above-${uid}`}>
          <path d="M-4-4h32v14H-4z" />
        </clipPath>
        <clipPath id={`la-lock-keyhole-open-body-${uid}`}>
          <rect x="3" y="10" width="18" height="12" rx="2" />
        </clipPath>
        <mask id={`la-lock-keyhole-open-hole-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-lock-keyhole-open__key">
            <path className="la-lock-keyhole-open__fx-key" stroke="#000" d="M12 13.9v4.2" />
          </g>
        </mask>
      </defs>
      <g className="la-lock-keyhole-open__lock">
        <circle className="la-lock-keyhole-open__dot" cx="12" cy="16" r="1" />
        <g clipPath={`url(#la-lock-keyhole-open-above-${uid})`}>
          <path className="la-lock-keyhole-open__shackle" d="M7 10V7a5 5 0 0 1 9.33-2.5" />
        </g>
        <rect width="18" height="12" x="3" y="10" rx="2" />
        <g mask={`url(#la-lock-keyhole-open-hole-${uid})`}>
          <g clipPath={`url(#la-lock-keyhole-open-body-${uid})`}>
            <circle className="la-lock-keyhole-open__fx-ink" cx="12" cy="16" r="11" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LockKeyholeOpenIcon
