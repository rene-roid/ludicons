import { type SVGProps, useId } from 'react'

export interface TableRowsSplitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut here: the two halves of the table make room and a pair of scissors comes in at the dashed line; snip, snip,
// snip, it cuts its way across between the rows, eating the dashes as it goes, and the halves settle on either side
// of the cut.
const css = `
.la-table-rows-split .la-table-rows-split__fx-scissors { opacity: 0; }
.la-table-rows-split .la-table-rows-split__fx-scissors { transform-box: view-box; transform-origin: 0px 0px; }
.la-table-rows-split .la-table-rows-split__fx-scissors-l { transform-box: view-box; transform-origin: 0px 0px; }
.la-table-rows-split .la-table-rows-split__fx-scissors-r { transform-box: view-box; transform-origin: 0px 0px; }
.la-table-rows-split:hover .la-table-rows-split__first, .la-table-rows-split.la-on .la-table-rows-split__first { animation: la-table-rows-split-first 1.08s both; }
.la-table-rows-split:hover .la-table-rows-split__second, .la-table-rows-split.la-on .la-table-rows-split__second { animation: la-table-rows-split-second 1.08s both; }
.la-table-rows-split:hover .la-table-rows-split__fx-scissors, .la-table-rows-split.la-on .la-table-rows-split__fx-scissors { animation: la-table-rows-split-scissors 1.08s both; }
.la-table-rows-split:hover .la-table-rows-split__fx-scissors-l, .la-table-rows-split.la-on .la-table-rows-split__fx-scissors-l { animation: la-table-rows-split-scissors-l 1.08s both; }
.la-table-rows-split:hover .la-table-rows-split__fx-scissors-r, .la-table-rows-split.la-on .la-table-rows-split__fx-scissors-r { animation: la-table-rows-split-scissors-r 1.08s both; }
.la-table-rows-split:hover .la-table-rows-split__dash-1, .la-table-rows-split.la-on .la-table-rows-split__dash-1 { animation: la-table-rows-split-dash-1 1.08s both; }
.la-table-rows-split:hover .la-table-rows-split__dash-2, .la-table-rows-split.la-on .la-table-rows-split__dash-2 { animation: la-table-rows-split-dash-2 1.08s both; }
.la-table-rows-split:hover .la-table-rows-split__dash-3, .la-table-rows-split.la-on .la-table-rows-split__dash-3 { animation: la-table-rows-split-dash-3 1.08s both; }
.la-table-rows-split:hover .la-table-rows-split__dash-4, .la-table-rows-split.la-on .la-table-rows-split__dash-4 { animation: la-table-rows-split-dash-4 1.08s both; }
@keyframes la-table-rows-split-first {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.04%, 73.15% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.96%, 100% { transform: none; }
}
@keyframes la-table-rows-split-second {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.04%, 73.15% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.96%, 100% { transform: none; }
}
@keyframes la-table-rows-split-scissors {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5.56% { opacity: 1; transform: translate(5.5px, 10px) rotate(-90deg) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.59%, 18.52% { opacity: 1; transform: translate(6px, 10px) rotate(-90deg); animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  32.87%, 34.26% { opacity: 1; transform: translate(10.2px, 10px) rotate(-90deg); animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  48.61%, 50% { opacity: 1; transform: translate(14.4px, 10px) rotate(-90deg); animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  64.35%, 66.67% { opacity: 1; transform: translate(18.6px, 10px) rotate(-90deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.07% { opacity: 1; transform: translate(20.6px, 10px) rotate(-90deg) scale(.2); animation-timing-function: steps(1, end); }
  74.17%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-rows-split-scissors-l {
  0%, 18.52% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.93%, 28.24% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33%, 34.26% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.67%, 43.98% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.07%, 50% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.41%, 100% { transform: none; }
}
@keyframes la-table-rows-split-scissors-r {
  0%, 18.52% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.93%, 28.24% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33%, 34.26% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.67%, 43.98% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.07%, 50% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.41%, 100% { transform: none; }
}
@keyframes la-table-rows-split-dash-1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.56% { opacity: 0; animation-timing-function: steps(1, end); }
  77.78%, 100% { opacity: 1; }
}
@keyframes la-table-rows-split-dash-2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20.37% { opacity: 0; animation-timing-function: steps(1, end); }
  82.41%, 100% { opacity: 1; }
}
@keyframes la-table-rows-split-dash-3 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  27.78% { opacity: 0; animation-timing-function: steps(1, end); }
  87.04%, 100% { opacity: 1; }
}
@keyframes la-table-rows-split-dash-4 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  43.52% { opacity: 0; animation-timing-function: steps(1, end); }
  91.67%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-table-rows-split .la-table-rows-split__first, .la-table-rows-split .la-table-rows-split__second, .la-table-rows-split .la-table-rows-split__fx-scissors, .la-table-rows-split .la-table-rows-split__fx-scissors-l, .la-table-rows-split .la-table-rows-split__fx-scissors-r, .la-table-rows-split .la-table-rows-split__dash-1, .la-table-rows-split .la-table-rows-split__dash-2, .la-table-rows-split .la-table-rows-split__dash-3, .la-table-rows-split .la-table-rows-split__dash-4 { animation: none !important; } }
`

