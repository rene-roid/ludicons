import { type SVGProps, useId } from 'react'

export interface GitMergeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Merged: the branch's commit fills up and its load drops down the line and round the bend into the merge commit,
// which swells up solid with it and gets its white check; then it goes back to size.
const css = `
.la-git-merge .la-git-merge__fx-load { opacity: 0; }
.la-git-merge .la-git-merge__fx-load { offset-path: path('M6 6V9A9 9 0 0 0 15 18H18'); offset-rotate: 0deg; }
.la-git-merge .la-git-merge__fx-solid { opacity: 0; }
.la-git-merge .la-git-merge__fx-tick { opacity: 0; }
.la-git-merge:hover .la-git-merge__fx-load, .la-git-merge.la-on .la-git-merge__fx-load { animation: la-git-merge-drop 1.1s both, la-git-merge-load-show 1.1s both; }
.la-git-merge:hover .la-git-merge__goal, .la-git-merge.la-on .la-git-merge__goal { animation: la-git-merge-swell 1.1s both; }
.la-git-merge:hover .la-git-merge__fx-solid, .la-git-merge.la-on .la-git-merge__fx-solid { animation: la-git-merge-solid 1.1s both, la-git-merge-solid-show 1.1s both; }
.la-git-merge:hover .la-git-merge__fx-tick, .la-git-merge.la-on .la-git-merge__fx-tick { animation: la-git-merge-fx-tick 1.1s both; }
@keyframes la-git-merge-drop {
  0% { offset-distance: 0%; r: .1px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.54% { offset-distance: 0%; r: 3.9px; animation-timing-function: linear; }
  16.15% { offset-distance: 0%; r: 3.9px; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  33.85%, 100% { offset-distance: 100%; r: 3.9px; }
}
@keyframes la-git-merge-load-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.38% { opacity: 1; animation-timing-function: steps(1, end); }
  34.62%, 100% { opacity: 0; }
}
@keyframes la-git-merge-swell {
  0% { r: 3px; animation-timing-function: steps(1, end); }
  32.31% { r: 3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.08% { r: 4.9px; animation-timing-function: linear; }
  75.38% { r: 4.9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { r: 3px; }
}
@keyframes la-git-merge-solid {
  0% { r: 3px; animation-timing-function: steps(1, end); }
  32.31% { r: 3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.08% { r: 4.9px; animation-timing-function: linear; }
  75.38% { r: 4.9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { r: 3px; animation-timing-function: linear; }
  90.1% { r: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.5%, 100% { r: 0.1px; }
}
@keyframes la-git-merge-solid-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  32.31% { opacity: 1; animation-timing-function: steps(1, end); }
  98.6%, 100% { opacity: 0; }
}
@keyframes la-git-merge-fx-tick {
  0% { opacity: 0; stroke-dasharray: 0.1 3; animation-timing-function: steps(1, end); }
  43.08% { opacity: 1; stroke-dasharray: 0.1 3; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  55.38%, 65% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76% { opacity: 1; stroke-dasharray: 0.05 3; animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; stroke-dasharray: 0.05 3; }
}
@media (prefers-reduced-motion: reduce) { .la-git-merge .la-git-merge__fx-load, .la-git-merge .la-git-merge__goal, .la-git-merge .la-git-merge__fx-solid, .la-git-merge .la-git-merge__fx-tick { animation: none !important; } }
`

export function GitMergeIcon({ size = 24, animate, className, ...props }: GitMergeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-git-merge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-git-merge-check-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path className="la-git-merge__fx-tick" stroke="#000" pathLength={1} d="m15.4 18.2 1.9 1.9 3.5-3.9" />
        </mask>
      </defs>
      <path d="M6 21V9a9 9 0 0 0 9 9" />
      <circle cx="6" cy="6" r="3" />
      <circle className="la-git-merge__goal" cx="18" cy="18" r="3" />
      <g mask={`url(#la-git-merge-check-${uid})`}>
        <circle className="la-git-merge__fx-solid" cx="18" cy="18" r="3" fill="currentColor" stroke="none" />
      </g>
      <circle className="la-git-merge__fx-load" r="3.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default GitMergeIcon
