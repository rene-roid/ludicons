import { useId, type SVGProps } from 'react'

export interface EarthLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Locked in place: the shackle swings open and the Earth, let go, leans over and turns freely; the shackle snaps shut and
// the Earth is stopped dead, back upright, with a clunk (shared with globe-lock).
const css = `
.la-earth-lock .la-earth-lock__fx-globe, .la-earth-lock .la-earth-lock__fx-line, .la-earth-lock .la-earth-lock__fx-map { opacity: 0; }
.la-earth-lock .la-earth-lock__axis { transform-box: view-box; transform-origin: 12px 12px; }
.la-earth-lock:hover .la-earth-lock__art, .la-earth-lock.la-on .la-earth-lock__art { animation: la-earth-lock-art 1.15s steps(1, end) both; }
.la-earth-lock:hover .la-earth-lock__fx-globe, .la-earth-lock.la-on .la-earth-lock__fx-globe { animation: la-earth-lock-fx-globe 1.15s steps(1, end) both; }
.la-earth-lock:hover .la-earth-lock__fx-line, .la-earth-lock.la-on .la-earth-lock__fx-line { animation: la-earth-lock-fx-globe 1.15s steps(1, end) both; }
.la-earth-lock:hover .la-earth-lock__axis, .la-earth-lock.la-on .la-earth-lock__axis { animation: la-earth-lock-tilt 1.15s both; }
.la-earth-lock:hover .la-earth-lock__fx-map, .la-earth-lock.la-on .la-earth-lock__fx-map { animation: la-earth-lock-turn 1.15s both; }
.la-earth-lock:hover .la-earth-lock__body, .la-earth-lock.la-on .la-earth-lock__body { animation: la-earth-lock-jolt 1.15s both; }
.la-earth-lock:hover .la-earth-lock__lock, .la-earth-lock.la-on .la-earth-lock__lock { animation: la-earth-lock-lock 1.15s both; }
.la-earth-lock .la-earth-lock__shackle { transform-box: view-box; transform-origin: 20px 6px; }
.la-earth-lock:hover .la-earth-lock__shackle, .la-earth-lock.la-on .la-earth-lock__shackle { animation: la-earth-lock-shackle 1.15s both; }
@keyframes la-earth-lock-art {
  0% { opacity: 1; }
  6% { opacity: 0; }
  73%, 100% { opacity: 1; }
}
@keyframes la-earth-lock-fx-globe {
  0% { opacity: 0; }
  6% { opacity: 1; }
  73%, 100% { opacity: 0; }
}
@keyframes la-earth-lock-tilt {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42%, 70% { transform: rotate(13deg); animation-timing-function: linear; }
  73%, 100% { transform: none; }
}
@keyframes la-earth-lock-turn {
  0%, 5% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  18% { opacity: 1; transform: translateX(-2px); animation-timing-function: cubic-bezier(.45, 0, .75, .75); }
  72%, 100% { opacity: 1; transform: translateX(30px); }
}
@keyframes la-earth-lock-jolt {
  0%, 71% { transform: none; animation-timing-function: steps(1, end); }
  72% { transform: translate(-1px, 1px); animation-timing-function: steps(1, end); }
  80%, 100% { transform: none; }
}
@keyframes la-earth-lock-lock {
  0%, 71% { transform: none; animation-timing-function: steps(1, end); }
  72% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-earth-lock-shackle {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16%, 63% { transform: rotate(36deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-earth-lock .la-earth-lock__art, .la-earth-lock .la-earth-lock__fx-globe, .la-earth-lock .la-earth-lock__fx-line, .la-earth-lock .la-earth-lock__axis, .la-earth-lock .la-earth-lock__fx-map, .la-earth-lock .la-earth-lock__body, .la-earth-lock .la-earth-lock__lock, .la-earth-lock .la-earth-lock__shackle { animation: none !important; } }
`

export function EarthLockIcon({ size = 24, animate, className, ...props }: EarthLockIconProps) {
  const id = `la-earth-lock-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-earth-lock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={id}>
          <path d="M11 2.05V14H21.8A10 10 0 1 1 11 2.05" />
        </clipPath>
      </defs>
      <g className="la-earth-lock__body">
        <g className="la-earth-lock__art">
          <path d="M7 3.34V5a3 3 0 0 0 3 3" />
          <path d="M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" />
          <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" />
          <path d="M12 2a10 10 0 1 0 9.54 13" />
        </g>
        <g className="la-earth-lock__fx-globe">
          <path className="la-earth-lock__fx-line" d="M12 2a10 10 0 1 0 9.54 13" />
          <g clipPath={`url(#${id})`}>
            <g className="la-earth-lock__axis">
              <path className="la-earth-lock__fx-map" d="M7-2V5a3 3 0 0 0 3 3h12.5a2 2 0 0 0 2-2v-8M15 26V17a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v9M0 26V13a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1a2 2 0 0 0 2 2 2 2 0 0 1 2 2v8M-23-2V5a3 3 0 0 0 3 3h12.5a2 2 0 0 0 2-2v-8M-15 26V17a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v9M-30 26V13a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1a2 2 0 0 0 2 2 2 2 0 0 1 2 2v8" />
            </g>
          </g>
        </g>
      </g>
      <g className="la-earth-lock__lock">
        <path className="la-earth-lock__shackle" d="M20 6V4a2 2 0 1 0-4 0v2" />
        <rect width="8" height="5" x="14" y="6" rx="1" />
      </g>
    </svg>
  )
}

export default EarthLockIcon
