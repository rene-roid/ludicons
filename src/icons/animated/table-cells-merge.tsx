import type { SVGProps } from 'react'

export interface TableCellsMergeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two cells become one: the divider closes, so the middle row is two cells again; the left one is picked, then the
// right one, and they shut on the divider between them into one wide solid cell, which draws in to the middle and
// leaves the row clear.
const css = `
.la-table-cells-merge .la-table-cells-merge__fx-div, .la-table-cells-merge .la-table-cells-merge__fx-left, .la-table-cells-merge .la-table-cells-merge__fx-right, .la-table-cells-merge .la-table-cells-merge__fx-one { opacity: 0; }
.la-table-cells-merge .la-table-cells-merge__fx-left { transform-box: view-box; transform-origin: 4px 12px; }
.la-table-cells-merge .la-table-cells-merge__fx-right { transform-box: view-box; transform-origin: 20px 12px; }
.la-table-cells-merge .la-table-cells-merge__fx-one { transform-box: view-box; transform-origin: 12px 12px; }
.la-table-cells-merge:hover .la-table-cells-merge__fx-div, .la-table-cells-merge.la-on .la-table-cells-merge__fx-div { animation: la-table-cells-merge-div 1.1s both; }
.la-table-cells-merge:hover .la-table-cells-merge__fx-left, .la-table-cells-merge.la-on .la-table-cells-merge__fx-left { animation: la-table-cells-merge-left 1.1s both; }
.la-table-cells-merge:hover .la-table-cells-merge__fx-right, .la-table-cells-merge.la-on .la-table-cells-merge__fx-right { animation: la-table-cells-merge-right 1.1s both; }
.la-table-cells-merge:hover .la-table-cells-merge__fx-one, .la-table-cells-merge.la-on .la-table-cells-merge__fx-one { animation: la-table-cells-merge-one 1.1s both; }
.la-table-cells-merge:hover .la-table-cells-merge__up, .la-table-cells-merge.la-on .la-table-cells-merge__up { animation: la-table-cells-merge-up 1.1s both; }
.la-table-cells-merge:hover .la-table-cells-merge__low, .la-table-cells-merge.la-on .la-table-cells-merge__low { animation: la-table-cells-merge-low 1.1s both; }
@keyframes la-table-cells-merge-div {
  0% { opacity: 0; stroke-dasharray: .02 2; animation-timing-function: steps(1, end); }
  0.91% { opacity: 1; stroke-dasharray: .02 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.82%, 27.27% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  27.36%, 100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@keyframes la-table-cells-merge-left {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  17.27%, 36.36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.82% { opacity: 1; transform: scaleX(.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.18% { opacity: 1; transform: scaleX(1.15); animation-timing-function: steps(1, end); }
  48.27%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-cells-merge-right {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  27.27%, 36.36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.82% { opacity: 1; transform: scaleX(.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.18% { opacity: 1; transform: scaleX(1.15); animation-timing-function: steps(1, end); }
  48.27%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-cells-merge-one {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  48.18% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.73%, 58.18% { opacity: 1; transform: scale(1, 1.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.09%, 71% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96% { opacity: 1; transform: scale(0, 1); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-cells-merge-up {
  0%, 48.18% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.73%, 58.18% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.09%, 100% { transform: none; }
}
@keyframes la-table-cells-merge-low {
  0%, 48.18% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.73%, 58.18% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.09%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-table-cells-merge .la-table-cells-merge__fx-div, .la-table-cells-merge .la-table-cells-merge__fx-left, .la-table-cells-merge .la-table-cells-merge__fx-right, .la-table-cells-merge .la-table-cells-merge__fx-one, .la-table-cells-merge .la-table-cells-merge__up, .la-table-cells-merge .la-table-cells-merge__low { animation: none !important; } }
`

export function TableCellsMergeIcon({ size = 24, animate, className, ...props }: TableCellsMergeIconProps) {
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
      className={`la-table-cells-merge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M12 9V3" />
      <path d="M12 21v-6" />
      <path className="la-table-cells-merge__up" d="M3 9h18" />
      <path className="la-table-cells-merge__low" d="M3 15h18" />
      <path className="la-table-cells-merge__fx-div" pathLength={1} d="M12 9v3" />
      <path className="la-table-cells-merge__fx-div" pathLength={1} d="M12 15v-3" />
      <path className="la-table-cells-merge__fx-left" fill="currentColor" stroke="none" d="M3.7 9.7h7.3v4.6H3.7z" />
      <path className="la-table-cells-merge__fx-right" fill="currentColor" stroke="none" d="M13 9.7h7.3v4.6H13z" />
      <path className="la-table-cells-merge__fx-one" fill="currentColor" stroke="none" d="M3.7 9.7h16.6v4.6H3.7z" />
    </svg>
  )
}

export default TableCellsMergeIcon
