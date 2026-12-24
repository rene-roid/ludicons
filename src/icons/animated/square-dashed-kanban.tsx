import { type SVGProps, useId } from 'react'

export interface SquareDashedKanbanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A task gets done (square-kanban's story, on a dashed board): the last card of the first column drops out, is carried
// under the middle column and pushed up into it, waits there, then goes on to the last one; a big tick is flicked in
// under it all and from it the whole board floods solid, the ink closing the gaps in its outline, columns and tick in
// white: done. The ink clears from the middle and a new card fills the first column. The card is a stand-in; the columns
// are shortened with dashes and take over where it docks.
const css = `
.la-square-dashed-kanban .la-square-dashed-kanban__fx-card, .la-square-dashed-kanban .la-square-dashed-kanban__fx-tick, .la-square-dashed-kanban .la-square-dashed-kanban__fx-cut { opacity: 0; }
.la-square-dashed-kanban .la-square-dashed-kanban__fx-ink { transform: scale(0); transform-box: view-box; transform-origin: 8.6px 17px; }
.la-square-dashed-kanban .la-square-dashed-kanban__fx-hole { transform: scale(0); transform-box: view-box; transform-origin: 12px 12px; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__todo, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__todo { animation: la-square-dashed-kanban-todo 1.45s both; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__done, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__done { animation: la-square-dashed-kanban-done 1.45s both; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__fx-card, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__fx-card { animation: la-square-dashed-kanban-show-card 1.45s both; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__lift, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__lift { animation: la-square-dashed-kanban-lift 1.45s both; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__fx-tick, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__fx-tick { animation: la-square-dashed-kanban-show-tick 1.45s both; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__fx-cut, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__fx-cut { animation: la-square-dashed-kanban-show-cut 1.45s both; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__fx-ink, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__fx-ink { animation: la-square-dashed-kanban-show-ink 1.45s both; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__fx-hole, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__fx-hole { animation: la-square-dashed-kanban-show-hole 1.45s both; }
@keyframes la-square-dashed-kanban-todo {
  0% { stroke-dasharray: 7.6 30; animation-timing-function: steps(1, end); }
  4.14% { stroke-dasharray: 4 30; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.76%, 77.93% { stroke-dasharray: 1 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.72%, 100% { stroke-dasharray: 7.6 30; }
}
@keyframes la-square-dashed-kanban-done {
  0% { stroke-dasharray: 9.6 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.76% { stroke-dasharray: 3 30; animation-timing-function: steps(1, end); }
  48.28%, 100% { stroke-dasharray: 9.6 30; }
}
@keyframes la-square-dashed-kanban-show-card {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4.14%, 7.59% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 28.97% { opacity: 1; transform: translateX(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.76% { opacity: 1; transform: translateX(8px); animation-timing-function: steps(1, end); }
  48.28%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-dashed-kanban-lift {
  0%, 4.14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.72%, 17.24% { transform: translateY(3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.14%, 26.21% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.79%, 40% { transform: translateY(3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.28% { transform: translateY(2px); animation-timing-function: steps(1, end); }
  48.34%, 100% { transform: none; }
}
@keyframes la-square-dashed-kanban-show-tick {
  0% { opacity: 0; stroke-dasharray: .1 2.1; animation-timing-function: steps(1, end); }
  50.69% { opacity: 1; stroke-dasharray: .1 2.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.24% { opacity: 1; stroke-dasharray: 1.05 2.1; animation-timing-function: steps(1, end); }
  75.86%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; }
}
@keyframes la-square-dashed-kanban-show-cut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50.69% { opacity: 1; animation-timing-function: steps(1, end); }
  88.97%, 100% { opacity: 0; }
}
@keyframes la-square-dashed-kanban-show-ink {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  55.17% { transform: scale(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.14% { transform: none; animation-timing-function: steps(1, end); }
  89.66%, 100% { transform: scale(0); }
}
@keyframes la-square-dashed-kanban-show-hole {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  75.86% { transform: scale(.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.97% { transform: none; animation-timing-function: steps(1, end); }
  90.34%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-kanban .la-square-dashed-kanban__todo, .la-square-dashed-kanban .la-square-dashed-kanban__done, .la-square-dashed-kanban .la-square-dashed-kanban__fx-card, .la-square-dashed-kanban .la-square-dashed-kanban__lift, .la-square-dashed-kanban .la-square-dashed-kanban__fx-tick, .la-square-dashed-kanban .la-square-dashed-kanban__fx-cut, .la-square-dashed-kanban .la-square-dashed-kanban__fx-ink, .la-square-dashed-kanban .la-square-dashed-kanban__fx-hole { animation: none !important; } }
`

export function SquareDashedKanbanIcon({ size = 24, animate, className, ...props }: SquareDashedKanbanIconProps) {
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
      className={`la-square-dashed-kanban${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-square-dashed-kanban-board-${uid}`}>
          <rect x="2" y="2" width="20" height="20" rx="3" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-square-dashed-kanban-dry-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-square-dashed-kanban__fx-ink" cx="8.6" cy="17" r="20" fill="#000" stroke="none" />
          <rect className="la-square-dashed-kanban__fx-hole" x="2" y="2" width="20" height="20" rx="3" fill="#fff" stroke="none" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-square-dashed-kanban-wet-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <rect className="la-square-dashed-kanban__fx-hole" x="2" y="2" width="20" height="20" rx="3" fill="#000" stroke="none" />
          <g stroke="#000">
            <path className="la-square-dashed-kanban__todo" d="M8 7v7" />
            <path d="M12 7v4" />
            <path className="la-square-dashed-kanban__done" d="M16 7v9" />
            <path className="la-square-dashed-kanban__fx-cut" d="m6.6 15.4 2 2 4-4" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-square-dashed-kanban-dry-${uid})`}>
        <path className="la-square-dashed-kanban__todo" d="M8 7v7" />
        <path d="M12 7v4" />
        <path className="la-square-dashed-kanban__done" d="M16 7v9" />
        <path className="la-square-dashed-kanban__fx-tick" pathLength={1} d="m6.6 15.4 2 2 4-4" />
      </g>
      <g mask={`url(#la-square-dashed-kanban-wet-${uid})`}>
        <g clipPath={`url(#la-square-dashed-kanban-board-${uid})`}>
          <circle className="la-square-dashed-kanban__fx-ink" cx="8.6" cy="17" r="20" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M5 3a2 2 0 0 0-2 2" />
      <path d="M9 3h1" />
      <path d="M14 3h1" />
      <path d="M19 3a2 2 0 0 1 2 2" />
      <path d="M21 9v1" />
      <path d="M21 14v1" />
      <path d="M21 19a2 2 0 0 1-2 2" />
      <path d="M14 21h1" />
      <path d="M9 21h1" />
      <path d="M5 21a2 2 0 0 1-2-2" />
      <path d="M3 14v1" />
      <path d="M3 9v1" />
      <g className="la-square-dashed-kanban__fx-card">
        <path className="la-square-dashed-kanban__fx-card-body la-square-dashed-kanban__lift" d="M8 10.5v3.5" />
      </g>
    </svg>
  )
}

export default SquareDashedKanbanIcon
