import { useId, type SVGProps } from 'react'

export interface GitGraphIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// History replayed: the newest commits are rolled back, the left one down its line into the one below it and the right
// one down its branch to the trunk; then the left commit climbs out again, and after it the right one runs off the trunk.
// The commits ride their lines with offset-path; a mask riding with them keeps the lines and the lower commit out of them.
const css = `
.la-git-graph .la-git-graph__left { offset-path: path('M5 6V18'); offset-rotate: 0deg; offset-anchor: 5px 6px; transform-box: view-box; transform-origin: 5px 6px; }
.la-git-graph .la-git-graph__right { offset-path: path('M19 6V9A9 9 0 0 1 15.005 16.48'); offset-rotate: 0deg; offset-anchor: 19px 6px; transform-box: view-box; transform-origin: 19px 6px; }
.la-git-graph:hover .la-git-graph__left, .la-git-graph.la-on .la-git-graph__left { animation: la-git-graph-climb 1.1s both; }
.la-git-graph:hover .la-git-graph__left-line, .la-git-graph.la-on .la-git-graph__left-line { animation: la-git-graph-grow-left 1.1s both; }
.la-git-graph:hover .la-git-graph__right, .la-git-graph.la-on .la-git-graph__right { animation: la-git-graph-sprout 1.1s both; }
.la-git-graph:hover .la-git-graph__right-line, .la-git-graph.la-on .la-git-graph__right-line { animation: la-git-graph-grow-right 1.1s both; }
@keyframes la-git-graph-climb {
  0% { offset-distance: 0px; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  28%, 38% { offset-distance: 12px; animation-timing-function: cubic-bezier(.35, .2, .35, 1); }
  66%, 100% { offset-distance: 0px; }
}
@keyframes la-git-graph-grow-left {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  28%, 38% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.999; animation-timing-function: cubic-bezier(.35, .2, .35, 1); }
  66%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-git-graph-sprout {
  0%, 6% { offset-distance: 0px; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  32%, 50% { offset-distance: 11.83px; animation-timing-function: cubic-bezier(.35, .2, .35, 1); }
  84%, 100% { offset-distance: 0px; }
}
@keyframes la-git-graph-grow-right {
  0%, 6% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  32%, 50% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.35, .2, .35, 1); }
  84%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-git-graph .la-git-graph__left, .la-git-graph .la-git-graph__left-line, .la-git-graph .la-git-graph__right, .la-git-graph .la-git-graph__right-line { animation: none !important; } }
`

export function GitGraphIcon({ size = 24, animate, className, ...props }: GitGraphIconProps) {
  const mask = `la-git-graph-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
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
      className={`la-git-graph${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-git-graph__left" cx="5" cy="6" r="2.9" fill="#000" stroke="none" />
          <circle className="la-git-graph__right" cx="19" cy="6" r="2.9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${mask})`}>
        <path className="la-git-graph__left-line" pathLength={1} d="M5 9v6" />
        <circle cx="5" cy="18" r="3" />
        <path d="M12 3v18" />
        <path className="la-git-graph__right-line" pathLength={1} d="M16 15.7A9 9 0 0 0 19 9" />
      </g>
      <circle className="la-git-graph__left" cx="5" cy="6" r="3" />
      <circle className="la-git-graph__right" cx="19" cy="6" r="3" />
    </svg>
  )
}

export default GitGraphIcon