export function TableRowsSplitIcon({ size = 24, animate, className, ...props }: TableRowsSplitIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const roomId = `la-table-rows-split-room-${uid}`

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
      className={`la-table-rows-split${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={roomId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-table-rows-split__fx-scissors">
          <g className="la-table-rows-split__fx-scissors-l">
          <path stroke="#000" strokeWidth="3.800" d="M-1.200-2.600 0 0v4.4" />
          <circle fill="#000" stroke="#000" strokeWidth="3" cx="-1.8" cy="-3.7" r="1.2" />
          </g>
          <g className="la-table-rows-split__fx-scissors-r">
          <path stroke="#000" strokeWidth="3.800" d="M1.200-2.600 0 0v4.4" />
          <circle fill="#000" stroke="#000" strokeWidth="3" cx="1.8" cy="-3.7" r="1.2" />
          </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#${roomId})`}>
        <g className="la-table-rows-split__first">
          <path d="M3 2v2a2 2 45 0 0 2 2h14a2 2 135 0 0 2-2V2" />
          <path d="M9 2v4" />
          <path d="M15 2v4" />
        </g>
        <g className="la-table-rows-split__second">
          <path d="M3 22v-6a2 2 135 0 1 2-2h14a2 2 45 0 1 2 2v6" />
          <path d="M3 19h18" />
          <path d="M9 22v-8" />
          <path d="M15 22v-8" />
        </g>
        <path className="la-table-rows-split__dash-1" d="M2 10h2" />
        <path className="la-table-rows-split__dash-2" d="M8 10h2" />
        <path className="la-table-rows-split__dash-3" d="M14 10h2" />
        <path className="la-table-rows-split__dash-4" d="M20 10h2" />
      </g>
      <g className="la-table-rows-split__fx-scissors">
        <g className="la-table-rows-split__fx-scissors-l">
          <path className="la-table-rows-split__fx-scissors-l-in" strokeWidth="1.8" d="M-1.200-2.600 0 0v4.4" />
          <circle className="la-table-rows-split__fx-scissors-l-in" strokeWidth="1.5" cx="-1.8" cy="-3.7" r="1.2" />
        </g>
        <g className="la-table-rows-split__fx-scissors-r">
          <path className="la-table-rows-split__fx-scissors-r-in" strokeWidth="1.8" d="M1.200-2.600 0 0v4.4" />
          <circle className="la-table-rows-split__fx-scissors-r-in" strokeWidth="1.5" cx="1.8" cy="-3.7" r="1.2" />
        </g>
      </g>
    </svg>
  )
}

export default TableRowsSplitIcon
