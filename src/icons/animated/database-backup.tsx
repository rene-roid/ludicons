import { type SVGProps, useId } from 'react'

export interface DatabaseBackupIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Undo: the upper disk is knocked loose, tips over the side and is lost; the arrow winds time back a full turn and
// the disk flies back the way it fell and sits down on the stack.
const css = `
.la-database-backup { overflow: visible; }
.la-database-backup__clock { transform-box: view-box; transform-origin: 17.3px 17px; }
.la-database-backup__fx-disk { opacity: 0; transform-box: view-box; transform-origin: 12px 9px; }
.la-database-backup:hover .la-database-backup__level, .la-database-backup.la-on .la-database-backup__level { animation: la-database-backup-level 1.2s both; }
.la-database-backup:hover .la-database-backup__lid, .la-database-backup.la-on .la-database-backup__lid { animation: la-database-backup-lid 1.2s both; }
.la-database-backup:hover .la-database-backup__fx-disk, .la-database-backup.la-on .la-database-backup__fx-disk { animation: la-database-backup-disk 1.2s both; }
.la-database-backup:hover .la-database-backup__clock, .la-database-backup.la-on .la-database-backup__clock { animation: la-database-backup-clock 1.2s both; }
@keyframes la-database-backup-level {
  0% { transform: none; animation-timing-function: steps(1, end); }
  7% { transform: translateY(7px); animation-timing-function: steps(1, end); }
  82% { transform: none; }
  100% { transform: none; }
}
@keyframes la-database-backup-lid {
  0% { transform: none; animation-timing-function: steps(1, end); }
  7% { transform: translateY(7px); animation-timing-function: steps(1, end); }
  82% { transform: none; }
  100% { transform: none; }
}
@keyframes la-database-backup-disk {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16% { opacity: 1; transform: translate(-2px, -4px) rotate(-14deg); }
  24% { opacity: 1; transform: translate(-8px, -1px) rotate(-42deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34% { opacity: 0; transform: translate(-13px, 11px) rotate(-85deg); animation-timing-function: steps(1, end); }
  44% { opacity: 0; transform: translate(-13px, 11px) rotate(-85deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { opacity: 1; transform: translate(-8px, -1px) rotate(-42deg); }
  69% { opacity: 1; transform: translate(-2px, -4px) rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  82.1% { opacity: 1; transform: none; }
  94% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-database-backup-clock {
  0% { transform: none; }
  30% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { transform: rotate(22deg) scale(0.92); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  84% { transform: rotate(-360deg) scale(1); animation-timing-function: steps(1, end); }
  84.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-database-backup .la-database-backup__level, .la-database-backup .la-database-backup__lid, .la-database-backup .la-database-backup__fx-disk, .la-database-backup .la-database-backup__clock { animation: none !important; } }
`

export function DatabaseBackupIcon({ size = 24, animate, className, ...props }: DatabaseBackupIconProps) {
  const id = `la-database-backup-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
        <mask id={`${id}-away`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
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
        <ellipse cx="12" cy="5" rx="9" ry="3" className="la-database-backup__lid" />
        <path className="la-database-backup__fx-disk" d="M3 5a9 3 0 0 1 18 0" />
        <path className="la-database-backup__fx-disk" fill="currentColor" d="M3 5a9 3 0 0 0 18 0V12a9 3 0 0 1-18 0z" />
      </g>
      <g className="la-database-backup__clock">
        <path d="M12 12v4h4" />
        <path d="M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16" />
      </g>
    </svg>
  )
}

export default DatabaseBackupIcon
