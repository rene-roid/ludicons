import { useId, type SVGProps } from 'react'

export interface FolderLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Nothing leaves: the shackle springs open and a page sneaks up out of the folder, but the lock snaps shut, turns solid and yanks it back in.
const css = `
.la-folder-lock { overflow: visible; }
.la-folder-lock__shackle { transform-box: view-box; transform-origin: 16px 17px; }
.la-folder-lock__fx-leg, .la-folder-lock__fx-page { opacity: 0; }
.la-folder-lock:hover .la-folder-lock__shackle, .la-folder-lock.la-on .la-folder-lock__shackle { animation: la-folder-lock-snap 1.1s both; }
.la-folder-lock:hover .la-folder-lock__fx-leg, .la-folder-lock.la-on .la-folder-lock__fx-leg { animation: la-folder-lock-leg 1.1s steps(1, end) both; }
.la-folder-lock:hover .la-folder-lock__fx-page, .la-folder-lock.la-on .la-folder-lock__fx-page { animation: la-folder-lock-sneak 1.1s both; }
.la-folder-lock:hover .la-folder-lock__body, .la-folder-lock.la-on .la-folder-lock__body { animation: la-folder-lock-solid 1.1s steps(1, end) both; }
.la-folder-lock:hover .la-folder-lock__folder, .la-folder-lock.la-on .la-folder-lock__folder { animation: la-folder-lock-thud 1.1s both; }
@keyframes la-folder-lock-snap {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%, 50% { transform: translateY(-2.4px) rotate(-24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 100% { transform: none; }
}
@keyframes la-folder-lock-leg {
  0% { opacity: 1; }
  59%, 100% { opacity: 0; }
}
@keyframes la-folder-lock-sneak {
  0%, 10% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  40%, 50% { transform: translateY(-12px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  61%, 100% { transform: none; opacity: 0; }
}
@keyframes la-folder-lock-solid {
  0% { fill: transparent; }
  58% { fill: currentColor; }
  82%, 100% { fill: transparent; }
}
@keyframes la-folder-lock-thud {
  0%, 57% { transform: none; animation-timing-function: steps(1, end); }
  58% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-lock .la-folder-lock__shackle, .la-folder-lock .la-folder-lock__fx-leg, .la-folder-lock .la-folder-lock__fx-page, .la-folder-lock .la-folder-lock__body, .la-folder-lock .la-folder-lock__folder { animation: none !important; } }
`

export function FolderLockIcon({ size = 24, animate, className, ...props }: FolderLockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slotId = `la-folder-lock-slot-${uid}`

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
        <mask id={slotId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="19.7" fill="white" />
        </mask>
      </defs>
      <g className="la-folder-lock__folder">
        <g mask={`url(#${slotId})`}>
          <path className="la-folder-lock__fx-page" d="M12.8 24V9a1 1 0 0 1 1-1h3.4l2.8 2.8V24" />
        </g>
        <path d="M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5" />
        <rect className="la-folder-lock__body" width="8" height="5" x="14" y="17" rx="1" />
        <path className="la-folder-lock__fx-leg" d="M16 17v-2" />
        <path className="la-folder-lock__shackle" d="M20 17v-2a2 2 0 1 0-4 0v2" />
      </g>
    </svg>
  )
}

export default FolderLockIcon
