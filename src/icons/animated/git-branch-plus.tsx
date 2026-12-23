import { useId, type SVGProps } from 'react'

export interface GitBranchPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Adding a branch: the branch and its commit run back down into the base commit while the plus is lifted and tilted;
// the plus is slammed down and the blow sends the new commit out of the base one, pulling its branch behind it.
// The tip commit rides the branch with offset-path; a mask riding with it keeps the lines and the base commit out of it.
const css = `
.la-git-branch-plus .la-git-branch-plus__tip { offset-path: path('M18 6H15A9 9 0 0 0 6 15V18'); offset-rotate: 0deg; offset-anchor: 18px 6px; transform-box: view-box; transform-origin: 18px 6px; }
.la-git-branch-plus .la-git-branch-plus__plus { transform-box: view-box; transform-origin: 18px 18px; }
.la-git-branch-plus:hover .la-git-branch-plus__tip, .la-git-branch-plus.la-on .la-git-branch-plus__tip { animation: la-git-branch-plus-ride 1s both; }
.la-git-branch-plus:hover .la-git-branch-plus__branch, .la-git-branch-plus.la-on .la-git-branch-plus__branch { animation: la-git-branch-plus-grow 1s both; }
.la-git-branch-plus:hover .la-git-branch-plus__plus, .la-git-branch-plus.la-on .la-git-branch-plus__plus { animation: la-git-branch-plus-slam 1s both; }
@keyframes la-git-branch-plus-ride {
  0%, 4% { offset-distance: 0px; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  34%, 44% { offset-distance: 20.137px; animation-timing-function: cubic-bezier(.35, .2, .35, 1); }
  84%, 100% { offset-distance: 0px; }
}
@keyframes la-git-branch-plus-grow {
  0%, 4% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  34%, 44% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.98; animation-timing-function: cubic-bezier(.35, .2, .35, 1); }
  84%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-git-branch-plus-slam {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  32%, 35% { transform: translate(-.5px, -6px) rotate(-22deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44% { transform: translateY(1.5px); animation-timing-function: ease-out; }
  62%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-git-branch-plus .la-git-branch-plus__tip, .la-git-branch-plus .la-git-branch-plus__branch, .la-git-branch-plus .la-git-branch-plus__plus { animation: none !important; } }
`

export function GitBranchPlusIcon({ size = 24, animate, className, ...props }: GitBranchPlusIconProps) {
  const mask = `la-git-branch-plus-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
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
      className={`la-git-branch-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-git-branch-plus__tip" cx="18" cy="6" r="2.9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${mask})`}>
        <path d="M6 3v12" />
        <path d="M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
        <path className="la-git-branch-plus__branch" pathLength={1} d="M15 6a9 9 0 0 0-9 9" />
      </g>
      <path className="la-git-branch-plus__tip" d="M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
      <g className="la-git-branch-plus__plus">
        <path d="M18 15v6" />
        <path d="M21 18h-6" />
      </g>
    </svg>
  )
}

export default GitBranchPlusIcon
