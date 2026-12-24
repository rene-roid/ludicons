import type { SVGProps } from 'react'

export interface SquareKanbanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A task gets done: the last card of the first column drops out, is carried under the middle column and pushed up into it, waits
// there, then goes on to the last one, and a big tick is flicked in under it all: done. The tick goes, and a new card fills the
// first column. The card is a stand-in; the columns are shortened with dashes and take over where it docks.
const css = `
.la-square-kanban .la-square-kanban__fx-card, .la-square-kanban .la-square-kanban__fx-tick { opacity: 0; }
.la-square-kanban:hover .la-square-kanban__todo, .la-square-kanban.la-on .la-square-kanban__todo { animation: la-square-kanban-todo 1.3s both; }
.la-square-kanban:hover .la-square-kanban__done, .la-square-kanban.la-on .la-square-kanban__done { animation: la-square-kanban-done 1.3s both; }
.la-square-kanban:hover .la-square-kanban__fx-card, .la-square-kanban.la-on .la-square-kanban__fx-card { animation: la-square-kanban-card 1.3s both; }
.la-square-kanban:hover .la-square-kanban__lift, .la-square-kanban.la-on .la-square-kanban__lift { animation: la-square-kanban-lift 1.3s both; }
.la-square-kanban:hover .la-square-kanban__fx-tick, .la-square-kanban.la-on .la-square-kanban__fx-tick { animation: la-square-kanban-tick 1.3s both; }
@keyframes la-square-kanban-todo {
  0% { stroke-dasharray: 7.6 30; animation-timing-function: steps(1, end); }
  4.62% { stroke-dasharray: 4 30; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 80% { stroke-dasharray: 1 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.85%, 100% { stroke-dasharray: 7.6 30; }
}
@keyframes la-square-kanban-done {
  0% { stroke-dasharray: 9.6 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { stroke-dasharray: 3 30; animation-timing-function: steps(1, end); }
  53.85%, 100% { stroke-dasharray: 9.6 30; }
}
@keyframes la-square-kanban-card {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4.62%, 8.46% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.31%, 32.31% { opacity: 1; transform: translateX(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.69% { opacity: 1; transform: translateX(8px); animation-timing-function: steps(1, end); }
  53.85%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-kanban-lift {
  0%, 4.62% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.08%, 19.23% { transform: translateY(3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.92%, 29.23% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.69%, 44.62% { transform: translateY(3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.85% { transform: translateY(2px); animation-timing-function: steps(1, end); }
  53.92%, 100% { transform: none; }
}
@keyframes la-square-kanban-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  56.92% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.38%, 77.69% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.85% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  83.92%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; }
}
@media (prefers-reduced-motion: reduce) { .la-square-kanban .la-square-kanban__todo, .la-square-kanban .la-square-kanban__done, .la-square-kanban .la-square-kanban__fx-card, .la-square-kanban .la-square-kanban__lift, .la-square-kanban .la-square-kanban__fx-tick { animation: none !important; } }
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
      <path className="la-square-kanban__fx-tick" pathLength={1} d="m6.6 15.4 2 2 4-4" />
    </svg>
  )
}

export default SquareKanbanIcon
