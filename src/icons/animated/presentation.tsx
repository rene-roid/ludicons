import { useId, type SVGProps } from 'react'

export interface PresentationIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Next slide, please: a pie chart comes up and its slice pops out, then a bar chart grows bar by bar, then a dark slide where the
// sales line shoots up into an arrow; the last slide rolls away and the board is blank for the next speaker.
const css = `
.la-presentation .la-presentation__fx-pie, .la-presentation .la-presentation__fx-bars, .la-presentation .la-presentation__fx-boom { opacity: 0; }
.la-presentation:hover .la-presentation__fx-pie, .la-presentation.la-on .la-presentation__fx-pie { animation: la-presentation-pie-on 1.25s steps(1, end) both, la-presentation-pie 1.25s both; }
.la-presentation:hover .la-presentation__fx-pie-slice, .la-presentation.la-on .la-presentation__fx-pie-slice { animation: la-presentation-slice 1.25s both; }
.la-presentation:hover .la-presentation__fx-bars, .la-presentation.la-on .la-presentation__fx-bars { animation: la-presentation-bars-on 1.25s steps(1, end) both, la-presentation-bars 1.25s both; }
.la-presentation:hover .la-presentation__fx-bars-a, .la-presentation.la-on .la-presentation__fx-bars-a { animation: la-presentation-bar-a 1.25s both; }
.la-presentation:hover .la-presentation__fx-bars-b, .la-presentation.la-on .la-presentation__fx-bars-b { animation: la-presentation-bar-b 1.25s both; }
.la-presentation:hover .la-presentation__fx-bars-c, .la-presentation.la-on .la-presentation__fx-bars-c { animation: la-presentation-bar-c 1.25s both; }
.la-presentation:hover .la-presentation__fx-boom, .la-presentation.la-on .la-presentation__fx-boom { animation: la-presentation-boom-on 1.25s steps(1, end) both, la-presentation-boom 1.25s both; }
.la-presentation:hover .la-presentation__line, .la-presentation.la-on .la-presentation__line { animation: la-presentation-line 1.25s both; }
.la-presentation:hover .la-presentation__tip, .la-presentation.la-on .la-presentation__tip { animation: la-presentation-tip 1.25s steps(1, end) both; }
@keyframes la-presentation-pie-on {
  0% { opacity: 0; }
  2.4% { opacity: 1; }
  38.4%, 100% { opacity: 0; }
}
@keyframes la-presentation-pie {
  0%, 2.4% { transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.2%, 28.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.6%, 100% { transform: translateY(-13px); }
}
@keyframes la-presentation-slice {
  0%, 12.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.8% { transform: translate(1.3px, -1.3px); }
  100% { transform: translate(1.3px, -1.3px); }
}
@keyframes la-presentation-bars-on {
  0% { opacity: 0; }
  28.8% { opacity: 1; }
  68.8%, 100% { opacity: 0; }
}
@keyframes la-presentation-bars {
  0%, 28.8% { transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.6%, 59.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 100% { transform: translateY(-13px); }
}
@keyframes la-presentation-bar-a {
  0%, 33.6% { transform: translateY(10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: none; }
  100% { transform: none; }
}
@keyframes la-presentation-bar-b {
  0%, 39.2% { transform: translateY(10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.6% { transform: none; }
  100% { transform: none; }
}
@keyframes la-presentation-bar-c {
  0%, 44.8% { transform: translateY(10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.2% { transform: none; }
  100% { transform: none; }
}
@keyframes la-presentation-boom-on {
  0% { opacity: 0; }
  59.2% { opacity: 1; }
  97.6%, 100% { opacity: 0; }
}
@keyframes la-presentation-boom {
  0%, 59.2% { transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 88.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97.6%, 100% { transform: translateY(-13px); }
}
@keyframes la-presentation-line {
  0%, 64.8% { stroke-dasharray: .08 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  77.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-presentation-tip {
  0% { opacity: 0; }
  75.2% { opacity: 1; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-presentation .la-presentation__fx-pie, .la-presentation .la-presentation__fx-pie-slice, .la-presentation .la-presentation__fx-bars, .la-presentation .la-presentation__fx-bars-a, .la-presentation .la-presentation__fx-bars-b, .la-presentation .la-presentation__fx-bars-c, .la-presentation .la-presentation__fx-boom, .la-presentation .la-presentation__line, .la-presentation .la-presentation__tip { animation: none !important; } }
`

export function PresentationIcon({ size = 24, animate, className, ...props }: PresentationIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const boardId = `la-presentation-board-${uid}`
  const chartId = `la-presentation-chart-${uid}`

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
      className={`la-presentation${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={boardId}><path d="M3.5 3.5h17V14a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 14z" /></clipPath>
        <mask id={chartId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-presentation__line" pathLength={1} stroke="black" d="m6 12.8 3.6-3.4 2.8 2.4L18 6.4" />
          <path className="la-presentation__tip" stroke="black" d="M14.4 6.2H18v3.6" />
        </mask>
      </defs>
      <path d="M2 3h20" />
      <g clipPath={`url(#${boardId})`} fill="currentColor" stroke="none">
        <g className="la-presentation__fx-pie">
          <path className="la-presentation__fx-pie-rest" d="M11.3 5.6a4.3 4.3 0 1 0 4.3 4.3h-4.3z" />
          <path className="la-presentation__fx-pie-slice" d="M11.6 9.6V5.3a4.3 4.3 0 0 1 4.3 4.3z" />
        </g>
        <g className="la-presentation__fx-bars">
          <path className="la-presentation__fx-bars-a" d="M5.6 11.2h3V16h-3z" />
          <path className="la-presentation__fx-bars-b" d="M10.5 8.8h3V16h-3z" />
          <path className="la-presentation__fx-bars-c" d="M15.4 5.6h3V16h-3z" />
        </g>
        <g className="la-presentation__fx-boom">
          <path mask={`url(#${chartId})`} className="la-presentation__fx-boom-slide" d="M3 3h18v13H3z" />
        </g>
      </g>
      <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
      <path d="m7 21 5-5 5 5" />
    </svg>
  )
}

export default PresentationIcon
