import { type SVGProps } from 'react'

export interface SquareDashedKanbanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A card moves across the board: the last card of the first column comes loose, is carried under the middle column
// and on to the last one, which takes it in and gets its full height back as the first column fills up again.
const css = `
.la-square-dashed-kanban .la-square-dashed-kanban__fx-card { transform-box: view-box; transform-origin: 8px 14px; opacity: 0; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__todo, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__todo { animation: la-square-dashed-kanban-todo 1.0s both; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__done, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__done { animation: la-square-dashed-kanban-done 1.0s both; }
.la-square-dashed-kanban:hover .la-square-dashed-kanban__fx-card, .la-square-dashed-kanban.la-on .la-square-dashed-kanban__fx-card { animation: la-square-dashed-kanban-card 1.0s both; }
@keyframes la-square-dashed-kanban-todo {
  0% { stroke-dasharray: 7 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12%, 68% { stroke-dasharray: 3 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { stroke-dasharray: 7 20; }
}
@keyframes la-square-dashed-kanban-done {
  0% { stroke-dasharray: 9 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 60% { stroke-dasharray: 4 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78%, 100% { stroke-dasharray: 9 20; }
}
@keyframes la-square-dashed-kanban-card {
  0% { opacity: 1; transform: translate(0px, -1.5px) scale(.36, .5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18%, 22% { opacity: 1; transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37%, 43% { opacity: 1; transform: translate(4px, 2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58%, 60% { opacity: 1; transform: translate(8px, 2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78% { opacity: 1; transform: translate(8px, 0px) scale(.36, .5); animation-timing-function: steps(1, end); }
  78.2%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-kanban .la-square-dashed-kanban__todo, .la-square-dashed-kanban .la-square-dashed-kanban__done, .la-square-dashed-kanban .la-square-dashed-kanban__fx-card { animation: none !important; } }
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
      <rect className="la-square-dashed-kanban__fx-card" x="5.5" y="12" width="5" height="4" rx="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default SquareDashedKanbanIcon
