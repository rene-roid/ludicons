import { useId, type SVGProps } from 'react'

export interface GitMergeConflictIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A merge that is refused: the commit runs up its line and round the corner to merge, slams into the conflict's X and
// shoves it aside; the X snaps back and throws the commit all the way home.
// The commit rides its line with offset-path; a mask riding with it keeps the line out of it.
const css = `
.la-git-merge-conflict .la-git-merge-conflict__node { offset-path: path('M18 19V8A2 2 0 0 0 16 6H9'); offset-rotate: 0deg; offset-anchor: 18px 18px; transform-box: view-box; transform-origin: 18px 18px; }
.la-git-merge-conflict .la-git-merge-conflict__node { offset-distance: 1px; }
.la-git-merge-conflict .la-git-merge-conflict__x { transform-box: view-box; transform-origin: 6px 6px; }
.la-git-merge-conflict:hover .la-git-merge-conflict__node, .la-git-merge-conflict.la-on .la-git-merge-conflict__node { animation: la-git-merge-conflict-charge 1s both; }
.la-git-merge-conflict:hover .la-git-merge-conflict__x, .la-git-merge-conflict.la-on .la-git-merge-conflict__x { animation: la-git-merge-conflict-shove 1s both; }
@keyframes la-git-merge-conflict-charge {
  0% { offset-distance: 1px; animation-timing-function: ease-in-out; }
  10% { offset-distance: 0px; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  38% { offset-distance: 17.242px; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  44%, 50% { offset-distance: 19.042px; animation-timing-function: cubic-bezier(.4, 0, 1, 1); }
  54% { offset-distance: 17.242px; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  86%, 100% { offset-distance: 1px; }
}
@keyframes la-git-merge-conflict-shove {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  44%, 50% { transform: translateX(-1.8px); animation-timing-function: cubic-bezier(.4, 0, 1, 1); }
  54%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-git-merge-conflict .la-git-merge-conflict__node, .la-git-merge-conflict .la-git-merge-conflict__x { animation: none !important; } }
`

export function GitMergeConflictIcon({ size = 24, animate, className, ...props }: GitMergeConflictIconProps) {
  const mask = `la-git-merge-conflict-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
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
      className={`la-git-merge-conflict${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-git-merge-conflict__node" cx="18" cy="18" r="2.9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path mask={`url(#${mask})`} d="M12 6h4a2 2 0 0 1 2 2v7" />
      <path d="M6 12v9" />
      <g className="la-git-merge-conflict__x">
        <path d="m8.5 3.5-5 5" />
        <path d="m8.5 8.5-5-5" />
      </g>
      <circle className="la-git-merge-conflict__node" cx="18" cy="18" r="3" />
    </svg>
  )
}

export default GitMergeConflictIcon
