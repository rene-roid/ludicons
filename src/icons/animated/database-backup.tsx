import { type SVGProps, useId } from 'react'

export interface DatabaseBackupIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Restored: the stack has sunk down to a single disk, and as the arrow winds back a full turn the lost disk comes up
// again, solid; then its ink runs out and it is as it was.
const css = `
.la-database-backup { overflow: visible; }
.la-database-backup .la-database-backup__clock { transform-box: view-box; transform-origin: 17.3px 17px; }
.la-database-backup .la-database-backup__fx-disk { opacity: 0; }
.la-database-backup:hover .la-database-backup__level, .la-database-backup.la-on .la-database-backup__level { animation: la-database-backup-level 1.15s both; }
.la-database-backup:hover .la-database-backup__lid, .la-database-backup.la-on .la-database-backup__lid { animation: la-database-backup-level 1.15s both; }
.la-database-backup:hover .la-database-backup__fx-disk, .la-database-backup.la-on .la-database-backup__fx-disk { animation: la-database-backup-fx-disk 1.15s both; }
.la-database-backup:hover .la-database-backup__clock, .la-database-backup.la-on .la-database-backup__clock { animation: la-database-backup-clock 1.15s both; }
@keyframes la-database-backup-level {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.87%, 28.7% { transform: translateY(7px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66.09%, 100% { transform: none; }
}
@keyframes la-database-backup-fx-disk {
  0% { opacity: 0; transform: translateY(7px); animation-timing-function: steps(1, end); }
  26.09% { opacity: 1; transform: translateY(7px); animation-timing-function: steps(1, end); }
  28.7% { opacity: 1; transform: translateY(7px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66.09%, 74.78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.52% { opacity: 1; transform: translateY(7.6px); animation-timing-function: steps(1, end); }
  96.61%, 100% { opacity: 0; transform: translateY(7.6px); }
}
@keyframes la-database-backup-clock {
  0%, 5.22% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.87% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  71.3%, 99.91% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-database-backup .la-database-backup__level, .la-database-backup .la-database-backup__lid, .la-database-backup .la-database-backup__fx-disk, .la-database-backup .la-database-backup__clock { animation: none !important; } }
`

export function DatabaseBackupIcon({ size = 24, animate, className, ...props }: DatabaseBackupIconProps) {
  const id = `la-database-backup-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-database-backup${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-walls`}><rect className="la-database-backup__level" x="0" y="4" width="24" height="30" /></clipPath>
        <clipPath id={`${id}-top`}><path d="M0 0h24v12h-3a9 3 0 0 1-18 0H0z" /></clipPath>
        <mask id={`${id}-away`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-database-backup__clock" stroke="#000" strokeWidth={5.4}>
            <path d="M12 12v4h4M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16" fill="#000" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-away)`}>
        <g clipPath={`url(#${id}-walls)`}>
          <path d="M3 12a9 3 0 0 0 5 2.69" />
          <path d="M21 9.3V5" />
          <path d="M3 5v14a9 3 0 0 0 6.47 2.88" />
        </g>
        <ellipse className="la-database-backup__lid" cx="12" cy="5" rx="9" ry="3" />
        <g clipPath={`url(#${id}-top)`}>
          <path className="la-database-backup__fx-disk" fill="currentColor" stroke="none" d="M3 5a9 3 0 0 0 18 0V20H3z" />
        </g>
      </g>
      <g className="la-database-backup__clock">
        <path d="M12 12v4h4" />
        <path d="M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16" />
      </g>
    </svg>
  )
}

export default DatabaseBackupIcon
