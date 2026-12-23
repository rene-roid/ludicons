import type { SVGProps } from 'react'

export interface FolderKanbanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Work moves on: the finished card is pulled up and out of the folder, the others hop one column on, growing or shrinking to fit, and a new card drops into the first.
const css = `
.la-folder-kanban { overflow: visible; }
.la-folder-kanban__fx-cards { opacity: 0; }
.la-folder-kanban:hover .la-folder-kanban__cards, .la-folder-kanban.la-on .la-folder-kanban__cards { animation: la-folder-kanban-swap 1.2s steps(1, end) both; }
.la-folder-kanban:hover .la-folder-kanban__fx-cards, .la-folder-kanban.la-on .la-folder-kanban__fx-cards { animation: la-folder-kanban-show 1.2s steps(1, end) both; }
.la-folder-kanban:hover .la-folder-kanban__fx-cards-done, .la-folder-kanban.la-on .la-folder-kanban__fx-cards-done { animation: la-folder-kanban-done 1.2s both; }
.la-folder-kanban:hover .la-folder-kanban__fx-cards-doing, .la-folder-kanban.la-on .la-folder-kanban__fx-cards-doing { animation: la-folder-kanban-doing 1.2s both; }
.la-folder-kanban:hover .la-folder-kanban__fx-cards-todo, .la-folder-kanban.la-on .la-folder-kanban__fx-cards-todo { animation: la-folder-kanban-todo 1.2s both; }
.la-folder-kanban:hover .la-folder-kanban__fx-cards-new, .la-folder-kanban.la-on .la-folder-kanban__fx-cards-new { animation: la-folder-kanban-new 1.2s both; }
.la-folder-kanban:hover .la-folder-kanban__folder, .la-folder-kanban.la-on .la-folder-kanban__folder { animation: la-folder-kanban-thud 1.2s both; }
@keyframes la-folder-kanban-swap {
  0% { opacity: 0; }
  78%, 100% { opacity: 1; }
}
@keyframes la-folder-kanban-show {
  0% { opacity: 1; }
  78%, 100% { opacity: 0; }
}
@keyframes la-folder-kanban-done {
  0% { transform: none;stroke-dasharray: 6 30; opacity: 1; animation-timing-function: ease-in-out; }
  8% { transform: translateY(1.6px);stroke-dasharray: 6 30; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  30% { transform: translateY(-15px);stroke-dasharray: 6 30; opacity: 1; animation-timing-function: ease-in; }
  38% { transform: translateY(-17px);stroke-dasharray: 2 30; opacity: 1; animation-timing-function: steps(1, end); }
  38.1%, 100% { transform: none;stroke-dasharray: 6 30; opacity: 0; }
}
@keyframes la-folder-kanban-doing {
  0%, 24% { transform: none;stroke-dasharray: 2 30; animation-timing-function: ease-in; }
  32% { transform: translate(2px, -1.5px);stroke-dasharray: 2 30; animation-timing-function: ease-out; }
  41%, 100% { transform: translateX(4px);stroke-dasharray: 6 30; }
}
@keyframes la-folder-kanban-todo {
  0%, 40% { transform: none;stroke-dasharray: 4 30; animation-timing-function: ease-in; }
  48% { transform: translate(2px, -1.5px);stroke-dasharray: 3 30; animation-timing-function: ease-out; }
  57%, 100% { transform: translateX(4px);stroke-dasharray: 2 30; }
}
@keyframes la-folder-kanban-new {
  0% { transform: translateY(-14px);stroke-dasharray: 1.5 30; opacity: 0; animation-timing-function: steps(1, end); }
  42% { transform: translateY(-14px);stroke-dasharray: 1.5 30; opacity: 1; animation-timing-function: ease-out; }
  54% { transform: translateY(-14px);stroke-dasharray: 4 30; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74%, 100% { transform: none;stroke-dasharray: 4 30; opacity: 1; }
}
@keyframes la-folder-kanban-thud {
  0%, 73% { transform: none; animation-timing-function: steps(1, end); }
  74% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-kanban .la-folder-kanban__cards, .la-folder-kanban .la-folder-kanban__fx-cards, .la-folder-kanban .la-folder-kanban__fx-cards-done, .la-folder-kanban .la-folder-kanban__fx-cards-doing, .la-folder-kanban .la-folder-kanban__fx-cards-todo, .la-folder-kanban .la-folder-kanban__fx-cards-new, .la-folder-kanban .la-folder-kanban__folder { animation: none !important; } }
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
        <g className="la-folder-kanban__cards">
          <path d="M8 10v4" />
          <path d="M12 10v2" />
          <path d="M16 10v6" />
        </g>
        <g className="la-folder-kanban__fx-cards">
          <path className="la-folder-kanban__fx-cards-new" d="M8 10v4" />
          <path className="la-folder-kanban__fx-cards-todo" d="M8 10v6" />
          <path className="la-folder-kanban__fx-cards-doing" d="M12 10v6" />
          <path className="la-folder-kanban__fx-cards-done" d="M16 10v6" />
        </g>
      </g>
    </svg>
  )
}

export default FolderKanbanIcon
