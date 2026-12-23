import { useId, type SVGProps } from 'react'

export interface FolderArchiveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unzipped: the pull runs up the teeth, the folder swings open along the zip like a jacket, hangs open a beat, falls shut, and is zipped back down with a thud.
const css = `
.la-folder-archive { overflow: visible; }
.la-folder-archive__gap { transform-box: view-box; transform-origin: 15px 19px; }
.la-folder-archive__fx-flap { transform-box: view-box; transform-origin: 15px 6px; }
.la-folder-archive__fx-half, .la-folder-archive__fx-flap { opacity: 0; }
.la-folder-archive:hover .la-folder-archive__closed, .la-folder-archive.la-on .la-folder-archive__closed { animation: la-folder-archive-swap 1.2s steps(1, end) both; }
.la-folder-archive:hover .la-folder-archive__fx-half, .la-folder-archive.la-on .la-folder-archive__fx-half { animation: la-folder-archive-show 1.2s steps(1, end) both; }
.la-folder-archive:hover .la-folder-archive__fx-flap, .la-folder-archive.la-on .la-folder-archive__fx-flap { animation: la-folder-archive-show 1.2s steps(1, end) both, la-folder-archive-open 1.2s both; }
.la-folder-archive:hover .la-folder-archive__pull, .la-folder-archive.la-on .la-folder-archive__pull { animation: la-folder-archive-zip 1.2s both; }
.la-folder-archive:hover .la-folder-archive__hole, .la-folder-archive.la-on .la-folder-archive__hole { animation: la-folder-archive-zip 1.2s both; }
.la-folder-archive:hover .la-folder-archive__above, .la-folder-archive.la-on .la-folder-archive__above { animation: la-folder-archive-zip 1.2s both; }
.la-folder-archive:hover .la-folder-archive__below, .la-folder-archive.la-on .la-folder-archive__below { animation: la-folder-archive-zip 1.2s both; }
.la-folder-archive:hover .la-folder-archive__gap, .la-folder-archive.la-on .la-folder-archive__gap { animation: la-folder-archive-gap 1.2s both; }
.la-folder-archive:hover .la-folder-archive__folder, .la-folder-archive.la-on .la-folder-archive__folder { animation: la-folder-archive-thud 1.2s both; }
@keyframes la-folder-archive-swap {
  0% { opacity: 1; }
  3% { opacity: 0; }
  82%, 100% { opacity: 1; }
}
@keyframes la-folder-archive-show {
  0% { opacity: 0; }
  3% { opacity: 1; }
  82%, 100% { opacity: 0; }
}
@keyframes la-folder-archive-open {
  0%, 21% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 50% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { transform: none; }
}
@keyframes la-folder-archive-zip {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  24%, 61% { transform: translateY(-8.5px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  82%, 100% { transform: none; }
}
@keyframes la-folder-archive-gap {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  20%, 66% { transform: scale(0); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  82%, 100% { transform: none; }
}
@keyframes la-folder-archive-thud {
  0%, 81% { transform: none; animation-timing-function: steps(1, end); }
  82% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-archive .la-folder-archive__closed, .la-folder-archive .la-folder-archive__fx-half, .la-folder-archive .la-folder-archive__fx-flap, .la-folder-archive .la-folder-archive__pull, .la-folder-archive .la-folder-archive__hole, .la-folder-archive .la-folder-archive__above, .la-folder-archive .la-folder-archive__below, .la-folder-archive .la-folder-archive__gap, .la-folder-archive .la-folder-archive__folder { animation: none !important; } }
`

export function FolderArchiveIcon({ size = 24, animate, className, ...props }: FolderArchiveIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const teethId = `la-folder-archive-teeth-${uid}`
  const gapId = `la-folder-archive-gap-${uid}`
  const edgeId = `la-folder-archive-edge-${uid}`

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
      className={`la-folder-archive${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={teethId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect className="la-folder-archive__above" x="0" y="-5" width="24" height="24" fill="white" />
          <circle className="la-folder-archive__hole" cx="15" cy="19" r="1.1" fill="black" />
        </mask>
        <mask id={gapId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect className="la-folder-archive__below" x="0" y="19" width="38" height="24" fill="white" />
          <circle className="la-folder-archive__hole" cx="15" cy="19" r="1.1" fill="black" />
        </mask>
        <mask id={edgeId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <circle className="la-folder-archive__gap" cx="15" cy="19" r="4.9" fill="black" />
        </mask>
      </defs>
      <g className="la-folder-archive__folder">
        <g className="la-folder-archive__closed">
          <path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1" />
        </g>
        <g mask={`url(#${edgeId})`}>
          <path className="la-folder-archive__fx-half" d="M15 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.93a2 2 0 0 1 1.67.9l.81 1.2a2 2 0 0 0 1.69.9H15" />
          <path className="la-folder-archive__fx-flap" d="M15 6h5a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5" />
        </g>
        <g mask={`url(#${teethId})`}>
          <path d="M15 11v-1" />
          <path d="M15 17v-2" />
        </g>
        <g mask={`url(#${gapId})`}>
          <path className="la-folder-archive__fx-half" d="M15 6v14" />
          <path className="la-folder-archive__fx-flap" d="M15 6v14" />
        </g>
        <circle className="la-folder-archive__pull" cx="15" cy="19" r="2" />
      </g>
    </svg>
  )
}

export default FolderArchiveIcon
