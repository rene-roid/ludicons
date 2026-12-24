import type { SVGProps } from 'react'

export interface SquareDashedKanbanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A task gets done (square-kanban's story, on a dashed board): the last card of the first column drops out, is carried under the middle column and pushed up into it, waits
// there, then goes on to the last one, and a big tick is flicked in under it all: done. The tick goes, and a new card fills the
// first column. The card is a stand-in; the columns are shortened with dashes and take over where it docks.
const css = `
.la-square-dashed-kanban .la-square-dashed-kanban__fx-card, .la-square-dashed-kanban .la-square-dashed-kanban__fx-tick { opacity: 0; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__todo, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__todo { animation: la-square-dashed-kanban-todo 1.3s both; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__done, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__done { animation: la-square-dashed-kanban-done 1.3s both; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__fx-card, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__fx-card { animation: la-square-dashed-kanban-card 1.3s both; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__lift, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__lift { animation: la-square-dashed-kanban-lift 1.3s both; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__fx-tick, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__fx-tick { animation: la-square-dashed-kanban-tick 1.3s both; }
@keyframes la-square-dashed-kanban-todo {
  0% { stroke-dasharray: 7.6 30; animation-timing-function: steps(1, end); }
  4.62% { stroke-dasharray: 4 30; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 80% { stroke-dasharray: 1 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.85%, 100% { stroke-dasharray: 7.6 30; }
}
@keyframes la-square-dashed-kanban-done {
  0% { stroke-dasharray: 9.6 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { stroke-dasharray: 3 30; animation-timing-function: steps(1, end); }
  53.85%, 100% { stroke-dasharray: 9.6 30; }
}
@keyframes la-square-dashed-kanban-card {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4.62%, 8.46% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.31%, 32.31% { opacity: 1; transform: translateX(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.69% { opacity: 1; transform: translateX(8px); animation-timing-function: steps(1, end); }
  53.85%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-dashed-kanban-lift {
  0%, 4.62% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.08%, 19.23% { transform: translateY(3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.92%, 29.23% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.69%, 44.62% { transform: translateY(3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.85% { transform: translateY(2px); animation-timing-function: steps(1, end); }
  53.92%, 100% { transform: none; }
}
@keyframes la-square-dashed-kanban-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  56.92% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.38%, 77.69% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.85% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  83.92%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-kanban .la-square-dashed-kanban__todo, .la-square-dashed-kanban .la-square-dashed-kanban__done, .la-square-dashed-kanban .la-square-dashed-kanban__fx-card, .la-square-dashed-kanban .la-square-dashed-kanban__lift, .la-square-dashed-kanban .la-square-dashed-kanban__fx-tick { animation: none !important; } }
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
      <path className="la-square-dashed-kanban__fx-tick" pathLength={1} d="m6.6 15.4 2 2 4-4" />
    </svg>
  )
}

export default SquareDashedKanbanIcon
