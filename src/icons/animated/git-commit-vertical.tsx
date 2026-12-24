import { type SVGProps, useId } from 'react'

export interface GitCommitVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What is in this commit? It opens up on its line and shows the diff, a plus and then a minus, snaps shut again,
// solid for a moment: committed.
const css = `
.la-git-commit-vertical .la-git-commit-vertical__fx-plus { transform-box: view-box; transform-origin: 8.3px 12px; opacity: 0; }
.la-git-commit-vertical .la-git-commit-vertical__fx-minus { transform-box: view-box; transform-origin: 15.8px 12px; opacity: 0; }
.la-git-commit-vertical .la-git-commit-vertical__fx-core { opacity: 0; }
.la-git-commit-vertical:hover .la-git-commit-vertical__node, .la-git-commit-vertical.la-on .la-git-commit-vertical__node { animation: la-git-commit-vertical-open 1.25s both; }
.la-git-commit-vertical:hover .la-git-commit-vertical__room, .la-git-commit-vertical.la-on .la-git-commit-vertical__room { animation: la-git-commit-vertical-room 1.25s both; }
.la-git-commit-vertical:hover .la-git-commit-vertical__fx-plus, .la-git-commit-vertical.la-on .la-git-commit-vertical__fx-plus { animation: la-git-commit-vertical-plus 1.25s both; }
.la-git-commit-vertical:hover .la-git-commit-vertical__fx-minus, .la-git-commit-vertical.la-on .la-git-commit-vertical__fx-minus { animation: la-git-commit-vertical-minus 1.25s both; }
.la-git-commit-vertical:hover .la-git-commit-vertical__fx-core, .la-git-commit-vertical.la-on .la-git-commit-vertical__fx-core { animation: la-git-commit-vertical-core 1.25s both; }
@keyframes la-git-commit-vertical-open {
  0% { r: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.4% { r: 2.6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.6% { r: 8.7px; animation-timing-function: linear; }
  63.2% { r: 8.7px; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  73.6%, 100% { r: 3px; }
}
@keyframes la-git-commit-vertical-room {
  0% { r: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.4% { r: 3.6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.6% { r: 9.7px; animation-timing-function: linear; }
  63.2% { r: 9.7px; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  73.6%, 100% { r: 4px; }
}
@keyframes la-git-commit-vertical-plus {
  0% { opacity: 0; transform: scale(0.4); animation-timing-function: steps(1, end); }
  16.8% { opacity: 1; transform: scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.4% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { opacity: 0; transform: scale(0.4); }
}
@keyframes la-git-commit-vertical-minus {
  0% { opacity: 0; transform: scale(0.3); animation-timing-function: steps(1, end); }
  34.4% { opacity: 1; transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { opacity: 0; transform: scale(0.3); }
}
@keyframes la-git-commit-vertical-core {
  0% { opacity: 0; r: 3px; animation-timing-function: steps(1, end); }
  69.6% { opacity: 1; r: 3px; animation-timing-function: linear; }
  83.2% { opacity: 1; r: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.2% { opacity: 1; r: .1px; animation-timing-function: steps(1, end); }
  95.28%, 100% { opacity: 0; r: 3px; }
}
@media (prefers-reduced-motion: reduce) { .la-git-commit-vertical .la-git-commit-vertical__node, .la-git-commit-vertical .la-git-commit-vertical__room, .la-git-commit-vertical .la-git-commit-vertical__fx-plus, .la-git-commit-vertical .la-git-commit-vertical__fx-minus, .la-git-commit-vertical .la-git-commit-vertical__fx-core { animation: none !important; } }
`

export function GitCommitVerticalIcon({ size = 24, animate, className, ...props }: GitCommitVerticalIconProps) {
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
      className={`la-git-commit-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-git-commit-vertical-line-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle className="la-git-commit-vertical__room" cx="12" cy="12" r="3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-git-commit-vertical-line-${uid})`}>
        <path d="M12 3v6" />
        <path d="M12 15v6" />
      </g>
      <circle className="la-git-commit-vertical__node" cx="12" cy="12" r="3" />
      <circle className="la-git-commit-vertical__fx-core" cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
      <path className="la-git-commit-vertical__fx-plus" d="M6.3 12h4M8.3 10v4" />
      <path className="la-git-commit-vertical__fx-minus" d="M13.8 12h4" />
    </svg>
  )
}

export default GitCommitVerticalIcon
