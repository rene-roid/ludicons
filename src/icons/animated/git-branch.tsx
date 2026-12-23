import { useId, type SVGProps } from 'react'

export interface GitBranchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Branching off: the branch and its commit run back down into the trunk and into the base commit; after a beat the new
// commit splits off the base one, races up the trunk, turns off it and pulls the branch out behind it.
// The tip commit rides the branch with offset-path; a mask riding with it keeps the lines and the base commit out of it.
const css = `
.la-git-branch .la-git-branch__tip { offset-path: path('M18 6H15A9 9 0 0 0 6 15V18'); offset-rotate: 0deg; offset-anchor: 18px 6px; transform-box: view-box; transform-origin: 18px 6px; }
.la-git-branch:hover .la-git-branch__tip, .la-git-branch.la-on .la-git-branch__tip { animation: la-git-branch-ride 1s both; }
.la-git-branch:hover .la-git-branch__branch, .la-git-branch.la-on .la-git-branch__branch { animation: la-git-branch-grow 1s both; }
@keyframes la-git-branch-ride {
  0%, 4% { offset-distance: 0px; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  34%, 44% { offset-distance: 20.137px; animation-timing-function: cubic-bezier(.35, .2, .35, 1); }
  84%, 100% { offset-distance: 0px; }
}
@keyframes la-git-branch-grow {
  0%, 4% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  34%, 44% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.5409; animation-timing-function: cubic-bezier(.35, .2, .35, 1); }
  84%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-git-branch .la-git-branch__tip, .la-git-branch .la-git-branch__branch { animation: none !important; } }
`

export function GitBranchIcon({ size = 24, animate, className, ...props }: GitBranchIconProps) {
  const mask = `la-git-branch-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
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
      className={`la-git-branch${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-git-branch__tip" cx="18" cy="6" r="2.9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${mask})`}>
        <path className="la-git-branch__branch" pathLength={1} d="M15 6a9 9 0 0 0-9 9V3" />
        <circle cx="6" cy="18" r="3" />
      </g>
      <circle className="la-git-branch__tip" cx="18" cy="6" r="3" />
    </svg>
  )
}

export default GitBranchIcon
