import { useId, type SVGProps } from 'react'

export interface FolderArchiveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. Zipped: the pull runs up the teeth, opening the zip, and is zipped back down into the bottom edge, which jolts the folder.
const css = `
.la-folder-archive__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-archive__fx-edge { opacity: 0; }
.la-folder-archive:hover .la-folder-archive__folder, .la-folder-archive.la-on .la-folder-archive__folder { animation: la-folder-archive-hop .42s both; }
.la-folder-archive:hover .la-folder-archive__pull, .la-folder-archive.la-on .la-folder-archive__pull { animation: la-folder-archive-zip 1.05s both; }
.la-folder-archive:hover .la-folder-archive__hole, .la-folder-archive.la-on .la-folder-archive__hole { animation: la-folder-archive-zip 1.05s both; }
.la-folder-archive:hover .la-folder-archive__fx-edge, .la-folder-archive.la-on .la-folder-archive__fx-edge { animation: la-folder-archive-edge 1.05s steps(1, end) both; }
.la-folder-archive:hover .la-folder-archive__jolt, .la-folder-archive.la-on .la-folder-archive__jolt { animation: la-folder-archive-jolt 1.05s both; }
@keyframes la-folder-archive-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-archive-zip {
  0%, 24% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  48%, 56% { transform: translateY(-8.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74%, 100% { transform: none; }
}
@keyframes la-folder-archive-edge {
  0% { opacity: 0; }
  26% { opacity: 1; }
  73.5%, 100% { opacity: 0; }
}
@keyframes la-folder-archive-jolt {
  0%, 73% { transform: none; animation-timing-function: steps(1, end); }
  74% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-archive .la-folder-archive__folder, .la-folder-archive .la-folder-archive__pull, .la-folder-archive .la-folder-archive__hole, .la-folder-archive .la-folder-archive__fx-edge, .la-folder-archive .la-folder-archive__jolt { animation: none !important; } }
`

export function FolderArchiveIcon({ size = 24, animate, className, ...props }: FolderArchiveIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const holeId = `la-folder-archive-hole-${uid}`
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
        <mask id={holeId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <circle className="la-folder-archive__hole" cx="15" cy="19" r="1.05" fill="black" />
        </mask>
        <mask id={edgeId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <circle className="la-folder-archive__hole" cx="15" cy="19" r="4.6" fill="black" />
        </mask>
      </defs>
      <g className="la-folder-archive__folder">
        <g className="la-folder-archive__jolt">
          <path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1" />
          <g mask={`url(#${edgeId})`}>
            <path className="la-folder-archive__fx-edge" d="M9.1 20H20a2 2 0 0 0 .9-.2" />
          </g>
          <g mask={`url(#${holeId})`}>
            <path d="M15 11v-1" />
            <path d="M15 17v-2" />
          </g>
          <circle className="la-folder-archive__pull" cx="15" cy="19" r="2" />
        </g>
      </g>
    </svg>
  )
}

export default FolderArchiveIcon
