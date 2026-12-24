import { type SVGProps, useId } from 'react'

export interface GitCommitHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What is in this commit? It opens up on its line and shows the diff, a plus and then a minus, snaps shut again,
// solid for a moment: committed.
const css = `
.la-git-commit-horizontal .la-git-commit-horizontal__fx-plus { transform-box: view-box; transform-origin: 12px 9.2px; opacity: 0; }
.la-git-commit-horizontal .la-git-commit-horizontal__fx-minus { transform-box: view-box; transform-origin: 12px 15.8px; opacity: 0; }
.la-git-commit-horizontal .la-git-commit-horizontal__fx-core { opacity: 0; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__node, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__node { animation: la-git-commit-horizontal-open 1.25s both; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__room, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__room { animation: la-git-commit-horizontal-room 1.25s both; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__fx-plus, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__fx-plus { animation: la-git-commit-horizontal-plus 1.25s both; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__fx-minus, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__fx-minus { animation: la-git-commit-horizontal-minus 1.25s both; }
.la-git-commit-horizontal:hover .la-git-commit-horizontal__fx-core, .la-git-commit-horizontal.la-on .la-git-commit-horizontal__fx-core { animation: la-git-commit-horizontal-core 1.25s both; }
@keyframes la-git-commit-horizontal-open {
  0% { r: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.4% { r: 2.6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.6% { r: 8.7px; animation-timing-function: linear; }
  63.2% { r: 8.7px; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  73.6%, 100% { r: 3px; }
}
@keyframes la-git-commit-horizontal-room {
  0% { r: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.4% { r: 3.6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.6% { r: 9.7px; animation-timing-function: linear; }
  63.2% { r: 9.7px; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  73.6%, 100% { r: 4px; }
}
@keyframes la-git-commit-horizontal-plus {
  0% { opacity: 0; transform: scale(0.4); animation-timing-function: steps(1, end); }
  16.8% { opacity: 1; transform: scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.4% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { opacity: 0; transform: scale(0.4); }
}
@keyframes la-git-commit-horizontal-minus {
  0% { opacity: 0; transform: scale(0.3); animation-timing-function: steps(1, end); }
  34.4% { opacity: 1; transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { opacity: 0; transform: scale(0.3); }
}
@keyframes la-git-commit-horizontal-core {
  0% { opacity: 0; r: 3px; animation-timing-function: steps(1, end); }
  69.6% { opacity: 1; r: 3px; animation-timing-function: linear; }
  83.2% { opacity: 1; r: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.2% { opacity: 1; r: .1px; animation-timing-function: steps(1, end); }
  95.28%, 100% { opacity: 0; r: 3px; }
}
@media (prefers-reduced-motion: reduce) { .la-git-commit-horizontal .la-git-commit-horizontal__node, .la-git-commit-horizontal .la-git-commit-horizontal__room, .la-git-commit-horizontal .la-git-commit-horizontal__fx-plus, .la-git-commit-horizontal .la-git-commit-horizontal__fx-minus, .la-git-commit-horizontal .la-git-commit-horizontal__fx-core { animation: none !important; } }
`

export function GitCommitHorizontalIcon({ size = 24, animate, className, ...props }: GitCommitHorizontalIconProps) {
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
      className={`la-git-commit-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-git-commit-horizontal-line-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle className="la-git-commit-horizontal__room" cx="12" cy="12" r="3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-git-commit-horizontal-line-${uid})`}>
        <line x1="3" x2="9" y1="12" y2="12" />
        <line x1="15" x2="21" y1="12" y2="12" />
      </g>
      <circle className="la-git-commit-horizontal__node" cx="12" cy="12" r="3" />
      <circle className="la-git-commit-horizontal__fx-core" cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
      <path className="la-git-commit-horizontal__fx-plus" d="M9.6 9.2h4.8M12 6.8v4.8" />
      <path className="la-git-commit-horizontal__fx-minus" d="M9.6 15.8h4.8" />
    </svg>
  )
}

export default GitCommitHorizontalIcon
