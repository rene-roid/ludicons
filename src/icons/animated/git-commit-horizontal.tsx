import { useId, type SVGProps } from 'react'

export interface GitCommitHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Committing: the commit is pulled up off the line, which closes up behind it into one unbroken line of history; then it is
// slammed back on, the taut line gives under it, and both ease back straight.
// The missing middle of the line is an __fx- piece, seen only while the commit is off it; a mask riding with the commit
// keeps the line out of it. Each half turns about its outer end by the angle that keeps it aimed at the commit.
const css = `
.la-git-commit-horizontal .la-git-commit-horizontal__in { transform-box: view-box; transform-origin: 3px 12px; }
.la-git-commit-horizontal .la-git-commit-horizontal__out { transform-box: view-box; transform-origin: 21px 12px; }
.la-git-commit-horizontal .la-git-commit-horizontal__fx-gap { opacity: 0; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__node, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__node { animation: la-git-commit-horizontal-slam 0.95s both; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__in, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__in { animation: la-git-commit-horizontal-give-in 0.95s both; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__out, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__out { animation: la-git-commit-horizontal-give-out 0.95s both; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__fx-gap, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__fx-gap { animation: la-git-commit-horizontal-heal 0.95s both; }
@keyframes la-git-commit-horizontal-slam {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 38% { transform: translateY(-7px); animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  50% { transform: none; animation-timing-function: ease-out; }
  56%, 60% { transform: translateY(2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-git-commit-horizontal-give-in {
  0%, 50% { transform: none; animation-timing-function: ease-out; }
  56%, 60% { transform: rotate(16.11deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-git-commit-horizontal-give-out {
  0%, 50% { transform: none; animation-timing-function: ease-out; }
  56%, 60% { transform: rotate(-16.11deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-git-commit-horizontal-heal {
  0%, 50% { opacity: 1; animation-timing-function: steps(1, end); }
  50.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-git-commit-horizontal .la-git-commit-horizontal__node, .la-git-commit-horizontal .la-git-commit-horizontal__in, .la-git-commit-horizontal .la-git-commit-horizontal__out, .la-git-commit-horizontal .la-git-commit-horizontal__fx-gap { animation: none !important; } }
`

export function GitCommitHorizontalIcon({ size = 24, animate, className, ...props }: GitCommitHorizontalIconProps) {
  const mask = `la-git-commit-horizontal-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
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
      className={`la-git-commit-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-git-commit-horizontal__node" cx="12" cy="12" r="2.9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${mask})`}>
        <line className="la-git-commit-horizontal__in" x1="3" x2="9" y1="12" y2="12" />
        <path className="la-git-commit-horizontal__fx-gap" d="M9 12h6" />
        <line className="la-git-commit-horizontal__out" x1="15" x2="21" y1="12" y2="12" />
      </g>
      <circle className="la-git-commit-horizontal__node" cx="12" cy="12" r="3" />
    </svg>
  )
}

export default GitCommitHorizontalIcon
