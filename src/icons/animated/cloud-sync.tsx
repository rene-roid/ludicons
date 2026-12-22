import type { SVGProps } from 'react'

export interface CloudSyncIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Syncing (calendar-sync's turn, inside the cloud): the two round arrows wind back against their direction, then spin
// one smooth turn the way they point, drawn in a little while they whirl so their heads keep clear of the cloud's
// ends and the frame's foot, and brake into place. The pair is 180-degree symmetric about its centre (12, 16).
const css = `
.la-cloud-sync__arrows { transform-box: view-box; transform-origin: 12px 16px; }
.la-cloud-sync:hover .la-cloud-sync__arrows, .la-cloud-sync.la-on .la-cloud-sync__arrows { animation: la-cloud-sync-spin 1.2s both; }
@keyframes la-cloud-sync-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  15% { transform: rotate(25deg) scale(.88); animation-timing-function: cubic-bezier(.5, 0, .85, .85); }
  30% { transform: rotate(-80deg) scale(.8); animation-timing-function: linear; }
  56% { transform: rotate(-290deg) scale(.8); animation-timing-function: cubic-bezier(.25, .5, .6, .9); }
  70% { transform: rotate(-345deg) scale(.92); animation-timing-function: cubic-bezier(.3, .2, .4, 1); }
  80% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  81%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-sync .la-cloud-sync__arrows { animation: none !important; } }
`

export function CloudSyncIcon({ size = 24, animate, className, ...props }: CloudSyncIconProps) {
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
      <path d="M20.996 15.251A4.5 4.5 0 0 0 17.495 8h-1.79a7 7 0 1 0-12.709 5.607" />
      <g className="la-cloud-sync__arrows">
        <path d="m17 18-1.535 1.605a5 5 0 0 1-8-1.5" />
        <path d="M17 22v-4h-4" />
        <path d="M7 10v4h4" />
        <path d="m7 14 1.535-1.605a5 5 0 0 1 8 1.5" />
      </g>
    </svg>
  )
}

export default CloudSyncIcon
