import { useId, type SVGProps } from 'react'

export interface FolderGit2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Merged and branched: the commit rides its branch back into the main line, which turns solid as it takes it in, and a solid commit shoots back out along the branch.
const css = `
.la-folder-git-2__fx-branch { opacity: 0; }
.la-folder-git-2__fx-branch-ride, .la-folder-git-2__hole { offset-path: path("M13 12v2a5 5 0 0 0 5 5h2"); offset-rotate: 0deg; offset-anchor: 0 0; offset-distance: 100%; }
.la-folder-git-2__main { transform-box: view-box; transform-origin: 13px 12px; }
.la-folder-git-2:hover .la-folder-git-2__line, .la-folder-git-2.la-on .la-folder-git-2__line { animation: la-folder-git-2-swap 1.1s steps(1, end) both; }
.la-folder-git-2:hover .la-folder-git-2__commit, .la-folder-git-2.la-on .la-folder-git-2__commit { animation: la-folder-git-2-swap 1.1s steps(1, end) both; }
.la-folder-git-2:hover .la-folder-git-2__fx-branch, .la-folder-git-2.la-on .la-folder-git-2__fx-branch { animation: la-folder-git-2-show 1.1s steps(1, end) both; }
.la-folder-git-2:hover .la-folder-git-2__fx-branch-ride, .la-folder-git-2.la-on .la-folder-git-2__fx-branch-ride { animation: la-folder-git-2-ride 1.1s both; }
.la-folder-git-2:hover .la-folder-git-2__hole, .la-folder-git-2.la-on .la-folder-git-2__hole { animation: la-folder-git-2-ride 1.1s both; }
.la-folder-git-2:hover .la-folder-git-2__fx-branch-curve, .la-folder-git-2.la-on .la-folder-git-2__fx-branch-curve { animation: la-folder-git-2-curve 1.1s both; }
.la-folder-git-2:hover .la-folder-git-2__main, .la-folder-git-2.la-on .la-folder-git-2__main { animation: la-folder-git-2-solid 1.1s steps(1, end) both, la-folder-git-2-gulp 1.1s both; }
.la-folder-git-2:hover .la-folder-git-2__fx-branch-solid, .la-folder-git-2.la-on .la-folder-git-2__fx-branch-solid { animation: la-folder-git-2-solid-ride 1.1s steps(1, end) both; }
@keyframes la-folder-git-2-swap {
  0% { opacity: 0; }
  93%, 100% { opacity: 1; }
}
@keyframes la-folder-git-2-show {
  0% { opacity: 1; }
  93%, 100% { opacity: 0; }
}
@keyframes la-folder-git-2-ride {
  0% { offset-distance: 100%; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  30%, 52% { offset-distance: 0%; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  80%, 100% { offset-distance: 100%; }
}
@keyframes la-folder-git-2-curve {
  0% { stroke-dasharray: 11.854 30; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  30%, 52% { stroke-dasharray: 0 30; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  80%, 100% { stroke-dasharray: 11.854 30; }
}
@keyframes la-folder-git-2-solid {
  0% { fill: transparent; }
  30% { fill: currentColor; }
  56%, 100% { fill: transparent; }
}
@keyframes la-folder-git-2-gulp {
  0%, 29% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 48% { transform: scale(1.45); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-folder-git-2-solid-ride {
  0% { fill: transparent; }
  30% { fill: currentColor; }
  92%, 100% { fill: transparent; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-git-2 .la-folder-git-2__line, .la-folder-git-2 .la-folder-git-2__commit, .la-folder-git-2 .la-folder-git-2__fx-branch, .la-folder-git-2 .la-folder-git-2__fx-branch-ride, .la-folder-git-2 .la-folder-git-2__hole, .la-folder-git-2 .la-folder-git-2__fx-branch-curve, .la-folder-git-2 .la-folder-git-2__main, .la-folder-git-2 .la-folder-git-2__fx-branch-solid { animation: none !important; } }
`

export function FolderGit2Icon({ size = 24, animate, className, ...props }: FolderGit2IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const holeId = `la-folder-git-2-hole-${uid}`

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
        <mask id={holeId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <circle cx="13" cy="12" r="1.1" fill="black" />
          <circle className="la-folder-git-2__hole" r="1.1" fill="black" />
        </mask>
      </defs>
      <path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5" />
      <path className="la-folder-git-2__line" d="M18 19a5 5 0 0 1-5-5v8" />
      <circle className="la-folder-git-2__main" cx="13" cy="12" r="2" />
      <circle className="la-folder-git-2__commit" cx="20" cy="19" r="2" />
      <g className="la-folder-git-2__fx-branch">
        <g mask={`url(#${holeId})`}>
          <path className="la-folder-git-2__fx-branch-stem" d="M13 14v8" />
          <path className="la-folder-git-2__fx-branch-curve" d="M13 12v2a5 5 0 0 0 5 5h2" />
        </g>
        <g className="la-folder-git-2__fx-branch-ride">
          <circle className="la-folder-git-2__fx-branch-solid" r="2" />
        </g>
      </g>
    </svg>
  )
}

export default FolderGit2Icon
