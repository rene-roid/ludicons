import { useId, type SVGProps } from 'react'

export interface FolderSyncIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Old for new: the arrows wind back and whirl round, and with the turn the old page is lifted out of the folder and away and the new one, solid with fresh ink, drops in with a thud.
const css = `
.la-folder-sync { overflow: visible; }
.la-folder-sync__arrows { transform-box: view-box; transform-origin: 17px 16px; }
.la-folder-sync__fx-old, .la-folder-sync__fx-new { transform-box: view-box; transform-origin: 16.2px 11px; opacity: 0; }
.la-folder-sync:hover .la-folder-sync__arrows, .la-folder-sync.la-on .la-folder-sync__arrows { animation: la-folder-sync-whirl 1.2s both; }
.la-folder-sync:hover .la-folder-sync__fx-old, .la-folder-sync.la-on .la-folder-sync__fx-old { animation: la-folder-sync-old 1.2s both; }
.la-folder-sync:hover .la-folder-sync__fx-new, .la-folder-sync.la-on .la-folder-sync__fx-new { animation: la-folder-sync-fresh 1.2s both; }
.la-folder-sync:hover .la-folder-sync__folder, .la-folder-sync.la-on .la-folder-sync__folder { animation: la-folder-sync-thud 1.2s both; }
@keyframes la-folder-sync-whirl {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  12% { transform: rotate(24deg) scale(.92); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  44% { transform: rotate(-180deg) scale(.78); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  85%, 100% { transform: none; }
}
@keyframes la-folder-sync-old {
  0%, 12% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  36% { transform: translateY(-14px); opacity: 1; animation-timing-function: ease-in; }
  44% { transform: translateY(-19px) scale(.2); opacity: 1; animation-timing-function: steps(1, end); }
  44.1%, 100% { transform: translateY(-19px) scale(.2); opacity: 0; }
}
@keyframes la-folder-sync-fresh {
  0% { transform: translateY(-17px) scale(.2); opacity: 0; animation-timing-function: steps(1, end); }
  42% { transform: translateY(-17px) scale(.2); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: translateY(-14px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  70% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  70.1%, 100% { transform: none; opacity: 0; }
}
@keyframes la-folder-sync-thud {
  0%, 69% { transform: none; animation-timing-function: steps(1, end); }
  70% { transform: translateY(1.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-sync .la-folder-sync__arrows, .la-folder-sync .la-folder-sync__fx-old, .la-folder-sync .la-folder-sync__fx-new, .la-folder-sync .la-folder-sync__folder { animation: none !important; } }
`

export function FolderSyncIcon({ size = 24, animate, className, ...props }: FolderSyncIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slotId = `la-folder-sync-slot-${uid}`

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
        <mask id={slotId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="19.7" fill="white" />
        </mask>
      </defs>
      <g className="la-folder-sync__folder">
        <g mask={`url(#${slotId})`}>
          <path className="la-folder-sync__fx-old" d="M13 7h4.4l2 2v6h-6.4z" />
          <path className="la-folder-sync__fx-new" d="M13 7h4.4l2 2v6h-6.4z" fill="currentColor" />
        </g>
        <path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5" />
      </g>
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
