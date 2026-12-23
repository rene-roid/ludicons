import { useId, type SVGProps } from 'react'

export interface GitCommitVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Committing: the commit is pulled off the line to the right, which closes up behind it into one unbroken line of history; then it is
// slammed back on, the taut line gives under it, and both ease back straight.
// The missing middle of the line is an __fx- piece, seen only while the commit is off it; a mask riding with the commit
// keeps the line out of it. Each half turns about its outer end by the angle that keeps it aimed at the commit.
const css = `
.la-git-commit-vertical .la-git-commit-vertical__in { transform-box: view-box; transform-origin: 12px 3px; }
.la-git-commit-vertical .la-git-commit-vertical__out { transform-box: view-box; transform-origin: 12px 21px; }
.la-git-commit-vertical .la-git-commit-vertical__fx-gap { opacity: 0; }
.la-git-commit-vertical:hover .la-git-commit-vertical__node, .la-git-commit-vertical.la-on .la-git-commit-vertical__node { animation: la-git-commit-vertical-slam 0.95s both; }
.la-git-commit-vertical:hover .la-git-commit-vertical__in, .la-git-commit-vertical.la-on .la-git-commit-vertical__in { animation: la-git-commit-vertical-give-in 0.95s both; }
.la-git-commit-vertical:hover .la-git-commit-vertical__out, .la-git-commit-vertical.la-on .la-git-commit-vertical__out { animation: la-git-commit-vertical-give-out 0.95s both; }
.la-git-commit-vertical:hover .la-git-commit-vertical__fx-gap, .la-git-commit-vertical.la-on .la-git-commit-vertical__fx-gap { animation: la-git-commit-vertical-heal 0.95s both; }
@keyframes la-git-commit-vertical-slam {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 38% { transform: translateX(7px); animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  50% { transform: none; animation-timing-function: ease-out; }
  56%, 60% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-git-commit-vertical-give-in {
  0%, 50% { transform: none; animation-timing-function: ease-out; }
  56%, 60% { transform: rotate(16.11deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-git-commit-vertical-give-out {
  0%, 50% { transform: none; animation-timing-function: ease-out; }
  56%, 60% { transform: rotate(-16.11deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-git-commit-vertical-heal {
  0%, 50% { opacity: 1; animation-timing-function: steps(1, end); }
  50.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-git-commit-vertical .la-git-commit-vertical__node, .la-git-commit-vertical .la-git-commit-vertical__in, .la-git-commit-vertical .la-git-commit-vertical__out, .la-git-commit-vertical .la-git-commit-vertical__fx-gap { animation: none !important; } }
`

export function GitCommitVerticalIcon({ size = 24, animate, className, ...props }: GitCommitVerticalIconProps) {
  const mask = `la-git-commit-vertical-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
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
      className={`la-git-commit-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-git-commit-vertical__node" cx="12" cy="12" r="2.9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${mask})`}>
        <path className="la-git-commit-vertical__in" d="M12 3v6" />
        <path className="la-git-commit-vertical__fx-gap" d="M12 9v6" />
        <path className="la-git-commit-vertical__out" d="M12 15v6" />
      </g>
      <circle className="la-git-commit-vertical__node" cx="12" cy="12" r="3" />
    </svg>
  )
}

export default GitCommitVerticalIcon
