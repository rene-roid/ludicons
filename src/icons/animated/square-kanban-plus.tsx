import { type SVGProps, useId } from 'react'

export interface SquareKanbanPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Add a card: the plus winds back into its corner and jabs at the board, and a new card is knocked out of its arm,
// lands under the middle column and is pushed up into it; as it docks the whole board floods solid from it with the
// columns in white, the middle one a card longer. Then the ink clears and the column closes up again. The card is a
// stand-in; the column is lengthened with a dash.
const css = `
.la-square-kanban-plus .la-square-kanban-plus__fx-card, .la-square-kanban-plus .la-square-kanban-plus__fx-doing { opacity: 0; }
.la-square-kanban-plus .la-square-kanban-plus__fx-ink { transform: scale(0); transform-box: view-box; transform-origin: 12px 14px; }
.la-square-kanban-plus .la-square-kanban-plus__fx-hole { transform: scale(0); transform-box: view-box; transform-origin: 12px 12px; }
.la-square-kanban-plus:hover .la-square-kanban-plus__plus, .la-square-kanban-plus.la-on .la-square-kanban-plus__plus { animation: la-square-kanban-plus-plus 1.3s both; }
.la-square-kanban-plus:hover .la-square-kanban-plus__fx-card, .la-square-kanban-plus.la-on .la-square-kanban-plus__fx-card { animation: la-square-kanban-plus-show-card 1.3s both; }
.la-square-kanban-plus:hover .la-square-kanban-plus__lift, .la-square-kanban-plus.la-on .la-square-kanban-plus__lift { animation: la-square-kanban-plus-lift 1.3s both; }
.la-square-kanban-plus:hover .la-square-kanban-plus__columns, .la-square-kanban-plus.la-on .la-square-kanban-plus__columns { animation: la-square-kanban-plus-columns 1.3s both; }
.la-square-kanban-plus:hover .la-square-kanban-plus__fx-doing, .la-square-kanban-plus.la-on .la-square-kanban-plus__fx-doing { animation: la-square-kanban-plus-show-doing 1.3s both; }
.la-square-kanban-plus:hover .la-square-kanban-plus__fx-ink, .la-square-kanban-plus.la-on .la-square-kanban-plus__fx-ink { animation: la-square-kanban-plus-show-ink 1.3s both; }
.la-square-kanban-plus:hover .la-square-kanban-plus__fx-hole, .la-square-kanban-plus.la-on .la-square-kanban-plus__fx-hole { animation: la-square-kanban-plus-show-hole 1.3s both; }
@keyframes la-square-kanban-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.85%, 17.69% { transform: translate(1.2px, 1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.85%, 30.77% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.15%, 100% { transform: none; }
}
@keyframes la-square-kanban-plus-show-card {
  0% { opacity: 0; transform: translateX(2.5px); animation-timing-function: steps(1, end); }
  23.85% { opacity: 1; transform: translateX(2.5px); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  29.23% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  43.85%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-kanban-plus-lift {
  0%, 33.85% { transform: translateY(3.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.85%, 100% { transform: none; }
}
@keyframes la-square-kanban-plus-columns {
  0% { transform: none; animation-timing-function: steps(1, end); }
  43.85% { transform: translateY(-1px); animation-timing-function: steps(1, end); }
  49.23%, 100% { transform: none; }
}
@keyframes la-square-kanban-plus-show-doing {
  0% { opacity: 0; stroke-dasharray: 7.6 30; animation-timing-function: steps(1, end); }
  43.85%, 73.85% { opacity: 1; stroke-dasharray: 7.6 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; stroke-dasharray: 4 30; animation-timing-function: steps(1, end); }
  90.77%, 100% { opacity: 0; stroke-dasharray: 4 30; }
}
@keyframes la-square-kanban-plus-show-ink {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  43.85% { transform: scale(.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.85% { transform: none; animation-timing-function: steps(1, end); }
  90.77%, 100% { transform: scale(0); }
}
@keyframes la-square-kanban-plus-show-hole {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  72.31% { transform: scale(.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.23% { transform: none; animation-timing-function: steps(1, end); }
  91.54%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-square-kanban-plus .la-square-kanban-plus__plus, .la-square-kanban-plus .la-square-kanban-plus__fx-card, .la-square-kanban-plus .la-square-kanban-plus__lift, .la-square-kanban-plus .la-square-kanban-plus__columns, .la-square-kanban-plus .la-square-kanban-plus__fx-doing, .la-square-kanban-plus .la-square-kanban-plus__fx-ink, .la-square-kanban-plus .la-square-kanban-plus__fx-hole { animation: none !important; } }
`

export function SquareKanbanPlusIcon({ size = 24, animate, className, ...props }: SquareKanbanPlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      <defs>
        <clipPath id={`la-square-kanban-plus-board-${uid}`}>
          <path d="M12.354 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7.354z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-square-kanban-plus-dry-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-square-kanban-plus__fx-ink" cx="12" cy="14" r="17" fill="#000" stroke="none" />
          <rect className="la-square-kanban-plus__fx-hole" x="2" y="2" width="20" height="20" rx="3" fill="#fff" stroke="none" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-square-kanban-plus-wet-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <rect className="la-square-kanban-plus__fx-hole" x="2" y="2" width="20" height="20" rx="3" fill="#000" stroke="none" />
          <g stroke="#000">
            <g className="la-square-kanban-plus__columns">
              <path d="M8 7v7" />
              <path d="M12 7v4" />
              <path className="la-square-kanban-plus__fx-doing" d="M12 7v7" />
              <path d="M16 7v4.536" />
            </g>
            <g className="la-square-kanban-plus__plus" strokeWidth={5.2}>
              <path d="M15 18h6" />
              <path d="M18 21v-6" />
            </g>
          </g>
        </mask>
      </defs>
      <path d="M12.354 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7.354" />
      <g mask={`url(#la-square-kanban-plus-dry-${uid})`}>
        <g className="la-square-kanban-plus__columns">
          <path d="M8 7v7" />
          <path d="M12 7v4" />
          <path className="la-square-kanban-plus__fx-doing" d="M12 7v7" />
          <path d="M16 7v4.536" />
        </g>
      </g>
      <g mask={`url(#la-square-kanban-plus-wet-${uid})`}>
        <g clipPath={`url(#la-square-kanban-plus-board-${uid})`}>
          <circle className="la-square-kanban-plus__fx-ink" cx="12" cy="14" r="17" fill="currentColor" stroke="none" />
        </g>
      </g>
      <g className="la-square-kanban-plus__fx-card">
        <path className="la-square-kanban-plus__fx-card-body la-square-kanban-plus__lift" d="M12 10.5v3.5" />
      </g>
      <g className="la-square-kanban-plus__plus">
        <path d="M15 18h6" />
        <path d="M18 21v-6" />
      </g>
    </svg>
  )
}

export default SquareKanbanPlusIcon
