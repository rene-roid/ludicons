import { useId, type SVGProps } from 'react'

export interface GitBranchMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Removing a branch: the minus draws back and jabs along its own line into the base commit, and the branch and its
// commit are sucked back down into the trunk; then the minus slides home and the commit runs out again with its branch.
// The tip commit rides the branch with offset-path; a mask riding with it keeps the lines and the base commit out of it.
const css = `
.la-git-branch-minus .la-git-branch-minus__tip { offset-path: path('M18 6H15A9 9 0 0 0 6 15V18'); offset-rotate: 0deg; offset-anchor: 18px 6px; transform-box: view-box; transform-origin: 18px 6px; }
.la-git-branch-minus:hover .la-git-branch-minus__tip, .la-git-branch-minus.la-on .la-git-branch-minus__tip { animation: la-git-branch-minus-ride 1.1s both; }
.la-git-branch-minus:hover .la-git-branch-minus__branch, .la-git-branch-minus.la-on .la-git-branch-minus__branch { animation: la-git-branch-minus-grow 1.1s both; }
.la-git-branch-minus:hover .la-git-branch-minus__minus, .la-git-branch-minus.la-on .la-git-branch-minus__minus { animation: la-git-branch-minus-jab 1.1s both; }
@keyframes la-git-branch-minus-ride {
  0%, 14% { offset-distance: 0px; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  42%, 50% { offset-distance: 20.137px; animation-timing-function: cubic-bezier(.35, .2, .35, 1); }
  88%, 100% { offset-distance: 0px; }
}
@keyframes la-git-branch-minus-grow {
  0%, 14% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  42%, 50% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.5409; animation-timing-function: cubic-bezier(.35, .2, .35, 1); }
  88%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-git-branch-minus-jab {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17%, 44% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-git-branch-minus .la-git-branch-minus__tip, .la-git-branch-minus .la-git-branch-minus__branch, .la-git-branch-minus .la-git-branch-minus__minus { animation: none !important; } }
`

export function GitBranchMinusIcon({ size = 24, animate, className, ...props }: GitBranchMinusIconProps) {
  const mask = `la-git-branch-minus-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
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
      className={`la-git-branch-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-git-branch-minus__tip" cx="18" cy="6" r="2.9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${mask})`}>
        <path className="la-git-branch-minus__branch" pathLength={1} d="M15 6a9 9 0 0 0-9 9V3" />
        <circle cx="6" cy="18" r="3" />
      </g>
      <circle className="la-git-branch-minus__tip" cx="18" cy="6" r="3" />
      <path className="la-git-branch-minus__minus" d="M21 18h-6" />
    </svg>
  )
}

export default GitBranchMinusIcon
