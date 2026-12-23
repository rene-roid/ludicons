import type { SVGProps } from 'react'

export interface SquareDashedKanbanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A card moves across the board (square-kanban's move, on a dashed board): the done column clears a space, the card at the end of the first column drops out of it,
// is carried under the middle column and pushed up into it, waits there, then goes on to the last one. A new card then
// fills the first column. The card is a stand-in; the columns are shortened with dashes and take over where it docks.
// Its sideways and up-down moves overlap, so it swings under the column ends in one curve and never brushes them.
const css = `
.la-square-dashed-kanban .la-square-dashed-kanban__fx-card { opacity: 0; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__todo, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__todo { animation: la-square-dashed-kanban-todo 1.2s both; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__done, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__done { animation: la-square-dashed-kanban-done 1.2s both; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__fx-card, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__fx-card { animation: la-square-dashed-kanban-card 1.2s both; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__lift, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__lift { animation: la-square-dashed-kanban-lift 1.2s both; }
@keyframes la-square-dashed-kanban-todo {
  0%, 4.9% { stroke-dasharray: 7.6 30; animation-timing-function: steps(1, end); }
  5% { stroke-dasharray: 4 30; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 66% { stroke-dasharray: 1 30; animation-timing-function: ease-in-out; }
  90%, 100% { stroke-dasharray: 7.6 30; }
}
@keyframes la-square-dashed-kanban-done {
  0% { stroke-dasharray: 9.6 30; animation-timing-function: ease-in-out; }
  13%, 66.9% { stroke-dasharray: 3 30; animation-timing-function: steps(1, end); }
  67%, 100% { stroke-dasharray: 9.6 30; }
}
@keyframes la-square-dashed-kanban-card {
  0%, 4.9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5%, 11% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  28%, 42% { opacity: 1; transform: translateX(4px); animation-timing-function: ease-in-out; }
  61%, 66.9% { opacity: 1; transform: translateX(8px); animation-timing-function: steps(1, end); }
  67%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-dashed-kanban-lift {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15%, 24% { transform: translateY(3.2px); animation-timing-function: ease-in-out; }
  33%, 38% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47%, 58% { transform: translateY(3.2px); animation-timing-function: ease-in-out; }
  67% { transform: translateY(2px); animation-timing-function: steps(1, end); }
  67.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-kanban .la-square-dashed-kanban__todo, .la-square-dashed-kanban .la-square-dashed-kanban__done, .la-square-dashed-kanban .la-square-dashed-kanban__fx-card, .la-square-dashed-kanban .la-square-dashed-kanban__lift { animation: none !important; } }
`

export function SquareDashedKanbanIcon({ size = 24, animate, className, ...props }: SquareDashedKanbanIconProps) {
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
      <path className="la-square-dashed-kanban__todo" d="M8 7v7" />
      <path d="M12 7v4" />
      <path className="la-square-dashed-kanban__done" d="M16 7v9" />
      <g className="la-square-dashed-kanban__fx-card">
        <path className="la-square-dashed-kanban__fx-card-body la-square-dashed-kanban__lift" d="M8 10.5v3.5" />
      </g>
    </svg>
  )
}

export default SquareDashedKanbanIcon
