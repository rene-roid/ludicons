import { useId, type SVGProps } from 'react'

export interface RollerCoasterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The ride: a two-car train is hauled slowly up the lift hill, tips over the crest, plunges down the drop, whips
// round the loop and shoots down out of the far side.
const css = `
.la-roller-coaster { overflow: visible; }
.la-roller-coaster__fx-lead, .la-roller-coaster__fx-tail { offset-path: path("M2 28V9a4 4 0 0 1 4-4c2 0 4 1.33 6 4s4 4 6 4a4 4 0 1 0-4-4c0 2.2 1.8 4 4 4a4 4 0 0 0 4-4v19"); offset-anchor: 0 0; offset-rotate: auto; transform-box: view-box; transform-origin: 0 0; offset-distance: 0px; opacity: 0; }
.la-roller-coaster:hover .la-roller-coaster__fx-lead, .la-roller-coaster.la-on .la-roller-coaster__fx-lead { animation: la-roller-coaster-lead 1.35s both; }
.la-roller-coaster:hover .la-roller-coaster__fx-tail, .la-roller-coaster.la-on .la-roller-coaster__fx-tail { animation: la-roller-coaster-tail 1.35s both; }
@keyframes la-roller-coaster-lead {
  0% { opacity: 1; offset-distance: 4px; animation-timing-function: cubic-bezier(.3, .3, .6, 1); }
  36% { opacity: 1; offset-distance: 27.6px; animation-timing-function: cubic-bezier(.6, 0, .9, .7); }
  52% { opacity: 1; offset-distance: 41px; animation-timing-function: linear; }
  95% { opacity: 1; offset-distance: 90px; animation-timing-function: steps(1, end); }
  95.1%, 100% { opacity: 0; offset-distance: 90px; }
}
@keyframes la-roller-coaster-tail {
  0% { opacity: 1; offset-distance: -0.20000000000000018px; animation-timing-function: cubic-bezier(.3, .3, .6, 1); }
  36% { opacity: 1; offset-distance: 23.400000000000002px; animation-timing-function: cubic-bezier(.6, 0, .9, .7); }
  52% { opacity: 1; offset-distance: 36.8px; animation-timing-function: linear; }
  95% { opacity: 1; offset-distance: 85.8px; animation-timing-function: steps(1, end); }
  95.1%, 100% { opacity: 0; offset-distance: 85.8px; }
}
@media (prefers-reduced-motion: reduce) { .la-roller-coaster .la-roller-coaster__fx-lead, .la-roller-coaster .la-roller-coaster__fx-tail { animation: none !important; } }
`

export function RollerCoasterIcon({ size = 24, animate, className, ...props }: RollerCoasterIconProps) {
  const trackId = `la-roller-coaster-track-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-roller-coaster${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* clears a thin gap round the cars so they stand out from the track and the posts */}
        <mask id={trackId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <rect className="la-roller-coaster__fx-lead" fill="#000" stroke="none" x="-2.9" y="-3.3" width="5.8" height="6.6" rx="1.8" />
          <rect className="la-roller-coaster__fx-tail" fill="#000" stroke="none" x="-2.9" y="-3.3" width="5.8" height="6.6" rx="1.8" />
        </mask>
        <clipPath id={`${trackId}-ground`}>
          <rect x="-6" y="-6" width="36" height="26" />
        </clipPath>
      </defs>
      <g mask={`url(#${trackId})`}>
        <path d="M6 19V5" />
        <path d="M10 19V6.8" />
        <path d="M14 19v-7.8" />
        <path d="M18 5v4" />
        <path d="M18 19v-6" />
        <path d="M22 19V9" />
        <path d="M2 19V9a4 4 0 0 1 4-4c2 0 4 1.33 6 4s4 4 6 4a4 4 0 1 0-3-6.65" />
      </g>
      {/* the train: two cars that ride the track; the clip hides them while they are below ground level */}
      <g clipPath={`url(#${trackId}-ground)`}>
        <rect className="la-roller-coaster__fx-lead" fill="currentColor" stroke="none" x="-1.8" y="-2.3" width="3.6" height="4.6" rx="1" />
        <rect className="la-roller-coaster__fx-tail" fill="currentColor" stroke="none" x="-1.8" y="-2.3" width="3.6" height="4.6" rx="1" />
      </g>
    </svg>
  )
}

export default RollerCoasterIcon
