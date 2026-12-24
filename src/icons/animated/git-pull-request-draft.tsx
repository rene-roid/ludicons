import type { SVGProps } from 'react'

export interface GitPullRequestDraftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Still a draft, sent over bit by bit: the dots climb out of the commit, go round the corner and drop into the base
// branch's commit one after the other, and each one fills it up a little more, until it is full; the last two dots stay where
// they are, since the draft is not a request yet, and the commit runs empty again.
const css = `
.la-git-pull-request-draft .la-git-pull-request-draft__fx-first, .la-git-pull-request-draft .la-git-pull-request-draft__fx-last, .la-git-pull-request-draft .la-git-pull-request-draft__fx-fill { opacity: 0; }
.la-git-pull-request-draft:hover .la-git-pull-request-draft__base, .la-git-pull-request-draft.la-on .la-git-pull-request-draft__base { animation: la-git-pull-request-draft-knock 1.15s both; }
.la-git-pull-request-draft:hover .la-git-pull-request-draft__dots, .la-git-pull-request-draft.la-on .la-git-pull-request-draft__dots { animation: la-git-pull-request-draft-gone 1.15s both; }
.la-git-pull-request-draft:hover .la-git-pull-request-draft__fx-first, .la-git-pull-request-draft.la-on .la-git-pull-request-draft__fx-first { animation: la-git-pull-request-draft-march 1.15s both; }
.la-git-pull-request-draft:hover .la-git-pull-request-draft__fx-last, .la-git-pull-request-draft.la-on .la-git-pull-request-draft__fx-last { animation: la-git-pull-request-draft-follow 1.15s both; }
.la-git-pull-request-draft:hover .la-git-pull-request-draft__fx-fill, .la-git-pull-request-draft.la-on .la-git-pull-request-draft__fx-fill { animation: la-git-pull-request-draft-fill 1.15s both; }
@keyframes la-git-pull-request-draft-gone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .87% { opacity: 0; animation-timing-function: steps(1, end); }
  86.96%, 100% { opacity: 1; }
}
@keyframes la-git-pull-request-draft-march {
  0% { opacity: 0; stroke-dasharray: .99 4.01 .99 4.01 .99 4.01 .99 99; stroke-width: 2px; stroke-dashoffset: 6; animation-timing-function: steps(1, end); }
  .87% { opacity: 1; stroke-dasharray: .99 4.01 .99 4.01 .99 4.01 .99 99; stroke-width: 2px; stroke-dashoffset: 6; animation-timing-function: cubic-bezier(.5, .25, .75, .75); }
  20% { opacity: 1; stroke-dasharray: .99 4.01 .99 4.01 .99 4.01 .99 99; stroke-width: 3.6px; stroke-dashoffset: .95; animation-timing-function: linear; }
  66.09% { opacity: 1; stroke-dasharray: .99 4.01 .99 4.01 .99 4.01 .99 99; stroke-width: 3.6px; stroke-dashoffset: -20; animation-timing-function: steps(1, end); }
  66.96%, 100% { opacity: 0; stroke-dasharray: .99 4.01 .99 4.01 .99 4.01 .99 99; stroke-width: 3.6px; stroke-dashoffset: -20; }
}
@keyframes la-git-pull-request-draft-follow {
  0% { opacity: 0; stroke-dasharray: .99 4.01 .99 99; stroke-width: 2px; stroke-dashoffset: 16; animation-timing-function: steps(1, end); }
  .87% { opacity: 1; stroke-dasharray: .99 4.01 .99 99; stroke-width: 2px; stroke-dashoffset: 16; animation-timing-function: cubic-bezier(.5, .25, .75, .75); }
  20% { opacity: 1; stroke-dasharray: .99 4.01 .99 99; stroke-width: 3.6px; stroke-dashoffset: 10.95; animation-timing-function: linear; }
  44.17% { opacity: 1; stroke-dasharray: .99 4.01 .99 99; stroke-width: 3.6px; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.25, .5, .5, 1); }
  61.74% { opacity: 1; stroke-dasharray: .99 4.01 .99 99; stroke-width: 2px; stroke-dashoffset: -4; animation-timing-function: steps(1, end); }
  86.96%, 100% { opacity: 0; stroke-dasharray: .99 4.01 .99 99; stroke-width: 2px; stroke-dashoffset: -4; }
}
@keyframes la-git-pull-request-draft-fill {
  0% { opacity: 0; r: .5px; animation-timing-function: steps(1, end); }
  31.3% { opacity: 1; r: .5px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.52%, 42.17% { opacity: 1; r: 1.1px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.39%, 53.22% { opacity: 1; r: 1.6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.26%, 64.17% { opacity: 1; r: 2.2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.57% { opacity: 1; r: 4.4px; animation-timing-function: linear; }
  83.48% { opacity: 1; r: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65% { opacity: 1; r: .3px; animation-timing-function: steps(1, end); }
  95.74%, 100% { opacity: 0; r: .3px; }
}
@keyframes la-git-pull-request-draft-knock {
  0%, 31.3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { transform: translateX(-1px); animation-timing-function: ease-in-out; }
  41%, 42.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translateX(-1px); animation-timing-function: ease-in-out; }
  52%, 53.22% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { transform: translateX(-1px); animation-timing-function: ease-in-out; }
  63%, 64.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 74% { transform: translateX(-1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-git-pull-request-draft .la-git-pull-request-draft__base, .la-git-pull-request-draft .la-git-pull-request-draft__dots, .la-git-pull-request-draft .la-git-pull-request-draft__fx-first, .la-git-pull-request-draft .la-git-pull-request-draft__fx-last, .la-git-pull-request-draft .la-git-pull-request-draft__fx-fill { animation: none !important; } }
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
      <g className="la-git-pull-request-draft__dots">
        <path d="M18 6V5" />
        <path d="M18 11v-1" />
      </g>
      <path className="la-git-pull-request-draft__fx-first" d="M18 15V5L6 6" />
      <path className="la-git-pull-request-draft__fx-last" d="M18 15V5L6 6" />
      <g className="la-git-pull-request-draft__base">
        <circle cx="6" cy="6" r="3" />
        <circle className="la-git-pull-request-draft__fx-fill" cx="6" cy="6" r="4" fill="currentColor" stroke="none" />
        <line x1="6" x2="6" y1="9" y2="21" />
      </g>
    </svg>
  )
}

export default GitPullRequestDraftIcon
