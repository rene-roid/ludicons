import type { SVGProps } from 'react'

export interface GitMergeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Merging in: the branch's commit fills up solid, its load drops down the branch line and round the bend into the
// merge commit, which is knocked along by it, holds it a moment, eases back and soaks it up.
// The load is an __fx- disc the size of a commit that rides the line with offset-path.
const css = `
.la-git-merge .la-git-merge__fx-load { offset-path: path('M6 6V9A9 9 0 0 0 15 18H20'); offset-rotate: 0deg; offset-anchor: 6px 6px; transform-box: view-box; transform-origin: 6px 6px; }
.la-git-merge .la-git-merge__fx-load { transform: scale(0); }
.la-git-merge:hover .la-git-merge__fx-load, .la-git-merge.la-on .la-git-merge__fx-load { animation: la-git-merge-load 1.05s both, la-git-merge-run 1.05s both; }
.la-git-merge:hover .la-git-merge__target, .la-git-merge.la-on .la-git-merge__target { animation: la-git-merge-knock 1.05s both; }
@keyframes la-git-merge-load {
  0%, 2% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  16%, 66% { transform: none; animation-timing-function: ease-in; }
  78%, 100% { transform: scale(0); }
}
@keyframes la-git-merge-run {
  0%, 18% { offset-distance: 0px; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  43% { offset-distance: 20.137px; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  50%, 56% { offset-distance: 21.537px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78%, 100% { offset-distance: 20.137px; }
}
@keyframes la-git-merge-knock {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  50%, 56% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-git-merge .la-git-merge__fx-load, .la-git-merge .la-git-merge__target { animation: none !important; } }
`

export function GitMergeIcon({ size = 24, animate, className, ...props }: GitMergeIconProps) {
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
      className={`la-git-merge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-git-merge__target" cx="18" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <path d="M6 21V9a9 9 0 0 0 9 9" />
      <circle className="la-git-merge__fx-load" cx="6" cy="6" r="4" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default GitMergeIcon
