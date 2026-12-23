import type { SVGProps } from 'react'

export interface CloudBackupIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Restoring from the cloud: the history arrow winds up clockwise, then spins one smooth turn back in time, the way it points, drawn
// in while it whirls so its head clears the cloud, and brakes into place (cloud-sync's turn).
const css = `
.la-cloud-backup .la-cloud-backup__arrow { transform-box: view-box; transform-origin: 12.3px 16px; }
.la-cloud-backup:hover .la-cloud-backup__arrow, .la-cloud-backup.la-on .la-cloud-backup__arrow { animation: la-cloud-backup-rewind 1.2s both; }
@keyframes la-cloud-backup-rewind {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17% { transform: rotate(35deg) scale(.88); animation-timing-function: cubic-bezier(.5, 0, .85, .85); }
  32% { transform: rotate(-80deg) scale(.84); animation-timing-function: linear; }
  58% { transform: rotate(-285deg) scale(.84); animation-timing-function: cubic-bezier(.25, .5, .6, .9); }
  72% { transform: rotate(-342deg) scale(.93); animation-timing-function: cubic-bezier(.3, .2, .4, 1); }
  84% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  85%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-backup .la-cloud-backup__arrow { animation: none !important; } }
`

export function CloudBackupIcon({ size = 24, animate, className, ...props }: CloudBackupIconProps) {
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
      className={`la-cloud-backup${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M21 15.251A4.5 4.5 0 0 0 17.5 8h-1.79A7 7 0 1 0 3 13.607" />
      <g className="la-cloud-backup__arrow">
        <path d="M7 11v4h4" />
        <path d="M8 19a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5 4.82 4.82 0 0 0-3.41 1.41L7 15" />
      </g>
    </svg>
  )
}

export default CloudBackupIcon
