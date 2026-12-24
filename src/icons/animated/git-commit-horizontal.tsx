import { type SVGProps, useId } from 'react'

export interface GitCommitHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A new commit: the history moves on along its line. The old commit is pushed left and off the end, a new one comes
// in from the right, solid, and stops in the middle; then it opens into the ring.
// Both are discs riding on one unbroken line, and holes in a mask riding with them make them rings.
const css = `
.la-git-commit-horizontal .la-git-commit-horizontal__fx-line, .la-git-commit-horizontal .la-git-commit-horizontal__fx-old, .la-git-commit-horizontal .la-git-commit-horizontal__fx-new { opacity: 0; }
.la-git-commit-horizontal .la-git-commit-horizontal__fx-old, .la-git-commit-horizontal .la-git-commit-horizontal__fx-new, .la-git-commit-horizontal .la-git-commit-horizontal__old-hole, .la-git-commit-horizontal .la-git-commit-horizontal__new-hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__rest, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__rest { animation: la-git-commit-horizontal-rest 1s steps(1, end) both; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__fx-line, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__fx-line { animation: la-git-commit-horizontal-history 1s steps(1, end) both; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__go-old, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__go-old { animation: la-git-commit-horizontal-go-old 1s both; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__go-new, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__go-new { animation: la-git-commit-horizontal-go-new 1s both; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__fx-old, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__fx-old { animation: la-git-commit-horizontal-old 1s both, la-git-commit-horizontal-history 1s steps(1, end) both; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__fx-new, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__fx-new { animation: la-git-commit-horizontal-new 1s both, la-git-commit-horizontal-history 1s steps(1, end) both; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__old-hole, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__old-hole { animation: la-git-commit-horizontal-old-hole 1s both; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__new-hole, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__new-hole { animation: la-git-commit-horizontal-new-hole 1s both; }
@keyframes la-git-commit-horizontal-rest {
  0% { opacity: 1; }
  .1% { opacity: 0; }
  95%, 100% { opacity: 1; }
}
@keyframes la-git-commit-horizontal-history {
  0% { opacity: 0; }
  .1% { opacity: 1; }
  95%, 100% { opacity: 0; }
}
@keyframes la-git-commit-horizontal-go-old {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62%, 95% { transform: translateX(-9px); animation-timing-function: steps(1, end); }
  95.1%, 100% { transform: none; }
}
@keyframes la-git-commit-horizontal-go-new {
  0%, 6% { transform: translateX(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-git-commit-horizontal-old {
  0%, 25% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44%, 95% { transform: scale(.2); animation-timing-function: steps(1, end); }
  95.1%, 100% { transform: none; }
}
@keyframes la-git-commit-horizontal-new {
  0%, 12% { transform: scale(.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32%, 100% { transform: none; }
}
@keyframes la-git-commit-horizontal-old-hole {
  0%, 25% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 95% { transform: scale(0); animation-timing-function: steps(1, end); }
  95.1%, 100% { transform: none; }
}
@keyframes la-git-commit-horizontal-new-hole {
  0%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-git-commit-horizontal .la-git-commit-horizontal__rest, .la-git-commit-horizontal .la-git-commit-horizontal__fx-line, .la-git-commit-horizontal .la-git-commit-horizontal__go-old, .la-git-commit-horizontal .la-git-commit-horizontal__go-new, .la-git-commit-horizontal .la-git-commit-horizontal__fx-old, .la-git-commit-horizontal .la-git-commit-horizontal__fx-new, .la-git-commit-horizontal .la-git-commit-horizontal__old-hole, .la-git-commit-horizontal .la-git-commit-horizontal__new-hole { animation: none !important; } }
`

export function GitCommitHorizontalIcon({ size = 24, animate, className, ...props }: GitCommitHorizontalIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
        <mask id={`la-git-commit-horizontal-holes-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-git-commit-horizontal__go-old">
            <circle className="la-git-commit-horizontal__old-hole" cx="12" cy="12" r="2" fill="#000" stroke="none" />
          </g>
          <circle className="la-git-commit-horizontal__new-hole" cx="12" cy="12" r="2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-git-commit-horizontal__rest">
        <circle cx="12" cy="12" r="3" />
        <line x1="3" x2="9" y1="12" y2="12" />
        <line x1="15" x2="21" y1="12" y2="12" />
      </g>
      <g mask={`url(#la-git-commit-horizontal-holes-${id})`}>
        <path className="la-git-commit-horizontal__fx-line" d="M3 12h18" />
        <g className="la-git-commit-horizontal__go-old">
          <circle className="la-git-commit-horizontal__fx-old" cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
        </g>
        <g className="la-git-commit-horizontal__go-new">
          <circle className="la-git-commit-horizontal__fx-new" cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default GitCommitHorizontalIcon
