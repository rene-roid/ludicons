import { type SVGProps, useId } from 'react'

export interface TableColumnsSplitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut here: the two halves of the table make room and a pair of scissors comes in at the dashed line; snip, snip,
// snip, it cuts its way down between the columns, eating the dashes as it goes, and the halves settle on either
// side of the cut.
const css = `
.la-table-columns-split .la-table-columns-split__fx-scissors { opacity: 0; }
.la-table-columns-split .la-table-columns-split__fx-scissors { transform-box: view-box; transform-origin: 0px 0px; }
.la-table-columns-split .la-table-columns-split__fx-scissors-l { transform-box: view-box; transform-origin: 0px 0px; }
.la-table-columns-split .la-table-columns-split__fx-scissors-r { transform-box: view-box; transform-origin: 0px 0px; }
.la-table-columns-split:hover .la-table-columns-split__first, .la-table-columns-split.la-on .la-table-columns-split__first { animation: la-table-columns-split-first 1.08s both; }
.la-table-columns-split:hover .la-table-columns-split__second, .la-table-columns-split.la-on .la-table-columns-split__second { animation: la-table-columns-split-second 1.08s both; }
.la-table-columns-split:hover .la-table-columns-split__fx-scissors, .la-table-columns-split.la-on .la-table-columns-split__fx-scissors { animation: la-table-columns-split-scissors 1.08s both; }
.la-table-columns-split:hover .la-table-columns-split__fx-scissors-l, .la-table-columns-split.la-on .la-table-columns-split__fx-scissors-l { animation: la-table-columns-split-scissors-l 1.08s both; }
.la-table-columns-split:hover .la-table-columns-split__fx-scissors-r, .la-table-columns-split.la-on .la-table-columns-split__fx-scissors-r { animation: la-table-columns-split-scissors-r 1.08s both; }
.la-table-columns-split:hover .la-table-columns-split__dash-1, .la-table-columns-split.la-on .la-table-columns-split__dash-1 { animation: la-table-columns-split-dash-1 1.08s both; }
.la-table-columns-split:hover .la-table-columns-split__dash-2, .la-table-columns-split.la-on .la-table-columns-split__dash-2 { animation: la-table-columns-split-dash-2 1.08s both; }
.la-table-columns-split:hover .la-table-columns-split__dash-3, .la-table-columns-split.la-on .la-table-columns-split__dash-3 { animation: la-table-columns-split-dash-3 1.08s both; }
.la-table-columns-split:hover .la-table-columns-split__dash-4, .la-table-columns-split.la-on .la-table-columns-split__dash-4 { animation: la-table-columns-split-dash-4 1.08s both; }
@keyframes la-table-columns-split-first {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.04%, 73.15% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.96%, 100% { transform: none; }
}
@keyframes la-table-columns-split-second {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.04%, 73.15% { transform: translateX(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.96%, 100% { transform: none; }
}
@keyframes la-table-columns-split-scissors {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5.56% { opacity: 1; transform: translate(14px, 5.5px) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.59%, 18.52% { opacity: 1; transform: translate(14px, 6px); animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  32.87%, 34.26% { opacity: 1; transform: translate(14px, 10.2px); animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  48.61%, 50% { opacity: 1; transform: translate(14px, 14.4px); animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  64.35%, 66.67% { opacity: 1; transform: translate(14px, 18.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.07% { opacity: 1; transform: translate(14px, 20.6px) scale(.2); animation-timing-function: steps(1, end); }
  74.17%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-columns-split-scissors-l {
  0%, 18.52% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.93%, 28.24% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33%, 34.26% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.67%, 43.98% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.07%, 50% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.41%, 100% { transform: none; }
}
@keyframes la-table-columns-split-scissors-r {
  0%, 18.52% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.93%, 28.24% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33%, 34.26% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.67%, 43.98% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.07%, 50% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.41%, 100% { transform: none; }
}
@keyframes la-table-columns-split-dash-1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.56% { opacity: 0; animation-timing-function: steps(1, end); }
  77.78%, 100% { opacity: 1; }
}
@keyframes la-table-columns-split-dash-2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20.37% { opacity: 0; animation-timing-function: steps(1, end); }
  82.41%, 100% { opacity: 1; }
}
@keyframes la-table-columns-split-dash-3 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  27.78% { opacity: 0; animation-timing-function: steps(1, end); }
  87.04%, 100% { opacity: 1; }
}
@keyframes la-table-columns-split-dash-4 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  43.52% { opacity: 0; animation-timing-function: steps(1, end); }
  91.67%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-table-columns-split .la-table-columns-split__first, .la-table-columns-split .la-table-columns-split__second, .la-table-columns-split .la-table-columns-split__fx-scissors, .la-table-columns-split .la-table-columns-split__fx-scissors-l, .la-table-columns-split .la-table-columns-split__fx-scissors-r, .la-table-columns-split .la-table-columns-split__dash-1, .la-table-columns-split .la-table-columns-split__dash-2, .la-table-columns-split .la-table-columns-split__dash-3, .la-table-columns-split .la-table-columns-split__dash-4 { animation: none !important; } }
`

export function TableColumnsSplitIcon({ size = 24, animate, className, ...props }: TableColumnsSplitIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const roomId = `la-table-columns-split-room-${uid}`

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
      className={`la-table-columns-split${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={roomId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-table-columns-split__fx-scissors">
          <g className="la-table-columns-split__fx-scissors-l">
          <path stroke="#000" strokeWidth="3.800" d="M-1.200-2.600 0 0v4.4" />
          <circle fill="#000" stroke="#000" strokeWidth="3" cx="-1.8" cy="-3.7" r="1.2" />
          </g>
          <g className="la-table-columns-split__fx-scissors-r">
          <path stroke="#000" strokeWidth="3.800" d="M1.200-2.600 0 0v4.4" />
          <circle fill="#000" stroke="#000" strokeWidth="3" cx="1.8" cy="-3.7" r="1.2" />
          </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#${roomId})`}>
        <g className="la-table-columns-split__first">
          <path d="M2 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H2" />
          <path d="M2 9h8" />
          <path d="M2 15h8" />
          <path d="M5 3v18" />
        </g>
        <g className="la-table-columns-split__second">
          <path d="M22 3h-2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2" />
          <path d="M22 9h-4" />
          <path d="M22 15h-4" />
        </g>
        <path className="la-table-columns-split__dash-1" d="M14 2v2" />
        <path className="la-table-columns-split__dash-2" d="M14 8v2" />
        <path className="la-table-columns-split__dash-3" d="M14 14v2" />
        <path className="la-table-columns-split__dash-4" d="M14 20v2" />
      </g>
      <g className="la-table-columns-split__fx-scissors">
        <g className="la-table-columns-split__fx-scissors-l">
          <path className="la-table-columns-split__fx-scissors-l-in" strokeWidth="1.8" d="M-1.200-2.600 0 0v4.4" />
          <circle className="la-table-columns-split__fx-scissors-l-in" strokeWidth="1.5" cx="-1.8" cy="-3.7" r="1.2" />
        </g>
        <g className="la-table-columns-split__fx-scissors-r">
          <path className="la-table-columns-split__fx-scissors-r-in" strokeWidth="1.8" d="M1.200-2.600 0 0v4.4" />
          <circle className="la-table-columns-split__fx-scissors-r-in" strokeWidth="1.5" cx="1.8" cy="-3.7" r="1.2" />
        </g>
      </g>
    </svg>
  )
}

export default TableColumnsSplitIcon
