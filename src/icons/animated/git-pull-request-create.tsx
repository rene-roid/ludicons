import { type SVGProps, useId } from 'react'

export interface GitPullRequestCreateIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opening a request: the line is wound back and ink spreads from the middle of the plus into a new commit, solid, with the plus white on it.
// Like on git-pull-request its line shoots up out of it, round the corner and across the gap, knocks the base branch's
// commit back and lights it up; then it lets go and the commit closes up into a plus again, ready for the next.
// The line is an __fx- stand-in cut to length by dash.
const css = `
.la-git-pull-request-create .la-git-pull-request-create__fx-light { opacity: 0; }
.la-git-pull-request-create .la-git-pull-request-create__fx-wire, .la-git-pull-request-create .la-git-pull-request-create__fx-commit, .la-git-pull-request-create .la-git-pull-request-create__fx-out { opacity: 0; }
.la-git-pull-request-create:hover .la-git-pull-request-create__line, .la-git-pull-request-create.la-on .la-git-pull-request-create__line { animation: la-git-pull-request-create-gone 1.1s both; }
.la-git-pull-request-create:hover .la-git-pull-request-create__fx-wire, .la-git-pull-request-create.la-on .la-git-pull-request-create__fx-wire { animation: la-git-pull-request-create-wire 1.1s both; }
.la-git-pull-request-create:hover .la-git-pull-request-create__fx-commit, .la-git-pull-request-create.la-on .la-git-pull-request-create__fx-commit, .la-git-pull-request-create:hover .la-git-pull-request-create__fx-out, .la-git-pull-request-create.la-on .la-git-pull-request-create__fx-out { animation: la-git-pull-request-create-commit 1.1s both; }
.la-git-pull-request-create:hover .la-git-pull-request-create__base, .la-git-pull-request-create.la-on .la-git-pull-request-create__base { animation: la-git-pull-request-create-knock 1.1s both; }
.la-git-pull-request-create:hover .la-git-pull-request-create__fx-light, .la-git-pull-request-create.la-on .la-git-pull-request-create__fx-light { animation: la-git-pull-request-create-knock 1.1s both, la-git-pull-request-create-light 1.1s both; }
@keyframes la-git-pull-request-create-gone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .91% { opacity: 0; animation-timing-function: steps(1, end); }
  90.91%, 100% { opacity: 1; }
}
@keyframes la-git-pull-request-create-wire {
  0% { opacity: 0; stroke-dasharray: 9.14 99; stroke-dashoffset: -4; animation-timing-function: steps(1, end); }
  .91% { opacity: 1; stroke-dasharray: 9.14 99; stroke-dashoffset: -4; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24.55%, 36.36% { opacity: 1; stroke-dasharray: 1.4 99; stroke-dashoffset: -4; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  39.09% { opacity: 1; stroke-dasharray: 6.4 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  49.55% { opacity: 1; stroke-dasharray: 18.6 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  55.45%, 66.36% { opacity: 1; stroke-dasharray: 19.6 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.55% { opacity: 1; stroke-dasharray: 9.14 99; stroke-dashoffset: -4; animation-timing-function: steps(1, end); }
  90.91%, 100% { opacity: 0; stroke-dasharray: 9.14 99; stroke-dashoffset: -4; }
}
@keyframes la-git-pull-request-create-commit {
  0%, 11% { opacity: 0; r: 0.1px; animation-timing-function: steps(1, end); }
  11.1% { opacity: 1; r: 0.1px; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  24%, 72% { opacity: 1; r: 4.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; r: 0.1px; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; r: 0.1px; }
}
@keyframes la-git-pull-request-create-knock {
  0%, 49.55% { transform: none; animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  55.45% { transform: translateX(-1.6px); animation-timing-function: linear; }
  65% { transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.91%, 100% { transform: none; }
}
@keyframes la-git-pull-request-create-light {
  0%, 49.55% { opacity: 0; r: 0.1px; animation-timing-function: steps(1, end); }
  49.65% { opacity: 1; r: 0.1px; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  58.55%, 68% { opacity: 1; r: 3.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; r: 0.1px; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; r: 0.1px; }
}
@media (prefers-reduced-motion: reduce) { .la-git-pull-request-create .la-git-pull-request-create__line, .la-git-pull-request-create .la-git-pull-request-create__fx-wire, .la-git-pull-request-create .la-git-pull-request-create__fx-commit, .la-git-pull-request-create .la-git-pull-request-create__base, .la-git-pull-request-create .la-git-pull-request-create__fx-out, .la-git-pull-request-create .la-git-pull-request-create__fx-light { animation: none !important; } }
`

export function GitPullRequestCreateIcon({ size = 24, animate, className, ...props }: GitPullRequestCreateIconProps) {
  const id = `la-git-pull-request-create-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-git-pull-request-create${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-plus`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <path stroke="#000" d="M18 15.4v5.2M15.4 18h5.2" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <circle className="la-git-pull-request-create__fx-out" cx="18" cy="18" r="4.7" fill="#000" stroke="none" />
        </mask>
      </defs>
      <circle className="la-git-pull-request-create__base" cx="6" cy="6" r="3" />
      <circle className="la-git-pull-request-create__fx-light" cx="6" cy="6" r="3" fill="currentColor" stroke="none" />
      <path d="M6 9v12" />
      <path className="la-git-pull-request-create__line" d="M13 6h3a2 2 0 0 1 2 2v3" />
      <path className="la-git-pull-request-create__fx-wire" d="M18 15V8a2 2 0 0 0-2-2H6" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M18 15v6" />
        <path d="M21 18h-6" />
      </g>
      <g mask={`url(#${id}-plus)`}>
        <circle className="la-git-pull-request-create__fx-commit" cx="18" cy="18" r="4.7" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default GitPullRequestCreateIcon
