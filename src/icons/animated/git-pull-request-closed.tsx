import type { SVGProps } from 'react'

export interface GitPullRequestClosedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned down: with the X out of the way the request has a go, up, round the corner and across the gap like git-pull-request.
// It is a hair away from the base commit when the X strikes, once, twice: the line is cut and thrown back to the stump it was,
// its commit is knocked back with it, and the base commit never lights up.
const css = `
.la-git-pull-request-closed .la-git-pull-request-closed__fx-wire { opacity: 0; }
.la-git-pull-request-closed:hover .la-git-pull-request-closed__cross-a, .la-git-pull-request-closed.la-on .la-git-pull-request-closed__cross-a { animation: la-git-pull-request-closed-strike-a 1.05s both; }
.la-git-pull-request-closed:hover .la-git-pull-request-closed__cross-b, .la-git-pull-request-closed.la-on .la-git-pull-request-closed__cross-b { animation: la-git-pull-request-closed-strike-b 1.05s both; }
.la-git-pull-request-closed:hover .la-git-pull-request-closed__stump, .la-git-pull-request-closed.la-on .la-git-pull-request-closed__stump { animation: la-git-pull-request-closed-gone 1.05s both; }
.la-git-pull-request-closed:hover .la-git-pull-request-closed__fx-wire, .la-git-pull-request-closed.la-on .la-git-pull-request-closed__fx-wire { animation: la-git-pull-request-closed-wire 1.05s both; }
.la-git-pull-request-closed:hover .la-git-pull-request-closed__source, .la-git-pull-request-closed.la-on .la-git-pull-request-closed__source { animation: la-git-pull-request-closed-recoil 1.05s both; }
.la-git-pull-request-closed:hover .la-git-pull-request-closed__jolt, .la-git-pull-request-closed.la-on .la-git-pull-request-closed__jolt { animation: la-git-pull-request-closed-jolt 1.05s both; }
@keyframes la-git-pull-request-closed-strike-a {
  0% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.29% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  41.9% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  47.14%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@keyframes la-git-pull-request-closed-strike-b {
  0% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.29% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  54.29% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  59.52%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@keyframes la-git-pull-request-closed-gone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .95% { opacity: 0; animation-timing-function: steps(1, end); }
  76.19%, 100% { opacity: 1; }
}
@keyframes la-git-pull-request-closed-wire {
  0% { opacity: 0; stroke-dasharray: 3.38 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  .95% { opacity: 1; stroke-dasharray: 3.38 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  12.38% { opacity: 1; stroke-dasharray: 2 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  38.1% { opacity: 1; stroke-dasharray: 14.6 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  44.76% { opacity: 1; stroke-dasharray: 15.1 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  47.14% { opacity: 1; stroke-dasharray: 15.1 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.95% { opacity: 1; stroke-dasharray: 3.38 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  76.19%, 100% { opacity: 0; stroke-dasharray: 3.38 99; stroke-dashoffset: 0; }
}
@keyframes la-git-pull-request-closed-recoil {
  0%, .95% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  12.38% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24.76%, 47.62% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.24%, 59.52% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.9%, 100% { transform: none; }
}
@keyframes la-git-pull-request-closed-jolt {
  0%, 59.52% { transform: none; animation-timing-function: steps(1, end); }
  59.62% { transform: translate(-.9px, .9px); animation-timing-function: steps(1, end); }
  65.71% { transform: translate(-.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.9%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-git-pull-request-closed .la-git-pull-request-closed__cross-a, .la-git-pull-request-closed .la-git-pull-request-closed__cross-b, .la-git-pull-request-closed .la-git-pull-request-closed__stump, .la-git-pull-request-closed .la-git-pull-request-closed__fx-wire, .la-git-pull-request-closed .la-git-pull-request-closed__source, .la-git-pull-request-closed .la-git-pull-request-closed__jolt { animation: none !important; } }
`

export function GitPullRequestClosedIcon({ size = 24, animate, className, ...props }: GitPullRequestClosedIconProps) {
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
      className={`la-git-pull-request-closed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-git-pull-request-closed__jolt">
        <path className="la-git-pull-request-closed__cross-a" pathLength={1} d="m15.5 3.5 5 5" />
        <path className="la-git-pull-request-closed__cross-b" pathLength={1} d="m15.5 8.5 5-5" />
        <path d="M6 9v12" />
        <circle cx="6" cy="6" r="3" />
      </g>
      <path className="la-git-pull-request-closed__stump" d="M18 11.62V15" />
      <path className="la-git-pull-request-closed__fx-wire" d="M18 15V8a2 2 0 0 0-2-2H8" />
      <circle className="la-git-pull-request-closed__source" cx="18" cy="18" r="3" />
    </svg>
  )
}

export default GitPullRequestClosedIcon
