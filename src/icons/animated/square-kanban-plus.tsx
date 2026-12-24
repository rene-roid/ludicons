import { type SVGProps } from 'react'

export interface SquareKanbanPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more card: the plus is pressed in, and as it springs out again a new card drops onto the middle column, which
// grows by its height; then the column eases back.
const css = `
.la-square-kanban-plus .la-square-kanban-plus__plus { transform-box: view-box; transform-origin: 18px 18px; }
.la-square-kanban-plus .la-square-kanban-plus__fx-grown { opacity: 0; }
.la-square-kanban-plus:hover .la-square-kanban-plus__plus, .la-square-kanban-plus.la-on .la-square-kanban-plus__plus { animation: la-square-kanban-plus-plus 1s both; }
.la-square-kanban-plus:hover .la-square-kanban-plus__mid, .la-square-kanban-plus.la-on .la-square-kanban-plus__mid { animation: la-square-kanban-plus-mid 1s both; }
.la-square-kanban-plus:hover .la-square-kanban-plus__fx-grown, .la-square-kanban-plus.la-on .la-square-kanban-plus__fx-grown { animation: la-square-kanban-plus-grown 1s both; }
@keyframes la-square-kanban-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18%, 23% { transform: scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 56% { transform: scale(1.15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-square-kanban-plus-mid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  23% { opacity: 0; animation-timing-function: steps(1, end); }
  96.2%, 100% { opacity: 1; }
}
@keyframes la-square-kanban-plus-grown {
  0% { opacity: 0; stroke-dasharray: 4 30; animation-timing-function: steps(1, end); }
  23% { opacity: 1; stroke-dasharray: 4 30; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  46%, 62% { opacity: 1; stroke-dasharray: 10 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; stroke-dasharray: 4 30; animation-timing-function: steps(1, end); }
  96.2%, 100% { opacity: 0; stroke-dasharray: 4 30; }
}
@media (prefers-reduced-motion: reduce) { .la-square-kanban-plus .la-square-kanban-plus__plus, .la-square-kanban-plus .la-square-kanban-plus__mid, .la-square-kanban-plus .la-square-kanban-plus__fx-grown { animation: none !important; } }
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
      <path d="M16 7v4.536" />
      <path d="M8 7v7" />
      <path className="la-square-kanban-plus__mid" d="M12 7v4" />
      <path className="la-square-kanban-plus__fx-grown" pathLength={10} d="M12 7v10" />
      <g className="la-square-kanban-plus__plus">
        <path d="M15 18h6" />
        <path d="M18 21v-6" />
      </g>
    </svg>
  )
}

export default SquareKanbanPlusIcon
