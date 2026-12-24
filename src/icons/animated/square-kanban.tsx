import { type SVGProps } from 'react'

export interface SquareKanbanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A card moves across the board: the last card of the first column comes loose, is carried under the middle column
// and on to the last one, which takes it in and gets its full height back as the first column fills up again.
const css = `
.la-square-kanban .la-square-kanban__fx-card { transform-box: view-box; transform-origin: 8px 14px; opacity: 0; }
.la-square-kanban:hover .la-square-kanban__todo, .la-square-kanban.la-on .la-square-kanban__todo { animation: la-square-kanban-todo 1.0s both; }
.la-square-kanban:hover .la-square-kanban__done, .la-square-kanban.la-on .la-square-kanban__done { animation: la-square-kanban-done 1.0s both; }
.la-square-kanban:hover .la-square-kanban__fx-card, .la-square-kanban.la-on .la-square-kanban__fx-card { animation: la-square-kanban-card 1.0s both; }
@keyframes la-square-kanban-todo {
  0% { stroke-dasharray: 7 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12%, 68% { stroke-dasharray: 3 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { stroke-dasharray: 7 20; }
}
@keyframes la-square-kanban-done {
  0% { stroke-dasharray: 9 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 60% { stroke-dasharray: 4 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78%, 100% { stroke-dasharray: 9 20; }
}
@keyframes la-square-kanban-card {
  0% { opacity: 1; transform: translate(0px, -1.5px) scale(.36, .5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18%, 22% { opacity: 1; transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37%, 43% { opacity: 1; transform: translate(4px, 2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58%, 60% { opacity: 1; transform: translate(8px, 2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78% { opacity: 1; transform: translate(8px, 0px) scale(.36, .5); animation-timing-function: steps(1, end); }
  78.2%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-kanban .la-square-kanban__todo, .la-square-kanban .la-square-kanban__done, .la-square-kanban .la-square-kanban__fx-card { animation: none !important; } }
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
      <rect className="la-square-kanban__fx-card" x="5.5" y="12" width="5" height="4" rx="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default SquareKanbanIcon
