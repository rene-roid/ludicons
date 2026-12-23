import type { SVGProps } from 'react'

export interface SquareKanbanPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Add a card: the plus winds back into its corner and jabs at the board, and a new card shoots out of its upright, runs
// under the last column and is pushed up into the middle one, jolting the columns up a pixel. The longer column holds a
// beat, then closes up again. The card and the longer column are stand-ins.
const css = `
.la-square-kanban-plus .la-square-kanban-plus__fx-card { opacity: 0; }
.la-square-kanban-plus .la-square-kanban-plus__fx-doing { opacity: 0; }
.la-square-kanban-plus:hover .la-square-kanban-plus__plus, .la-square-kanban-plus.la-on .la-square-kanban-plus__plus { animation: la-square-kanban-plus-jab 1.1s both; }
.la-square-kanban-plus:hover .la-square-kanban-plus__fx-card, .la-square-kanban-plus.la-on .la-square-kanban-plus__fx-card { animation: la-square-kanban-plus-card 1.1s both; }
.la-square-kanban-plus:hover .la-square-kanban-plus__lift, .la-square-kanban-plus.la-on .la-square-kanban-plus__lift { animation: la-square-kanban-plus-lift 1.1s both; }
.la-square-kanban-plus:hover .la-square-kanban-plus__columns, .la-square-kanban-plus.la-on .la-square-kanban-plus__columns { animation: la-square-kanban-plus-jolt 1.1s both; }
.la-square-kanban-plus:hover .la-square-kanban-plus__doing, .la-square-kanban-plus.la-on .la-square-kanban-plus__doing { animation: la-square-kanban-plus-doing 1.1s both; }
.la-square-kanban-plus:hover .la-square-kanban-plus__fx-doing, .la-square-kanban-plus.la-on .la-square-kanban-plus__fx-doing { animation: la-square-kanban-plus-grown 1.1s both; }
@keyframes la-square-kanban-plus-jab {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18%, 22% { transform: translate(1.2px, 1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30%, 40% { transform: translate(-1px, -1px); animation-timing-function: ease-in-out; }
  66%, 100% { transform: none; }
}
@keyframes la-square-kanban-plus-card {
  0%, 29.9% { opacity: 0; transform: translateX(5px); animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: translateX(5px); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  44%, 52.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  53%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-kanban-plus-lift {
  0%, 41% { transform: translateY(3.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53%, 100% { transform: none; }
}
@keyframes la-square-kanban-plus-jolt {
  0%, 52.9% { transform: none; animation-timing-function: steps(1, end); }
  53%, 59% { transform: translateY(-1px); animation-timing-function: steps(1, end); }
  59.1%, 100% { transform: none; }
}
@keyframes la-square-kanban-plus-doing {
  0%, 52.9% { opacity: 1; animation-timing-function: steps(1, end); }
  53%, 99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-square-kanban-plus-grown {
  0%, 52.9% { opacity: 0; stroke-dasharray: 7.6 30; animation-timing-function: steps(1, end); }
  53%, 68% { opacity: 1; stroke-dasharray: 7.6 30; animation-timing-function: ease-in-out; }
  90%, 99.9% { opacity: 1; stroke-dasharray: 4 30; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 4 30; }
}
@media (prefers-reduced-motion: reduce) { .la-square-kanban-plus .la-square-kanban-plus__plus, .la-square-kanban-plus .la-square-kanban-plus__fx-card, .la-square-kanban-plus .la-square-kanban-plus__lift, .la-square-kanban-plus .la-square-kanban-plus__columns, .la-square-kanban-plus .la-square-kanban-plus__doing, .la-square-kanban-plus .la-square-kanban-plus__fx-doing { animation: none !important; } }
`

export function SquareKanbanPlusIcon({ size = 24, animate, className, ...props }: SquareKanbanPlusIconProps) {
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
      className={`la-square-kanban-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12.354 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7.354" />
      <g className="la-square-kanban-plus__columns">
        <path d="M8 7v7" />
        <path className="la-square-kanban-plus__doing" d="M12 7v4" />
        <path className="la-square-kanban-plus__fx-doing" d="M12 7v7" />
        <path d="M16 7v4.536" />
      </g>
      <g className="la-square-kanban-plus__fx-card">
        <path className="la-square-kanban-plus__fx-card-body la-square-kanban-plus__lift" d="M12 10.5v3.5" />
      </g>
      <g className="la-square-kanban-plus__plus">
        <path d="M15 18h6" />
        <path d="M18 21v-6" />
      </g>
    </svg>
  )
}

export default SquareKanbanPlusIcon
