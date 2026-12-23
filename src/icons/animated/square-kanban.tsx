import type { SVGProps } from 'react'

export interface SquareKanbanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A card moves across the board: the done column clears a space, the card at the end of the first column drops out of it,
// is carried under the middle column and pushed up into it, waits there, then goes on to the last one. A new card then
// fills the first column. The card is a stand-in; the columns are shortened with dashes and take over where it docks.
// Its sideways and up-down moves overlap, so it swings under the column ends in one curve and never brushes them.
const css = `
.la-square-kanban .la-square-kanban__fx-card { opacity: 0; }
.la-square-kanban:hover .la-square-kanban__todo, .la-square-kanban.la-on .la-square-kanban__todo { animation: la-square-kanban-todo 1.2s both; }
.la-square-kanban:hover .la-square-kanban__done, .la-square-kanban.la-on .la-square-kanban__done { animation: la-square-kanban-done 1.2s both; }
.la-square-kanban:hover .la-square-kanban__fx-card, .la-square-kanban.la-on .la-square-kanban__fx-card { animation: la-square-kanban-card 1.2s both; }
.la-square-kanban:hover .la-square-kanban__lift, .la-square-kanban.la-on .la-square-kanban__lift { animation: la-square-kanban-lift 1.2s both; }
@keyframes la-square-kanban-todo {
  0%, 4.9% { stroke-dasharray: 7.6 30; animation-timing-function: steps(1, end); }
  5% { stroke-dasharray: 4 30; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 66% { stroke-dasharray: 1 30; animation-timing-function: ease-in-out; }
  90%, 100% { stroke-dasharray: 7.6 30; }
}
@keyframes la-square-kanban-done {
  0% { stroke-dasharray: 9.6 30; animation-timing-function: ease-in-out; }
  13%, 66.9% { stroke-dasharray: 3 30; animation-timing-function: steps(1, end); }
  67%, 100% { stroke-dasharray: 9.6 30; }
}
@keyframes la-square-kanban-card {
  0%, 4.9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5%, 11% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  28%, 42% { opacity: 1; transform: translateX(4px); animation-timing-function: ease-in-out; }
  61%, 66.9% { opacity: 1; transform: translateX(8px); animation-timing-function: steps(1, end); }
  67%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-kanban-lift {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15%, 24% { transform: translateY(3.2px); animation-timing-function: ease-in-out; }
  33%, 38% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47%, 58% { transform: translateY(3.2px); animation-timing-function: ease-in-out; }
  67% { transform: translateY(2px); animation-timing-function: steps(1, end); }
  67.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-kanban .la-square-kanban__todo, .la-square-kanban .la-square-kanban__done, .la-square-kanban .la-square-kanban__fx-card, .la-square-kanban .la-square-kanban__lift { animation: none !important; } }
`

export function SquareKanbanIcon({ size = 24, animate, className, ...props }: SquareKanbanIconProps) {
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
      className={`la-square-kanban${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-kanban__todo" d="M8 7v7" />
      <path d="M12 7v4" />
      <path className="la-square-kanban__done" d="M16 7v9" />
      <g className="la-square-kanban__fx-card">
        <path className="la-square-kanban__fx-card-body la-square-kanban__lift" d="M8 10.5v3.5" />
      </g>
    </svg>
  )
}

export default SquareKanbanIcon
