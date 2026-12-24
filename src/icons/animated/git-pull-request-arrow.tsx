import type { SVGProps } from 'react'

export interface GitPullRequestArrowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Asking to be pulled in, like git-pull-request: the arrow is reeled back round the corner to its own commit, which gives
// under it, then it shoots off across the gap, strikes the base branch's commit with its point, knocks it back and lights
// it up solid; then it lets go and the ink in it closes up.
// The head rides the line with offset-path; the line is an __fx- stand-in that is cut to the head by dash.
const css = `
.la-git-pull-request-arrow .la-git-pull-request-arrow__fx-light { opacity: 0; }
.la-git-pull-request-arrow .la-git-pull-request-arrow__head { offset-path: path('M19 15V8A2 2 0 0 0 17 6H8'); offset-rotate: auto 180deg; offset-anchor: 12px 6px; offset-distance: 15.142px; transform-box: view-box; transform-origin: 12px 6px; }
.la-git-pull-request-arrow .la-git-pull-request-arrow__fx-wire { opacity: 0; }
.la-git-pull-request-arrow:hover .la-git-pull-request-arrow__line, .la-git-pull-request-arrow.la-on .la-git-pull-request-arrow__line { animation: la-git-pull-request-arrow-gone 1.05s both; }
.la-git-pull-request-arrow:hover .la-git-pull-request-arrow__fx-wire, .la-git-pull-request-arrow.la-on .la-git-pull-request-arrow__fx-wire { animation: la-git-pull-request-arrow-wire 1.05s both; }
.la-git-pull-request-arrow:hover .la-git-pull-request-arrow__head, .la-git-pull-request-arrow.la-on .la-git-pull-request-arrow__head { animation: la-git-pull-request-arrow-ride 1.05s both; }
.la-git-pull-request-arrow:hover .la-git-pull-request-arrow__base, .la-git-pull-request-arrow.la-on .la-git-pull-request-arrow__base { animation: la-git-pull-request-arrow-knock 1.05s both; }
.la-git-pull-request-arrow:hover .la-git-pull-request-arrow__fx-light, .la-git-pull-request-arrow.la-on .la-git-pull-request-arrow__fx-light { animation: la-git-pull-request-arrow-knock 1.05s both, la-git-pull-request-arrow-light 1.05s both; }
.la-git-pull-request-arrow:hover .la-git-pull-request-arrow__source, .la-git-pull-request-arrow.la-on .la-git-pull-request-arrow__source { animation: la-git-pull-request-arrow-recoil 1.05s both; }
@keyframes la-git-pull-request-arrow-gone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .95% { opacity: 0; animation-timing-function: steps(1, end); }
  95.24%, 100% { opacity: 1; }
}
@keyframes la-git-pull-request-arrow-wire {
  0% { opacity: 0; stroke-dasharray: 15.14 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  .95% { opacity: 1; stroke-dasharray: 15.14 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32%, 36.95% { opacity: 1; stroke-dasharray: 4.8 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  51.9% { opacity: 1; stroke-dasharray: 17.6 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  58.1%, 68.1% { opacity: 1; stroke-dasharray: 18.4 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; stroke-dasharray: 15.14 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.24%, 100% { opacity: 0; stroke-dasharray: 15.14 99; stroke-dashoffset: 0; }
}
@keyframes la-git-pull-request-arrow-ride {
  0%, .95% { offset-distance: 15.142px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32%, 36.95% { offset-distance: 4.8px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  51.9% { offset-distance: 17.6px; animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  58.1%, 68.1% { offset-distance: 18.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { offset-distance: 15.142px; }
}
@keyframes la-git-pull-request-arrow-knock {
  0%, 51.9% { transform: none; animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  58.1% { transform: translateX(-0.8px); animation-timing-function: linear; }
  68.1% { transform: translateX(-0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-git-pull-request-arrow-light {
  0%, 51.9% { opacity: 0; r: 0.1px; animation-timing-function: steps(1, end); }
  52.0% { opacity: 1; r: 0.1px; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  60.9%, 70% { opacity: 1; r: 3.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; r: 0.1px; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; r: 0.1px; }
}
@keyframes la-git-pull-request-arrow-recoil {
  0%, 1.9% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32%, 36.95% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  48%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-git-pull-request-arrow .la-git-pull-request-arrow__line, .la-git-pull-request-arrow .la-git-pull-request-arrow__fx-wire, .la-git-pull-request-arrow .la-git-pull-request-arrow__head, .la-git-pull-request-arrow .la-git-pull-request-arrow__base, .la-git-pull-request-arrow .la-git-pull-request-arrow__source, .la-git-pull-request-arrow .la-git-pull-request-arrow__fx-light { animation: none !important; } }
`

export function GitPullRequestArrowIcon({ size = 24, animate, className, ...props }: GitPullRequestArrowIconProps) {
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
      className={`la-git-pull-request-arrow${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-git-pull-request-arrow__base" cx="5" cy="6" r="3" />
      <circle className="la-git-pull-request-arrow__fx-light" cx="5" cy="6" r="3" fill="currentColor" stroke="none" />
      <path d="M5 9v12" />
      <circle className="la-git-pull-request-arrow__source" cx="19" cy="18" r="3" />
      <path className="la-git-pull-request-arrow__line" d="M12 6h5a2 2 0 0 1 2 2v7" />
      <path className="la-git-pull-request-arrow__fx-wire" d="M19 15V8a2 2 0 0 0-2-2H8" />
      <path className="la-git-pull-request-arrow__head" d="m15 9-3-3 3-3" />
    </svg>
  )
}

export default GitPullRequestArrowIcon
