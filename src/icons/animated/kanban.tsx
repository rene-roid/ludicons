import type { SVGProps } from 'react'

export interface KanbanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A task gets done: the last card of the first column drops out, is carried under the middle one and pushed up into
// it, waits there, then goes on to the last column, and a tick pops up beside it: done. A new card fills the first
// column.
const css = `
.la-kanban .la-kanban__fx-card, .la-kanban .la-kanban__fx-tick { opacity: 0; }
.la-kanban:hover .la-kanban__todo, .la-kanban.la-on .la-kanban__todo { animation: la-kanban-todo 1.2s both; }
.la-kanban:hover .la-kanban__done, .la-kanban.la-on .la-kanban__done { animation: la-kanban-done 1.2s both; }
.la-kanban:hover .la-kanban__fx-card, .la-kanban.la-on .la-kanban__fx-card { animation: la-kanban-card 1.2s both; }
.la-kanban:hover .la-kanban__fx-card-lift, .la-kanban.la-on .la-kanban__fx-card-lift { animation: la-kanban-lift 1.2s both; }
.la-kanban:hover .la-kanban__fx-tick, .la-kanban.la-on .la-kanban__fx-tick { animation: la-kanban-tick 1.2s both; }
@keyframes la-kanban-todo {
  0%, 4.83% { stroke-dasharray: 15 40; animation-timing-function: steps(1, end); }
  5% { stroke-dasharray: 8.5 40; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13% { stroke-dasharray: 7 40; animation-timing-function: linear; }
  70.83% { stroke-dasharray: 7 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83% { stroke-dasharray: 15 40; animation-timing-function: linear; }
  100% { stroke-dasharray: 15 40; }
}
@keyframes la-kanban-done {
  0% { stroke-dasharray: 19 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13% { stroke-dasharray: 10.5 40; animation-timing-function: linear; }
  61.5% { stroke-dasharray: 10.5 40; animation-timing-function: steps(1, end); }
  61.67% { stroke-dasharray: 19 40; animation-timing-function: linear; }
  100% { stroke-dasharray: 19 40; }
}
@keyframes la-kanban-card {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: none; animation-timing-function: linear; }
  10.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { opacity: 1; transform: translateX(7px); animation-timing-function: linear; }
  39.17% { opacity: 1; transform: translateX(7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67% { opacity: 1; transform: translateX(14px); animation-timing-function: linear; }
  61.5% { opacity: 1; transform: translateX(14px); animation-timing-function: steps(1, end); }
  61.67% { opacity: 0; transform: translateX(14px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-kanban-lift {
  0% { transform: none; animation-timing-function: linear; }
  5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15% { transform: translateY(4px); animation-timing-function: linear; }
  22.5% { transform: translateY(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.08% { transform: translateY(-1.6px); animation-timing-function: linear; }
  36.67% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.83% { transform: translateY(4px); animation-timing-function: linear; }
  53.33% { transform: translateY(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.67% { transform: translateY(3.5px); animation-timing-function: steps(1, end); }
  61.75% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-kanban-tick {
  0% { opacity: 0; stroke-dasharray: 2 40; animation-timing-function: steps(1, end); }
  63.33% { opacity: 1; stroke-dasharray: 2 40; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.33% { opacity: 1; stroke-dasharray: 11 40; stroke-dashoffset: 0; animation-timing-function: linear; }
  82% { opacity: 1; stroke-dasharray: 11 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  97% { opacity: 1; stroke-dasharray: 11 40; stroke-dashoffset: -11; animation-timing-function: steps(1, end); }
  97.08%, 100% { opacity: 0; stroke-dasharray: 2 40; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-kanban .la-kanban__todo, .la-kanban .la-kanban__done, .la-kanban .la-kanban__fx-card, .la-kanban .la-kanban__fx-card-lift, .la-kanban .la-kanban__fx-tick { animation: none !important; } }
`

export function KanbanIcon({ size = 24, animate, className, ...props }: KanbanIconProps) {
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
      className={`la-kanban${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-kanban__todo" d="M5 3v14" />
      <path d="M12 3v8" />
      <path className="la-kanban__done" d="M19 3v18" />
      <g className="la-kanban__fx-card">
        <path className="la-kanban__fx-card-lift" d="M5 13.5v4" />
      </g>
      <path className="la-kanban__fx-tick" d="M9 17.5l2.2 2.2L15 15.4" />
    </svg>
  )
}

export default KanbanIcon
