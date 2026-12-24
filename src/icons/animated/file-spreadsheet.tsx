import { useId, type SVGProps } from 'react'

export interface FileSpreadsheetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Autosum: the first cell is selected, the selection is dragged across the row and down to the last one, all four cells in one
// solid block, and with a snap the lot is a big bold sigma, the total; then the cells are filled in again one by one.
const css = `
.la-file-spreadsheet__fx-sum { transform-box: view-box; transform-origin: 12px 15px; }
.la-file-spreadsheet__fx-pick-1, .la-file-spreadsheet__fx-pick-2, .la-file-spreadsheet__fx-pick-4, .la-file-spreadsheet__fx-sum { opacity: 0; }
.la-file-spreadsheet:hover .la-file-spreadsheet__cell-1, .la-file-spreadsheet.la-on .la-file-spreadsheet__cell-1 { animation: la-file-spreadsheet-cell-1 1.2s both; }
.la-file-spreadsheet:hover .la-file-spreadsheet__cell-2, .la-file-spreadsheet.la-on .la-file-spreadsheet__cell-2 { animation: la-file-spreadsheet-cell-2 1.2s both; }
.la-file-spreadsheet:hover .la-file-spreadsheet__cell-3, .la-file-spreadsheet.la-on .la-file-spreadsheet__cell-3 { animation: la-file-spreadsheet-cell-3 1.2s both; }
.la-file-spreadsheet:hover .la-file-spreadsheet__cell-4, .la-file-spreadsheet.la-on .la-file-spreadsheet__cell-4 { animation: la-file-spreadsheet-cell-4 1.2s both; }
.la-file-spreadsheet:hover .la-file-spreadsheet__fx-pick-1, .la-file-spreadsheet.la-on .la-file-spreadsheet__fx-pick-1 { animation: la-file-spreadsheet-pick-1 1.2s both; }
.la-file-spreadsheet:hover .la-file-spreadsheet__fx-pick-2, .la-file-spreadsheet.la-on .la-file-spreadsheet__fx-pick-2 { animation: la-file-spreadsheet-pick-2 1.2s both; }
.la-file-spreadsheet:hover .la-file-spreadsheet__fx-pick-4, .la-file-spreadsheet.la-on .la-file-spreadsheet__fx-pick-4 { animation: la-file-spreadsheet-pick-4 1.2s both; }
.la-file-spreadsheet:hover .la-file-spreadsheet__fx-sum, .la-file-spreadsheet.la-on .la-file-spreadsheet__fx-sum { animation: la-file-spreadsheet-sum 1.2s both; }
@keyframes la-file-spreadsheet-cell-1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6% { opacity: 0; animation-timing-function: steps(1, end); }
  80% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-spreadsheet-cell-2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  17% { opacity: 0; animation-timing-function: steps(1, end); }
  84% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-spreadsheet-cell-3 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  28% { opacity: 0; animation-timing-function: steps(1, end); }
  88% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-spreadsheet-cell-4 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  28% { opacity: 0; animation-timing-function: steps(1, end); }
  92% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-spreadsheet-pick-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; animation-timing-function: steps(1, end); }
  17% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-spreadsheet-pick-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17% { opacity: 1; animation-timing-function: steps(1, end); }
  28% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-spreadsheet-pick-4 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  28% { opacity: 1; animation-timing-function: steps(1, end); }
  45% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-spreadsheet-sum {
  0%, 45% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  45.1% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; transform: scale(.4); }
}
@media (prefers-reduced-motion: reduce) { .la-file-spreadsheet .la-file-spreadsheet__cell-1, .la-file-spreadsheet .la-file-spreadsheet__cell-2, .la-file-spreadsheet .la-file-spreadsheet__cell-3, .la-file-spreadsheet .la-file-spreadsheet__cell-4, .la-file-spreadsheet .la-file-spreadsheet__fx-pick-1, .la-file-spreadsheet .la-file-spreadsheet__fx-pick-2, .la-file-spreadsheet .la-file-spreadsheet__fx-pick-4, .la-file-spreadsheet .la-file-spreadsheet__fx-sum { animation: none !important; } }
`

export function FileSpreadsheetIcon({ size = 24, animate, className, ...props }: FileSpreadsheetIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-file-spreadsheet${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-file-spreadsheet-cells-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M8 13h2M14 13h2M8 17h2M14 17h2" stroke="#000" />
        </mask>
      </defs>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-spreadsheet__cell-1" d="M8 13h2" />
      <path className="la-file-spreadsheet__cell-2" d="M14 13h2" />
      <path className="la-file-spreadsheet__cell-3" d="M8 17h2" />
      <path className="la-file-spreadsheet__cell-4" d="M14 17h2" />
      <g mask={`url(#la-file-spreadsheet-cells-${id})`} fill="currentColor" stroke="none">
        <rect className="la-file-spreadsheet__fx-pick-1" x="6" y="11" width="6" height="4" rx=".8" />
        <rect className="la-file-spreadsheet__fx-pick-2" x="6" y="11" width="12" height="4" rx=".8" />
        <rect className="la-file-spreadsheet__fx-pick-4" x="6" y="11" width="12" height="8" rx=".8" />
      </g>
      <path className="la-file-spreadsheet__fx-sum" strokeWidth={2.6} d="M15.8 12.3V11H8.4l3.8 4-3.8 4h7.4v-1.3" />
    </svg>
  )
}

export default FileSpreadsheetIcon
