import { type SVGProps } from 'react'

export interface GitPullRequestDraftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Still a draft: the commit fills up, and its two dots swell one after the other on the way up, like something being
// typed; the base branch is not asked yet, so nothing goes across, and the ink closes up again.
const css = `
.la-git-pull-request-draft .la-git-pull-request-draft__fx-fill { opacity: 0; }
.la-git-pull-request-draft:hover .la-git-pull-request-draft__fx-fill, .la-git-pull-request-draft.la-on .la-git-pull-request-draft__fx-fill { animation: la-git-pull-request-draft-fill 1.05s both; }
.la-git-pull-request-draft:hover .la-git-pull-request-draft__dot-1, .la-git-pull-request-draft.la-on .la-git-pull-request-draft__dot-1 { animation: la-git-pull-request-draft-dot-1 1.05s both; }
.la-git-pull-request-draft:hover .la-git-pull-request-draft__dot-2, .la-git-pull-request-draft.la-on .la-git-pull-request-draft__dot-2 { animation: la-git-pull-request-draft-dot-2 1.05s both; }
@keyframes la-git-pull-request-draft-fill {
  0% { opacity: 0; r: .1px; animation-timing-function: steps(1, end); }
  0.95% { opacity: 1; r: .1px; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  16.19%, 59.05% { opacity: 1; r: 3.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71% { opacity: 1; r: .1px; animation-timing-function: steps(1, end); }
  85.9%, 100% { opacity: 0; r: .1px; }
}
@keyframes la-git-pull-request-draft-dot-1 {
  0%, 14.29% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  26.67%, 30.48% { stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.29%, 100% { stroke-width: 2px; }
}
@keyframes la-git-pull-request-draft-dot-2 {
  0%, 28.57% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  40.95%, 44.76% { stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.57%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-git-pull-request-draft .la-git-pull-request-draft__fx-fill, .la-git-pull-request-draft .la-git-pull-request-draft__dot-1, .la-git-pull-request-draft .la-git-pull-request-draft__dot-2 { animation: none !important; } }
`

export function GitPullRequestDraftIcon({ size = 24, animate, className, ...props }: GitPullRequestDraftIconProps) {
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
      className={`la-git-pull-request-draft${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="18" cy="18" r="3" />
      <circle className="la-git-pull-request-draft__fx-fill" cx="18" cy="18" r="3" fill="currentColor" stroke="none" />
      <circle cx="6" cy="6" r="3" />
      <path className="la-git-pull-request-draft__dot-2" d="M18 6V5" />
      <path className="la-git-pull-request-draft__dot-1" d="M18 11v-1" />
      <line x1="6" x2="6" y1="9" y2="21" />
    </svg>
  )
}

export default GitPullRequestDraftIcon
