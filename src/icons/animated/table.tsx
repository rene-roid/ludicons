import { type SVGProps, useId } from 'react'

export interface TableIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Inserting a table: the size is picked out by dragging, from the first cell to two rows and on to the whole grid,
// the picked cells turning solid with their lines in white; then the selection clears towards the corner it was
// dragged to. Two masks invert the ink.
const css = `
.la-table .la-table__fx-pick { opacity: 0; transform-box: view-box; transform-origin: 3px 3px; }
.la-table:hover .la-table__fx-pick, .la-table.la-on .la-table__fx-pick { animation: la-table-fx-pick 1.05s both; }
@keyframes la-table-fx-pick {
  0% { opacity: 1; transform: translate(0px, 0px) scale(0, 0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  16.19%, 22.86% { opacity: 1; transform: translate(0px, 0px) scale(.4444, .2778); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38.1%, 44.76% { opacity: 1; transform: translate(0px, 0px) scale(1, .6111); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  59.05%, 69.52% { opacity: 1; transform: translate(0px, 0px) scale(1, 1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96.19% { opacity: 1; transform: translate(18px, 18px) scale(0, 0); animation-timing-function: steps(1, end); }
  96.29%, 100% { opacity: 0; transform: translate(18px, 18px) scale(0, 0); }
}
@media (prefers-reduced-motion: reduce) { .la-table .la-table__fx-pick { animation: none !important; } }
`

export function TableIcon({ size = 24, animate, className, ...props }: TableIconProps) {
  const id = `la-table-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-table${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-lines`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-table__fx-pick" fill="#000" stroke="none" d="M3 3h18v18H3z" />
        </mask>
        <mask id={`${id}-cells`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="3" y="3" width="18" height="18" rx="2" fill="#fff" stroke="none" />
          <g stroke="#000" strokeWidth={1.6}>
            <path d="M12 3v18" />
            <path d="M3 9h18" />
            <path d="M3 15h18" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-lines)`}>
        <path d="M12 3v18" />
        <path d="M3 9h18" />
        <path d="M3 15h18" />
      </g>
      <g mask={`url(#${id}-cells)`}>
        <path className="la-table__fx-pick" fill="currentColor" stroke="none" d="M3 3h18v18H3z" />
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default TableIcon
