import { type SVGProps, useId } from 'react'

export interface Table2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A cell is picked by its column and its row: the column head lights up, then the row head, both run into the table
// and meet in the one cell they share, which stays lit as the selected one before it clears.
const css = `
.la-table-2__fx-column { transform-box: view-box; transform-origin: 15px 3px; }
.la-table-2__fx-row { transform-box: view-box; transform-origin: 3px 15px; }
.la-table-2__fx-column, .la-table-2__fx-row { opacity: 0; }
.la-table-2:hover .la-table-2__fx-column, .la-table-2.la-on .la-table-2__fx-column { animation: la-table-2-fx-column 1s both, la-table-2-fx-column-show 1s steps(1, end) both; }
.la-table-2:hover .la-table-2__fx-row, .la-table-2.la-on .la-table-2__fx-row { animation: la-table-2-fx-row 1s both, la-table-2-fx-row-show 1s steps(1, end) both; }
@keyframes la-table-2-fx-column {
  0%, 3% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15%, 33% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  53%, 70% { transform: translateY(6px) scaleY(2); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  88% { transform: translateY(18px) scaleY(0); animation-timing-function: steps(1, end); }
  88.1%, 100% { transform: none; }
}
@keyframes la-table-2-fx-column-show {
  0% { opacity: 0; }
  3% { opacity: 1; }
  88%, 100% { opacity: 0; }
}
@keyframes la-table-2-fx-row {
  0%, 15% { transform: scaleX(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27%, 33% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  53% { transform: translateX(6px) scaleX(2); animation-timing-function: steps(1, end); }
  88.1%, 100% { transform: none; }
}
@keyframes la-table-2-fx-row-show {
  0% { opacity: 0; }
  15% { opacity: 1; }
  64%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-table-2 .la-table-2__fx-column, .la-table-2 .la-table-2__fx-row { animation: none !important; } }
`

export function Table2Icon({ size = 24, animate, className, ...props }: Table2IconProps) {
  const id = `la-table-2-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-table-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-table`}><rect x="3" y="3" width="18" height="18" rx="2" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-table)`} fill="currentColor" stroke="none">
        <path className="la-table-2__fx-column" d="M9 3h12v6H9z" />
        <path className="la-table-2__fx-row" d="M3 9h6v12H3z" />
      </g>
      <path d="M3 9h18" />
      <path d="M9 3v18" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  )
}

export default Table2Icon
