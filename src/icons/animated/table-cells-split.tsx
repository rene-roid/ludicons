import { type SVGProps, useId } from 'react'

export interface TableCellsSplitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One cell becomes two: the middle cell is lit from wall to wall and the divider is drawn up out of it like a blade;
// it comes down through the cell and stands between the halves as they part, and each half draws back to its own
// wall.
const css = `
.la-table-cells-split .la-table-cells-split__fx-one, .la-table-cells-split .la-table-cells-split__fx-left, .la-table-cells-split .la-table-cells-split__fx-right, .la-table-cells-split .la-table-cells-split__fx-lit { opacity: 0; }
.la-table-cells-split .la-table-cells-split__fx-lit { transform-box: view-box; transform-origin: 12px 12px; }
.la-table-cells-split .la-table-cells-split__fx-left { transform-box: view-box; transform-origin: 4px 12px; }
.la-table-cells-split .la-table-cells-split__fx-right { transform-box: view-box; transform-origin: 20px 12px; }
.la-table-cells-split:hover .la-table-cells-split__blade, .la-table-cells-split.la-on .la-table-cells-split__blade { animation: la-table-cells-split-blade 1.1s both; }
.la-table-cells-split:hover .la-table-cells-split__cut, .la-table-cells-split.la-on .la-table-cells-split__cut { animation: la-table-cells-split-blade 1.1s both; }
.la-table-cells-split:hover .la-table-cells-split__fx-lit, .la-table-cells-split.la-on .la-table-cells-split__fx-lit { animation: la-table-cells-split-lit 1.1s both; }
.la-table-cells-split:hover .la-table-cells-split__fx-one, .la-table-cells-split.la-on .la-table-cells-split__fx-one { animation: la-table-cells-split-one 1.1s both; }
.la-table-cells-split:hover .la-table-cells-split__fx-left, .la-table-cells-split.la-on .la-table-cells-split__fx-left { animation: la-table-cells-split-left 1.1s both; }
.la-table-cells-split:hover .la-table-cells-split__fx-right, .la-table-cells-split.la-on .la-table-cells-split__fx-right { animation: la-table-cells-split-right 1.1s both; }
.la-table-cells-split:hover .la-table-cells-split__all, .la-table-cells-split.la-on .la-table-cells-split__all { animation: la-table-cells-split-all 1.1s both; }
@keyframes la-table-cells-split-blade {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.09%, 26.36% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.73%, 100% { transform: none; }
}
@keyframes la-table-cells-split-lit {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2.73%, 34% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56% { opacity: 1; transform: scaleY(0); animation-timing-function: steps(1, end); }
  56.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-cells-split-one {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.73% { opacity: 1; animation-timing-function: steps(1, end); }
  32.82%, 100% { opacity: 0; }
}
@keyframes la-table-cells-split-left {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  32.82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 62% { opacity: 1; transform: scaleX(.75); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  88% { opacity: 1; transform: scaleX(0); animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-cells-split-right {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  32.82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 62% { opacity: 1; transform: scaleX(.75); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  88% { opacity: 1; transform: scaleX(0); animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-cells-split-all {
  0%, 32% { transform: none; animation-timing-function: ease-out; }
  37% { transform: translateY(1px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  60%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-table-cells-split .la-table-cells-split__blade, .la-table-cells-split .la-table-cells-split__cut, .la-table-cells-split .la-table-cells-split__fx-lit, .la-table-cells-split .la-table-cells-split__fx-one, .la-table-cells-split .la-table-cells-split__fx-left, .la-table-cells-split .la-table-cells-split__fx-right, .la-table-cells-split .la-table-cells-split__all { animation: none !important; } }
`

export function TableCellsSplitIcon({ size = 24, animate, className, ...props }: TableCellsSplitIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const underId = `la-table-cells-split-under-${uid}`
  const slitId = `la-table-cells-split-slit-${uid}`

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
      className={`la-table-cells-split${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={underId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-table-cells-split__fx-lit" fill="#000" stroke="none" d="M4 10h16v4H4z" />
        </mask>
        <mask id={slitId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-table-cells-split__cut" stroke="#000" strokeLinecap="butt" d="M12 15V9" />
        </mask>
      </defs>
      <g className="la-table-cells-split__all">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18" />
        <path d="M3 15h18" />
        <g mask={`url(#${underId})`}>
          <path className="la-table-cells-split__blade" d="M12 15V9" />
        </g>
        <g mask={`url(#${slitId})`}>
          <path className="la-table-cells-split__fx-one" fill="currentColor" stroke="none" d="M3.7 9.7h16.6v4.6H3.7z" />
        </g>
        <path className="la-table-cells-split__fx-left" fill="currentColor" stroke="none" d="M3.7 9.7h7.3v4.6H3.7z" />
        <path className="la-table-cells-split__fx-right" fill="currentColor" stroke="none" d="M13 9.7h7.3v4.6H13z" />
      </g>
    </svg>
  )
}

export default TableCellsSplitIcon
