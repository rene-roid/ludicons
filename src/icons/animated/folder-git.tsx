import { useId, type SVGProps } from 'react'

export interface FolderGitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. History moves on: the line stretches from wall to wall, the commit slides out through the left wall as the next one slides in from the right, and the line draws back in.
const css = `
.la-folder-git__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-git__fx-line { transform-box: view-box; transform-origin: 12px 13px; }
.la-folder-git__fx-line, .la-folder-git__fx-next { opacity: 0; }
.la-folder-git:hover .la-folder-git__folder, .la-folder-git.la-on .la-folder-git__folder { animation: la-folder-git-hop .42s both; }
.la-folder-git:hover .la-folder-git__nodes, .la-folder-git.la-on .la-folder-git__nodes { animation: la-folder-git-slide 1.1s both; }
.la-folder-git:hover .la-folder-git__hole, .la-folder-git.la-on .la-folder-git__hole { animation: la-folder-git-slide 1.1s both; }
.la-folder-git:hover .la-folder-git__fx-line, .la-folder-git.la-on .la-folder-git__fx-line { animation: la-folder-git-line 1.1s both, la-folder-git-show 1.1s steps(1, end) both; }
.la-folder-git:hover .la-folder-git__fx-next, .la-folder-git.la-on .la-folder-git__fx-next { animation: la-folder-git-show 1.1s steps(1, end) both; }
.la-folder-git:hover .la-folder-git__stubs, .la-folder-git.la-on .la-folder-git__stubs { animation: la-folder-git-swap 1.1s steps(1, end) both; }
@keyframes la-folder-git-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-git-slide {
  0%, 32% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  70% { transform: translateX(-12px); animation-timing-function: steps(1, end); }
  70.1%, 100% { transform: none; }
}
@keyframes la-folder-git-line {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 70% { transform: scaleX(1.9); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-folder-git-show {
  0% { opacity: 0; }
  20% { opacity: 1; }
  91%, 100% { opacity: 0; }
}
@keyframes la-folder-git-swap {
  0% { opacity: 1; }
  20% { opacity: 0; }
  91%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-git .la-folder-git__folder, .la-folder-git .la-folder-git__nodes, .la-folder-git .la-folder-git__hole, .la-folder-git .la-folder-git__fx-line, .la-folder-git .la-folder-git__fx-next, .la-folder-git .la-folder-git__stubs { animation: none !important; } }
`

export function FolderGitIcon({ size = 24, animate, className, ...props }: FolderGitIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const insideId = `la-folder-git-inside-${uid}`
  const holeId = `la-folder-git-hole-${uid}`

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
      className={`la-folder-git${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={insideId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect x="3" y="7" width="18" height="12" fill="white" />
        </mask>
        <mask id={holeId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect x="3" y="7" width="18" height="12" fill="white" />
          <g className="la-folder-git__hole" fill="black">
            <circle cx="12" cy="13" r="1.1" />
            <circle cx="24" cy="13" r="1.1" />
          </g>
        </mask>
      </defs>
      <g className="la-folder-git__folder">
        <g mask={`url(#${holeId})`}>
          <path className="la-folder-git__fx-line" d="M7 13h10" />
        </g>
        <g className="la-folder-git__stubs">
          <path d="M14 13h3" />
          <path d="M7 13h3" />
        </g>
        <g mask={`url(#${insideId})`}>
          <g className="la-folder-git__nodes">
            <circle cx="12" cy="13" r="2" />
            <circle className="la-folder-git__fx-next" cx="24" cy="13" r="2" />
          </g>
        </g>
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      </g>
    </svg>
  )
}

export default FolderGitIcon
