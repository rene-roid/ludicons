import { useId, type SVGProps } from 'react'

export interface FileLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Closed for business: the shackle springs open, a slatted steel shutter rattles down over the page in three pulls, and the
// padlock snaps shut on it, solid; then it is unlocked and the shutter flies up again.
// The fold shows white where the shutter is down, and the lock keeps a clear edge round it.
const css = `
.la-file-lock__fx-leg, .la-file-lock__fx-blind { opacity: 0; }
.la-file-lock:hover .la-file-lock__shackle, .la-file-lock.la-on .la-file-lock__shackle { animation: la-file-lock-snap 1.2s both; }
.la-file-lock:hover .la-file-lock__body, .la-file-lock.la-on .la-file-lock__body { animation: la-file-lock-ink 1.2s both; }
.la-file-lock:hover .la-file-lock__fx-leg, .la-file-lock.la-on .la-file-lock__fx-leg { animation: la-file-lock-leg 1.2s both; }
.la-file-lock:hover .la-file-lock__fx-blind, .la-file-lock.la-on .la-file-lock__fx-blind { animation: la-file-lock-blind 1.2s both, la-file-lock-show 1.2s both; }
@keyframes la-file-lock-snap {
  0% { transform: none; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 46% { transform: translateY(-2.5px); stroke-dasharray: .84 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52%, 70% { transform: none; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77%, 91% { transform: translateY(-2.5px); stroke-dasharray: .84 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  98%, 100% { transform: none; stroke-dasharray: 1.05 2; }
}
@keyframes la-file-lock-ink {
  0%, 52% { fill: transparent; animation-timing-function: steps(1, end); }
  52.1%, 69.9% { fill: currentColor; animation-timing-function: steps(1, end); }
  70%, 100% { fill: transparent; }
}
@keyframes la-file-lock-show {
  0%, 8% { opacity: 0; }
  8.1%, 91% { opacity: 1; }
  91.1%, 100% { opacity: 0; }
}
@keyframes la-file-lock-leg {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  52% { opacity: 0; animation-timing-function: steps(1, end); }
  70% { opacity: 1; animation-timing-function: steps(1, end); }
  98% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-lock-blind {
  0%, 8% { transform: translateY(-22px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  19%, 21% { transform: translateY(-14px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  30%, 32% { transform: translateY(-7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41%, 76% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  91%, 100% { transform: translateY(-22px); }
}
@media (prefers-reduced-motion: reduce) { .la-file-lock .la-file-lock__shackle, .la-file-lock .la-file-lock__body, .la-file-lock .la-file-lock__fx-leg, .la-file-lock .la-file-lock__fx-blind { animation: none !important; } }
`

export function FileLockIcon({ size = 24, animate, className, ...props }: FileLockIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-file-lock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-file-lock-page-${id}`}><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /></clipPath>
        <mask id={`la-file-lock-slats-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M0 6h24M0 10h24M0 14h24M0 18h24" stroke="#000" strokeWidth={1.2} />
        </mask>
        <mask id={`la-file-lock-over-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path d="M14 2v5a1 1 0 0 0 1 1h5" />
            <path className="la-file-lock__shackle" pathLength={1} d="M9 17v-2a2 2 0 0 0-4 0v2" fill="#000" strokeWidth={5} />
            <rect width="8" height="5" x="3" y="17" rx="1" fill="#000" strokeWidth={5} />
          </g>
        </mask>
        <mask id={`la-file-lock-line-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-file-lock__fx-blind" x="0" y="0" width="24" height="24" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-file-lock-over-${id})`}>
        <g clipPath={`url(#la-file-lock-page-${id})`}>
          <rect className="la-file-lock__fx-blind" mask={`url(#la-file-lock-slats-${id})`} width="24" height="24" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M4 9.8V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3" />
      <g mask={`url(#la-file-lock-line-${id})`}>
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      </g>
      <path className="la-file-lock__fx-leg" d="M9 17v-2.5" />
      <path className="la-file-lock__shackle" pathLength={1} d="M9 17v-2a2 2 0 0 0-4 0v2" />
      <rect className="la-file-lock__body" width="8" height="5" x="3" y="17" rx="1" />
    </svg>
  )
}

export default FileLockIcon
