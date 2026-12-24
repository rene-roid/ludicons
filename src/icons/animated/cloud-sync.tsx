import { type SVGProps, useId } from 'react'

export interface CloudSyncIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Syncing: the two arrows chase each other round, and as they turn the cloud fills up solid, the arrows running
// white through the ink; everything is in step, the ink runs off over the top and they brake into place.
const css = `
.la-cloud-sync .la-cloud-sync__arrows { transform-box: view-box; transform-origin: 12px 16px; }
.la-cloud-sync .la-cloud-sync__fx-ink { opacity: 0; }
.la-cloud-sync:hover .la-cloud-sync__arrows, .la-cloud-sync.la-on .la-cloud-sync__arrows { animation: la-cloud-sync-whirl 1.3s both; }
.la-cloud-sync:hover .la-cloud-sync__fx-ink, .la-cloud-sync.la-on .la-cloud-sync__fx-ink { animation: la-cloud-sync-fill 1.3s both, la-cloud-sync-ink-show 1.3s both; }
@keyframes la-cloud-sync-whirl {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.77% { transform: rotate(24deg) scale(0.84); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  81.54% { transform: rotate(-540deg) scale(0.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92.31% { transform: rotate(-540deg); animation-timing-function: steps(1, end); }
  92.38%, 100% { transform: none; }
}
@keyframes la-cloud-sync-fill {
  0% { transform: translate(0px, 16px); animation-timing-function: linear; }
  15.38% { transform: translate(0px, 16px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.92% { transform: none; animation-timing-function: linear; }
  63.08% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.08%, 100% { transform: translate(0px, -16px); }
}
@keyframes la-cloud-sync-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15% { opacity: 1; animation-timing-function: steps(1, end); }
  83.46%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-sync .la-cloud-sync__arrows, .la-cloud-sync .la-cloud-sync__fx-ink { animation: none !important; } }
`

export function CloudSyncIcon({ size = 24, animate, className, ...props }: CloudSyncIconProps) {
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
      className={`la-cloud-sync${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-cloud-sync-cloud-${uid}`}>
          <path d="M9 17a7 7 0 1 1 6.705-9h1.79a4.5 4.5 0 1 1 0 9z" />
        </clipPath>
        <mask id={`la-cloud-sync-wet-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g className="la-cloud-sync__arrows" stroke="#000">
            <path d="m17 18-1.535 1.605a5 5 0 0 1-8-1.5" />
            <path d="M17 22v-4h-4" />
            <path d="M7 10v4h4" />
            <path d="m7 14 1.535-1.605a5 5 0 0 1 8 1.5" />
          </g>
        </mask>
        <mask id={`la-cloud-sync-dry-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g clipPath={`url(#la-cloud-sync-cloud-${uid})`}>
            <path className="la-cloud-sync__fx-ink" fill="#000" stroke="none" d="M0 1h24v17H0z" />
          </g>
        </mask>
      </defs>
      <path d="M20.996 15.251A4.5 4.5 0 0 0 17.495 8h-1.79a7 7 0 1 0-12.709 5.607" />
      <g mask={`url(#la-cloud-sync-wet-${uid})`}>
        <g clipPath={`url(#la-cloud-sync-cloud-${uid})`}>
          <path className="la-cloud-sync__fx-ink" fill="currentColor" stroke="none" d="M0 1h24v17H0z" />
        </g>
      </g>
      <g mask={`url(#la-cloud-sync-dry-${uid})`}>
        <g className="la-cloud-sync__arrows">
          <path d="m17 18-1.535 1.605a5 5 0 0 1-8-1.5" />
          <path d="M17 22v-4h-4" />
          <path d="M7 10v4h4" />
          <path d="m7 14 1.535-1.605a5 5 0 0 1 8 1.5" />
        </g>
      </g>
    </svg>
  )
}

export default CloudSyncIcon
