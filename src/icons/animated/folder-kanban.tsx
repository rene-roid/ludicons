import { type SVGProps } from 'react'

export interface FolderKanbanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A card moves across the board, as in square-kanban: the card of the first column comes loose, is carried under the
// middle column and on to the last one, which takes it in as the first column fills up again.
const css = `
.la-folder-kanban .la-folder-kanban__fx-card { transform-box: view-box; transform-origin: 8px 13px; opacity: 0; }
.la-folder-kanban:hover .la-folder-kanban__todo, .la-folder-kanban.la-on .la-folder-kanban__todo { animation: la-folder-kanban-todo 1s both; }
.la-folder-kanban:hover .la-folder-kanban__done, .la-folder-kanban.la-on .la-folder-kanban__done { animation: la-folder-kanban-done 1s both; }
.la-folder-kanban:hover .la-folder-kanban__fx-card, .la-folder-kanban.la-on .la-folder-kanban__fx-card { animation: la-folder-kanban-card 1s both; }
@keyframes la-folder-kanban-todo {
  0% { stroke-dasharray: 4 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12%, 68% { stroke-dasharray: 1 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { stroke-dasharray: 4 20; }
}
@keyframes la-folder-kanban-done {
  0% { stroke-dasharray: 6 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 60% { stroke-dasharray: 1 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78%, 100% { stroke-dasharray: 6 20; }
}
@keyframes la-folder-kanban-card {
  0% { opacity: 1; transform: translate(0px, 0px) scale(.36, .5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18%, 22% { opacity: 1; transform: translate(0px, 3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37%, 43% { opacity: 1; transform: translate(4px, 3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58%, 60% { opacity: 1; transform: translate(8px, 3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78% { opacity: 1; transform: translate(8px, 1px) scale(.36, .5); animation-timing-function: steps(1, end); }
  78.2%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-kanban .la-folder-kanban__todo, .la-folder-kanban .la-folder-kanban__done, .la-folder-kanban .la-folder-kanban__fx-card { animation: none !important; } }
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
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2" />
      <path className="la-folder-kanban__todo" d="M8 10v4" />
      <path d="M12 10v2" />
      <path className="la-folder-kanban__done" d="M16 10v6" />
      <rect className="la-folder-kanban__fx-card" x="5.7" y="11.3" width="4.6" height="3.4" rx="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default FolderKanbanIcon
