import { useId, type SVGProps } from 'react'

export interface FolderGit2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. Branching: the commit is pulled back onto the main line, then branches off again, dragging its curve out behind it.
const css = `
.la-folder-git-2__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-git-2__fx-stem, .la-folder-git-2__fx-curve { opacity: 0; }
.la-folder-git-2:hover .la-folder-git-2__folder, .la-folder-git-2.la-on .la-folder-git-2__folder { animation: la-folder-git-2-hop .42s both; }
.la-folder-git-2:hover .la-folder-git-2__commit, .la-folder-git-2.la-on .la-folder-git-2__commit { animation: la-folder-git-2-branch 1.1s both; }
.la-folder-git-2:hover .la-folder-git-2__hole, .la-folder-git-2.la-on .la-folder-git-2__hole { animation: la-folder-git-2-branch 1.1s both; }
.la-folder-git-2:hover .la-folder-git-2__fx-curve, .la-folder-git-2.la-on .la-folder-git-2__fx-curve { animation: la-folder-git-2-curve 1.1s both, la-folder-git-2-show 1.1s steps(1, end) both; }
.la-folder-git-2:hover .la-folder-git-2__fx-stem, .la-folder-git-2.la-on .la-folder-git-2__fx-stem { animation: la-folder-git-2-show 1.1s steps(1, end) both; }
.la-folder-git-2:hover .la-folder-git-2__line, .la-folder-git-2.la-on .la-folder-git-2__line { animation: la-folder-git-2-swap 1.1s steps(1, end) both; }
@keyframes la-folder-git-2-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-git-2-branch {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  42%, 52% { transform: translate(-7px, 1px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-folder-git-2-curve {
  0%, 20% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.05; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  42%, 52% { stroke-dasharray: 1.05 2; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  88%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.05; }
}
@keyframes la-folder-git-2-show {
  0% { opacity: 0; }
  20% { opacity: 1; }
  89%, 100% { opacity: 0; }
}
@keyframes la-folder-git-2-swap {
  0% { opacity: 1; }
  20% { opacity: 0; }
  89%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-git-2 .la-folder-git-2__folder, .la-folder-git-2 .la-folder-git-2__commit, .la-folder-git-2 .la-folder-git-2__hole, .la-folder-git-2 .la-folder-git-2__fx-curve, .la-folder-git-2 .la-folder-git-2__fx-stem, .la-folder-git-2 .la-folder-git-2__line { animation: none !important; } }
`

export function FolderGit2Icon({ size = 24, animate, className, ...props }: FolderGit2IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const holeId = `la-folder-git-2-hole-${uid}`
  const haloId = `la-folder-git-2-halo-${uid}`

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
      className={`la-folder-git-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={holeId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <circle className="la-folder-git-2__hole" cx="20" cy="19" r="1.1" fill="black" />
        </mask>
        <mask id={haloId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <circle className="la-folder-git-2__hole" cx="20" cy="19" r="4.4" fill="black" />
        </mask>
      </defs>
      <g className="la-folder-git-2__folder">
        <g mask={`url(#${haloId})`}>
          <path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5" />
        </g>
        <path className="la-folder-git-2__line" d="M18 19a5 5 0 0 1-5-5v8" />
        <g mask={`url(#${holeId})`}>
          <path className="la-folder-git-2__fx-stem" d="M13 14v8" />
          <path className="la-folder-git-2__fx-curve" pathLength={1} d="M13 14a5 5 0 0 0 5 5" />
        </g>
        <circle cx="13" cy="12" r="2" />
        <circle className="la-folder-git-2__commit" cx="20" cy="19" r="2" />
      </g>
    </svg>
  )
}

export default FolderGit2Icon
