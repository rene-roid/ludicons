import { type SVGProps, useId } from 'react'

export interface GitPullRequestCreateArrowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opening a request: the arrow is wound back and ink spreads from the middle of the plus into a new commit, solid, with the plus white on it.
// Like on git-pull-request the arrow shoots up out of it, round the corner and across the gap, knocks the base branch's
// commit back and lights it up; then it lets go and the commit closes up into a plus again, ready for the next.
// The line is an __fx- stand-in cut to length by dash, and the head rides it with offset-path.
const css = `
.la-git-pull-request-create-arrow .la-git-pull-request-create-arrow__fx-light { opacity: 0; }
.la-git-pull-request-create-arrow .la-git-pull-request-create-arrow__head { offset-path: path('M19 15V8A2 2 0 0 0 17 6H8'); offset-rotate: auto 180deg; offset-anchor: 12px 6px; offset-distance: 15.142px; transform-box: view-box; transform-origin: 12px 6px; }
.la-git-pull-request-create-arrow .la-git-pull-request-create-arrow__fx-wire, .la-git-pull-request-create-arrow .la-git-pull-request-create-arrow__fx-commit, .la-git-pull-request-create-arrow .la-git-pull-request-create-arrow__fx-out { opacity: 0; }
.la-git-pull-request-create-arrow:hover .la-git-pull-request-create-arrow__line, .la-git-pull-request-create-arrow.la-on .la-git-pull-request-create-arrow__line { animation: la-git-pull-request-create-arrow-gone 1.1s both; }
.la-git-pull-request-create-arrow:hover .la-git-pull-request-create-arrow__fx-wire, .la-git-pull-request-create-arrow.la-on .la-git-pull-request-create-arrow__fx-wire { animation: la-git-pull-request-create-arrow-wire 1.1s both; }
.la-git-pull-request-create-arrow:hover .la-git-pull-request-create-arrow__head, .la-git-pull-request-create-arrow.la-on .la-git-pull-request-create-arrow__head { animation: la-git-pull-request-create-arrow-ride 1.1s both; }
.la-git-pull-request-create-arrow:hover .la-git-pull-request-create-arrow__fx-commit, .la-git-pull-request-create-arrow.la-on .la-git-pull-request-create-arrow__fx-commit, .la-git-pull-request-create-arrow:hover .la-git-pull-request-create-arrow__fx-out, .la-git-pull-request-create-arrow.la-on .la-git-pull-request-create-arrow__fx-out { animation: la-git-pull-request-create-arrow-commit 1.1s both; }
.la-git-pull-request-create-arrow:hover .la-git-pull-request-create-arrow__base, .la-git-pull-request-create-arrow.la-on .la-git-pull-request-create-arrow__base { animation: la-git-pull-request-create-arrow-knock 1.1s both; }
.la-git-pull-request-create-arrow:hover .la-git-pull-request-create-arrow__fx-light, .la-git-pull-request-create-arrow.la-on .la-git-pull-request-create-arrow__fx-light { animation: la-git-pull-request-create-arrow-knock 1.1s both, la-git-pull-request-create-arrow-light 1.1s both; }
@keyframes la-git-pull-request-create-arrow-gone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .91% { opacity: 0; animation-timing-function: steps(1, end); }
  90.91%, 100% { opacity: 1; }
}
@keyframes la-git-pull-request-create-arrow-wire {
  0% { opacity: 0; stroke-dasharray: 11.14 99; stroke-dashoffset: -4; animation-timing-function: steps(1, end); }
  .91% { opacity: 1; stroke-dasharray: 11.14 99; stroke-dashoffset: -4; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24.55%, 36.36% { opacity: 1; stroke-dasharray: 1.6 99; stroke-dashoffset: -4; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  39.09% { opacity: 1; stroke-dasharray: 6.6 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  49.55% { opacity: 1; stroke-dasharray: 17.6 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  55.45%, 66.36% { opacity: 1; stroke-dasharray: 18.4 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.55% { opacity: 1; stroke-dasharray: 11.14 99; stroke-dashoffset: -4; animation-timing-function: steps(1, end); }
  90.91%, 100% { opacity: 0; stroke-dasharray: 11.14 99; stroke-dashoffset: -4; }
}
@keyframes la-git-pull-request-create-arrow-ride {
  0%, .91% { offset-distance: 15.142px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24.55%, 36.36% { offset-distance: 5.6px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  39.09% { offset-distance: 6.6px; animation-timing-function: linear; }
  49.55% { offset-distance: 17.6px; animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  55.45%, 66.36% { offset-distance: 18.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.55%, 100% { offset-distance: 15.142px; }
}
@keyframes la-git-pull-request-create-arrow-commit {
  0%, 11% { opacity: 0; r: 0.1px; animation-timing-function: steps(1, end); }
  11.1% { opacity: 1; r: 0.1px; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  24%, 72% { opacity: 1; r: 4.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; r: 0.1px; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; r: 0.1px; }
}
@keyframes la-git-pull-request-create-arrow-knock {
  0%, 49.55% { transform: none; animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  55.45% { transform: translateX(-0.8px); animation-timing-function: linear; }
  65% { transform: translateX(-0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.91%, 100% { transform: none; }
}
@keyframes la-git-pull-request-create-arrow-light {
  0%, 49.55% { opacity: 0; r: 0.1px; animation-timing-function: steps(1, end); }
  49.65% { opacity: 1; r: 0.1px; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  58.55%, 68% { opacity: 1; r: 3.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; r: 0.1px; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; r: 0.1px; }
}
@media (prefers-reduced-motion: reduce) { .la-git-pull-request-create-arrow .la-git-pull-request-create-arrow__line, .la-git-pull-request-create-arrow .la-git-pull-request-create-arrow__fx-wire, .la-git-pull-request-create-arrow .la-git-pull-request-create-arrow__head, .la-git-pull-request-create-arrow .la-git-pull-request-create-arrow__fx-commit, .la-git-pull-request-create-arrow .la-git-pull-request-create-arrow__base, .la-git-pull-request-create-arrow .la-git-pull-request-create-arrow__fx-out, .la-git-pull-request-create-arrow .la-git-pull-request-create-arrow__fx-light { animation: none !important; } }
`

export function GitPullRequestCreateArrowIcon({ size = 24, animate, className, ...props }: GitPullRequestCreateArrowIconProps) {
  const id = `la-git-pull-request-create-arrow-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-git-pull-request-create-arrow${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-plus`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <path stroke="#000" d="M19 15.4v5.2M16.4 18h5.2" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <circle className="la-git-pull-request-create-arrow__fx-out" cx="19" cy="18" r="4.7" fill="#000" stroke="none" />
        </mask>
      </defs>
      <circle className="la-git-pull-request-create-arrow__base" cx="5" cy="6" r="3" />
      <circle className="la-git-pull-request-create-arrow__fx-light" cx="5" cy="6" r="3" fill="currentColor" stroke="none" />
      <path d="M5 9v12" />
      <path className="la-git-pull-request-create-arrow__line" d="M12 6h5a2 2 0 0 1 2 2v3" />
      <path className="la-git-pull-request-create-arrow__fx-wire" d="M19 15V8a2 2 0 0 0-2-2H8" />
      <path className="la-git-pull-request-create-arrow__head" d="m15 9-3-3 3-3" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M19 15v6" />
        <path d="M22 18h-6" />
      </g>
      <g mask={`url(#${id}-plus)`}>
        <circle className="la-git-pull-request-create-arrow__fx-commit" cx="19" cy="18" r="4.7" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default GitPullRequestCreateArrowIcon
