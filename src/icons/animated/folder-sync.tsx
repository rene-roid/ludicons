import { type SVGProps, useId } from 'react'

export interface FolderSyncIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// In sync: the arrows wind back a little and chase round one full turn, and as they go a page comes up out of the
// folder and goes back in.
const css = `
.la-folder-sync { overflow: visible; }
.la-folder-sync .la-folder-sync__arrows { transform-box: view-box; transform-origin: 17px 16px; }
.la-folder-sync .la-folder-sync__fx-page { opacity: 0; }
.la-folder-sync:hover .la-folder-sync__arrows, .la-folder-sync.la-on .la-folder-sync__arrows { animation: la-folder-sync-arrows 1s both; }
.la-folder-sync:hover .la-folder-sync__fx-page, .la-folder-sync.la-on .la-folder-sync__fx-page { animation: la-folder-sync-page 1s both; }
@keyframes la-folder-sync-arrows {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  93% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  93.2%, 100% { transform: none; }
}
@keyframes la-folder-sync-page {
  0%, 17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42%, 48% { opacity: 1; transform: translateY(-9px); animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  76% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  76.2%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-sync .la-folder-sync__arrows, .la-folder-sync .la-folder-sync__fx-page { animation: none !important; } }
`

export function FolderSyncIcon({ size = 24, animate, className, ...props }: FolderSyncIconProps) {
  const id = `la-folder-sync-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-folder-sync${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-slot`} maskUnits="userSpaceOnUse" x="-14" y="-14" width="52" height="52">
          <rect x="-14" y="-14" width="52" height="19.7" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-slot)`}>
        <path className="la-folder-sync__fx-page" d="M12.8 24V9a1 1 0 0 1 1-1h3.4l2.8 2.8V24" />
      </g>
      <path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5" />
      <g className="la-folder-sync__arrows">
        <path d="M12 10v4h4" />
        <path d="m12 14 1.535-1.605a5 5 0 0 1 8 1.5" />
        <path d="M22 22v-4h-4" />
        <path d="m22 18-1.535 1.605a5 5 0 0 1-8-1.5" />
      </g>
    </svg>
  )
}

export default FolderSyncIcon
