import { type SVGProps, useId } from 'react'

export interface FolderLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Locked away: the shackle springs open and a page slides up out of the folder; it slides back in, the shackle comes
// down behind it, and the lock fills up solid from the shackle down and drains again.
const css = `
.la-folder-lock { overflow: visible; }
.la-folder-lock .la-folder-lock__shackle { transform-box: view-box; transform-origin: 16px 17px; }
.la-folder-lock .la-folder-lock__fx-leg, .la-folder-lock .la-folder-lock__fx-page { opacity: 0; }
.la-folder-lock .la-folder-lock__fx-ink { opacity: 0; }
.la-folder-lock:hover .la-folder-lock__shackle, .la-folder-lock.la-on .la-folder-lock__shackle { animation: la-folder-lock-shackle 1.05s both; }
.la-folder-lock:hover .la-folder-lock__fx-leg, .la-folder-lock.la-on .la-folder-lock__fx-leg { animation: la-folder-lock-leg 1.05s both; }
.la-folder-lock:hover .la-folder-lock__fx-page, .la-folder-lock.la-on .la-folder-lock__fx-page { animation: la-folder-lock-page 1.05s both; }
.la-folder-lock:hover .la-folder-lock__fx-ink, .la-folder-lock.la-on .la-folder-lock__fx-ink { animation: la-folder-lock-ink 1.05s both; }
@keyframes la-folder-lock-shackle {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  14.29%, 40.95% { transform: translateY(-2.4px) rotate(-24deg); animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  56.19%, 100% { transform: none; }
}
@keyframes la-folder-lock-leg {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  56.67%, 100% { opacity: 0; }
}
@keyframes la-folder-lock-page {
  0%, 8.57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  31.43%, 37.14% { opacity: 1; transform: translateY(-9.5px); animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  53.33% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  53.52%, 100% { opacity: 0; transform: none; }
}
@keyframes la-folder-lock-ink {
  0% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.71%, 72.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.29% { opacity: 1; transform: translateY(7px); animation-timing-function: steps(1, end); }
  94.48%, 100% { opacity: 0; transform: translateY(7px); }
}
@media (prefers-reduced-motion: reduce) { .la-folder-lock .la-folder-lock__shackle, .la-folder-lock .la-folder-lock__fx-leg, .la-folder-lock .la-folder-lock__fx-page, .la-folder-lock .la-folder-lock__fx-ink { animation: none !important; } }
`

export function FolderLockIcon({ size = 24, animate, className, ...props }: FolderLockIconProps) {
  const id = `la-folder-lock-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-folder-lock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-slot`} maskUnits="userSpaceOnUse" x="-14" y="-14" width="52" height="52">
          <rect x="-14" y="-14" width="52" height="19.7" fill="#fff" stroke="none" />
        </mask>
        <clipPath id={`${id}-body`}>
          <rect x="14" y="17" width="8" height="5" rx="1" />
        </clipPath>
      </defs>
      <g mask={`url(#${id}-slot)`}>
        <path className="la-folder-lock__fx-page" d="M12.8 24V9a1 1 0 0 1 1-1h3.4l2.8 2.8V24" />
      </g>
      <path d="M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5" />
      <rect width="8" height="5" x="14" y="17" rx="1" />
      <g clipPath={`url(#${id}-body)`}>
        <rect className="la-folder-lock__fx-ink" x="13" y="16" width="10" height="7" fill="currentColor" stroke="none" />
      </g>
      <path className="la-folder-lock__fx-leg" d="M16 17v-2" />
      <path className="la-folder-lock__shackle" d="M20 17v-2a2 2 0 1 0-4 0v2" />
    </svg>
  )
}

export default FolderLockIcon
