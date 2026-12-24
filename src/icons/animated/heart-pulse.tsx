import { type SVGProps, useId } from 'react'

export interface HeartPulseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Alive: the trace runs across the monitor from left to right and the heart comes to life behind it, solid, with the
// beat shining white across it; it beats, lub-dub, and the next sweep clears the screen.
const css = `
.la-heart-pulse .la-heart-pulse__fx-sweep { transform: translate(-23px, 0px); opacity: 0; }
.la-heart-pulse .la-heart-pulse__heart { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-heart-pulse:hover .la-heart-pulse__fx-sweep, .la-heart-pulse.la-on .la-heart-pulse__fx-sweep { animation: la-heart-pulse-sweep 1.2s both; }
.la-heart-pulse:hover .la-heart-pulse__heart, .la-heart-pulse.la-on .la-heart-pulse__heart { animation: la-heart-pulse-beat 1.2s both; }
@keyframes la-heart-pulse-sweep {
  0% { transform: translate(-23px, 0px); opacity: 1; animation-timing-function: linear; }
  1.67% { transform: translate(-23px, 0px); opacity: 1; animation-timing-function: cubic-bezier(.3, .1, .5, 1); }
  33.33% { transform: none; opacity: 1; animation-timing-function: linear; }
  69.17% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  95.83% { transform: translate(23px, 0px); opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { transform: translate(-23px, 0px); opacity: 1; }
}
@keyframes la-heart-pulse-beat {
  0% { transform: none; animation-timing-function: linear; }
  25% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.83% { transform: scale(0.88); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.33% { transform: scale(1.07); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.83% { transform: scale(0.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33% { transform: scale(1.07); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-heart-pulse .la-heart-pulse__fx-sweep, .la-heart-pulse .la-heart-pulse__heart { animation: none !important; } }
`

export function HeartPulseIcon({ size = 24, animate, className, ...props }: HeartPulseIconProps) {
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
      className={`la-heart-pulse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-heart-pulse-inside-${uid}`}>
          <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
        </clipPath>
        <mask id={`la-heart-pulse-dry-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path className="la-heart-pulse__fx-sweep" fill="#000" stroke="none" d="M1 2h22v20H1z" />
        </mask>
        <mask id={`la-heart-pulse-wet-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path stroke="#000" d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
        </mask>
      </defs>
      <g className="la-heart-pulse__heart">
        <g mask={`url(#la-heart-pulse-wet-${uid})`}>
          <g clipPath={`url(#la-heart-pulse-inside-${uid})`}>
            <path className="la-heart-pulse__fx-sweep" fill="currentColor" stroke="none" d="M1 2h22v20H1z" />
          </g>
        </g>
        <g mask={`url(#la-heart-pulse-dry-${uid})`}>
          <path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
        </g>
        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
      </g>
    </svg>
  )
}

export default HeartPulseIcon
