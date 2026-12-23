import type { SVGProps } from 'react'

export interface FolderKanbanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. Work moves across the board: the load swells in the first column, passes to the second and ends in the third (the bars are __fx stand-ins that can grow longer).
const css = `
.la-folder-kanban__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-kanban__fx-1, .la-folder-kanban__fx-2, .la-folder-kanban__fx-3 { opacity: 0; }
.la-folder-kanban:hover .la-folder-kanban__folder, .la-folder-kanban.la-on .la-folder-kanban__folder { animation: la-folder-kanban-hop .42s both; }
.la-folder-kanban:hover .la-folder-kanban__columns, .la-folder-kanban.la-on .la-folder-kanban__columns { animation: la-folder-kanban-swap 1.15s steps(1, end) both; }
.la-folder-kanban:hover .la-folder-kanban__fx-1, .la-folder-kanban.la-on .la-folder-kanban__fx-1 { animation: la-folder-kanban-todo 1.15s both, la-folder-kanban-show 1.15s steps(1, end) both; }
.la-folder-kanban:hover .la-folder-kanban__fx-2, .la-folder-kanban.la-on .la-folder-kanban__fx-2 { animation: la-folder-kanban-doing 1.15s both, la-folder-kanban-show 1.15s steps(1, end) both; }
.la-folder-kanban:hover .la-folder-kanban__fx-3, .la-folder-kanban.la-on .la-folder-kanban__fx-3 { animation: la-folder-kanban-done 1.15s both, la-folder-kanban-show 1.15s steps(1, end) both; }
@keyframes la-folder-kanban-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-kanban-swap {
  0% { opacity: 1; }
  14% { opacity: 0; }
  90%, 100% { opacity: 1; }
}
@keyframes la-folder-kanban-todo {
  0%, 14% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.4786; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  32%, 38% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.05; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  56% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.7643; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  78%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.4786; }
}
@keyframes la-folder-kanban-doing {
  0%, 14% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.7643; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  32%, 38% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.9071; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  56%, 62% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.05; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  84%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.7643; }
}
@keyframes la-folder-kanban-done {
  0%, 14% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.1929; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  32%, 62% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.9071; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  89%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.1929; }
}
@keyframes la-folder-kanban-show {
  0% { opacity: 0; }
  14% { opacity: 1; }
  90%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-kanban .la-folder-kanban__folder, .la-folder-kanban .la-folder-kanban__columns, .la-folder-kanban .la-folder-kanban__fx-1, .la-folder-kanban .la-folder-kanban__fx-2, .la-folder-kanban .la-folder-kanban__fx-3 { animation: none !important; } }
`

export function FolderKanbanIcon({ size = 24, animate, className, ...props }: FolderKanbanIconProps) {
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
      className={`la-folder-kanban${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-folder-kanban__folder">
        <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2" />
        <g className="la-folder-kanban__columns">
          <path d="M8 10v4" />
          <path d="M12 10v2" />
          <path d="M16 10v6" />
        </g>
        <path className="la-folder-kanban__fx-1" pathLength={1} d="M8 10v7" />
        <path className="la-folder-kanban__fx-2" pathLength={1} d="M12 10v7" />
        <path className="la-folder-kanban__fx-3" pathLength={1} d="M16 10v7" />
      </g>
    </svg>
  )
}

export default FolderKanbanIcon
