import type { SVGProps } from 'react'

export interface GitPullRequestIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Asking to be pulled in: the request line is drawn back down into its own commit, which gives under it, then shoots up, round the corner and
// across the gap into the base branch's commit, knocks it back and lights it up solid while it is plugged in; then it lets go and the ink in it closes up.
// The line is cut to length by dash; an __fx- piece carries it on across the gap.
const css = `
.la-git-pull-request .la-git-pull-request__fx-light { opacity: 0; }
.la-git-pull-request .la-git-pull-request__fx-reach { opacity: 0; }
.la-git-pull-request:hover .la-git-pull-request__line, .la-git-pull-request.la-on .la-git-pull-request__line { animation: la-git-pull-request-shoot 1.05s both; }
.la-git-pull-request:hover .la-git-pull-request__fx-reach, .la-git-pull-request.la-on .la-git-pull-request__fx-reach { animation: la-git-pull-request-reach 1.05s both; }
.la-git-pull-request:hover .la-git-pull-request__base, .la-git-pull-request.la-on .la-git-pull-request__base { animation: la-git-pull-request-knock 1.05s both; }
.la-git-pull-request:hover .la-git-pull-request__fx-light, .la-git-pull-request.la-on .la-git-pull-request__fx-light { animation: la-git-pull-request-knock 1.05s both, la-git-pull-request-light 1.05s both; }
.la-git-pull-request:hover .la-git-pull-request__source, .la-git-pull-request.la-on .la-git-pull-request__source { animation: la-git-pull-request-recoil 1.05s both; }
@keyframes la-git-pull-request-shoot {
  0%, 2% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  32%, 37% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.8478; animation-timing-function: linear; }
  38.8% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.832; animation-timing-function: linear; }
  40.6% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.783; animation-timing-function: linear; }
  42.4% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.6989; animation-timing-function: linear; }
  44.21% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.5779; animation-timing-function: linear; }
  46.01% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.4192; animation-timing-function: linear; }
  47.81% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.2243; animation-timing-function: linear; }
  49.61%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-git-pull-request-reach {
  0%, 49.51% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.0333; animation-timing-function: steps(1, end); }
  49.61% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.0333; animation-timing-function: linear; }
  52% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .3833; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  58%, 68% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .1167; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.0333; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.0333; }
}
@keyframes la-git-pull-request-knock {
  0%, 52% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  58%, 68% { transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-git-pull-request-light {
  0%, 52% { opacity: 0; r: 0.1px; animation-timing-function: steps(1, end); }
  52.1% { opacity: 1; r: 0.1px; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  61%, 70% { opacity: 1; r: 3.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; r: 0.1px; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; r: 0.1px; }
}
@keyframes la-git-pull-request-recoil {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  32%, 37% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  48%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-git-pull-request .la-git-pull-request__line, .la-git-pull-request .la-git-pull-request__fx-reach, .la-git-pull-request .la-git-pull-request__base, .la-git-pull-request .la-git-pull-request__source, .la-git-pull-request .la-git-pull-request__fx-light { animation: none !important; } }
`

export function GitPullRequestIcon({ size = 24, animate, className, ...props }: GitPullRequestIconProps) {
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
      className={`la-git-pull-request${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-git-pull-request__source" cx="18" cy="18" r="3" />
      <circle className="la-git-pull-request__base" cx="6" cy="6" r="3" />
      <circle className="la-git-pull-request__fx-light" cx="6" cy="6" r="3" fill="currentColor" stroke="none" />
      <path className="la-git-pull-request__line" pathLength={1} d="M13 6h3a2 2 0 0 1 2 2v7" />
      <path className="la-git-pull-request__fx-reach" pathLength={1} d="M13 6H7" />
      <line x1="6" x2="6" y1="9" y2="21" />
    </svg>
  )
}

export default GitPullRequestIcon
