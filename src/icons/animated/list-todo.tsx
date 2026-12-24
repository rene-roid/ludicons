import { type SVGProps, useId } from 'react'

export interface ListTodoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One thing done: the box is pressed, fills up and gets its white tick; done, so its row is struck off the list,
// then the ink runs out and the next thing to do is written beside the empty box.
const css = `
.la-list-todo .la-list-todo__fx-ink { opacity: 0; }
.la-list-todo .la-list-todo__box { transform-box: view-box; transform-origin: 6px 7px; }
.la-list-todo:hover .la-list-todo__box, .la-list-todo.la-on .la-list-todo__box { animation: la-list-todo-box 1.12s both; }
.la-list-todo:hover .la-list-todo__empty, .la-list-todo.la-on .la-list-todo__empty { animation: la-list-todo-empty 1.12s both; }
.la-list-todo:hover .la-list-todo__fx-ink, .la-list-todo.la-on .la-list-todo__fx-ink { animation: la-list-todo-ink 1.12s both; }
.la-list-todo:hover .la-list-todo__tick, .la-list-todo.la-on .la-list-todo__tick { animation: la-list-todo-tick 1.12s both; }
.la-list-todo:hover .la-list-todo__row-1, .la-list-todo.la-on .la-list-todo__row-1 { animation: la-list-todo-row-1 1.12s both; }
@keyframes la-list-todo-box {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.82%, 13.39% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.54%, 62.5% { transform: scale(1.18); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75%, 100% { transform: none; }
}
@keyframes la-list-todo-empty {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  11.61% { opacity: 0; animation-timing-function: steps(1, end); }
  67.86%, 100% { opacity: 1; }
}
@keyframes la-list-todo-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.61% { opacity: 1; animation-timing-function: steps(1, end); }
  67.86%, 100% { opacity: 0; }
}
@keyframes la-list-todo-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: steps(1, end); }
  22.32% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31.25%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-list-todo-row-1 {
  0%, 38.39% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.79% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.93; animation-timing-function: steps(1, end); }
  52.14% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.93; animation-timing-function: steps(1, end); }
  52.23% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: steps(1, end); }
  68.75% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  94.64%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-list-todo .la-list-todo__box, .la-list-todo .la-list-todo__empty, .la-list-todo .la-list-todo__fx-ink, .la-list-todo .la-list-todo__tick, .la-list-todo .la-list-todo__row-1 { animation: none !important; } }
`

export function ListTodoIcon({ size = 24, animate, className, ...props }: ListTodoIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const doneId = `la-list-todo-done-${uid}`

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
      className={`la-list-todo${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={doneId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-list-todo__tick" pathLength={1} stroke="#000" strokeWidth="1.7" d="m3.7 7.2 1.6 1.6 3-3.4" />
        </mask>
      </defs>
      <path className="la-list-todo__row-1" pathLength={1} d="M13 5h8" />
      <path d="M13 12h8" />
      <path d="M13 19h8" />
      <path d="m3 17 2 2 4-4" />
      <g className="la-list-todo__box">
        <rect className="la-list-todo__empty" x="3" y="4" width="6" height="6" rx="1" />
        <g mask={`url(#${doneId})`}>
          <rect className="la-list-todo__fx-ink" x="3" y="4" width="6" height="6" rx="1" fill="currentColor" />
        </g>
      </g>
    </svg>
  )
}

export default ListTodoIcon
