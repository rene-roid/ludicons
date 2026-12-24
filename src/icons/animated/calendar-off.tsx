import { type SVGProps } from 'react'

export interface CalendarOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Called off: the slash pulls back into its corner and the calendar heals behind it, a page is turned up over the
// rings, and the slash comes down across the fresh one and cuts it through again.
const css = `
.la-calendar-off .la-calendar-off__head { transform-box: view-box; transform-origin: 12px 9px; }
.la-calendar-off .la-calendar-off__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-off .la-calendar-off__fx-head { transform-box: view-box; transform-origin: 12px 9px; }
.la-calendar-off .la-calendar-off__fx-br { opacity: 0; }
.la-calendar-off .la-calendar-off__fx-head { opacity: 0; }
.la-calendar-off .la-calendar-off__fx-ring { opacity: 0; }
.la-calendar-off .la-calendar-off__fx-tl { opacity: 0; }
.la-calendar-off:hover .la-calendar-off__page, .la-calendar-off.la-on .la-calendar-off__page { animation: la-calendar-off-page 0.95s both; }
.la-calendar-off:hover .la-calendar-off__fx-leaf, .la-calendar-off.la-on .la-calendar-off__fx-leaf { animation: la-calendar-off-fx-leaf 0.95s both; }
.la-calendar-off:hover .la-calendar-off__slash, .la-calendar-off.la-on .la-calendar-off__slash { animation: la-calendar-off-slash 0.95s both; }
.la-calendar-off:hover .la-calendar-off__fx-br, .la-calendar-off.la-on .la-calendar-off__fx-br { animation: la-calendar-off-fx-br 0.95s both; }
.la-calendar-off:hover .la-calendar-off__head, .la-calendar-off.la-on .la-calendar-off__head { animation: la-calendar-off-head 0.95s both; }
.la-calendar-off:hover .la-calendar-off__fx-head, .la-calendar-off.la-on .la-calendar-off__fx-head { animation: la-calendar-off-fx-head 0.95s both; }
.la-calendar-off:hover .la-calendar-off__fx-ring, .la-calendar-off.la-on .la-calendar-off__fx-ring { animation: la-calendar-off-fx-ring 0.95s both; }
.la-calendar-off:hover .la-calendar-off__fx-tl, .la-calendar-off.la-on .la-calendar-off__fx-tl { animation: la-calendar-off-fx-tl 0.95s both; }
@keyframes la-calendar-off-page {
  0%, 52.63% { transform: none; animation-timing-function: ease-out; }
  57.89% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  76.84%, 100% { transform: none; }
}
@keyframes la-calendar-off-fx-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  15.79% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  27.71% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  52.63% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  53.68%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  14.74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  14.84% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  58.95% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  74.74%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-calendar-off-fx-br {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.16% { opacity: 1; animation-timing-function: steps(1, end); }
  73.68%, 100% { opacity: 0; }
}
@keyframes la-calendar-off-head {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7.89% { opacity: 0; animation-timing-function: steps(1, end); }
  68.21%, 100% { opacity: 1; }
}
@keyframes la-calendar-off-fx-head {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  7.89% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  13.68% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  27.71% { opacity: 1; transform: translateY(-1px) scaleX(1); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  52.63% { opacity: 1; transform: translateY(-6px) scaleX(.86); animation-timing-function: steps(1, end); }
  52.74% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  68.21%, 100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-off-fx-ring {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.53% { opacity: 1; animation-timing-function: steps(1, end); }
  65.47%, 100% { opacity: 0; }
}
@keyframes la-calendar-off-fx-tl {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.79% { opacity: 1; animation-timing-function: steps(1, end); }
  64%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-off .la-calendar-off__page, .la-calendar-off .la-calendar-off__fx-leaf, .la-calendar-off .la-calendar-off__slash, .la-calendar-off .la-calendar-off__fx-br, .la-calendar-off .la-calendar-off__head, .la-calendar-off .la-calendar-off__fx-head, .la-calendar-off .la-calendar-off__fx-ring, .la-calendar-off .la-calendar-off__fx-tl { animation: none !important; } }
`

export function CalendarOffIcon({ size = 24, animate, className, ...props }: CalendarOffIconProps) {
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
      className={`la-calendar-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calendar-off__page">
        <path d="M16 2v3" />
        <g className="la-calendar-off__head">
          <path d="M21 9h-5.5" />
          <path d="M3 9h6" />
        </g>
        <path d="M3.586 3.586A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.414-.586" />
        <path d="M8.656 3H19a2 2 0 0 1 2 2v10.344" />
        <path className="la-calendar-off__fx-br" d="M21 15.344V19a2 2 0 0 1-.586 1.414" />
        <path className="la-calendar-off__fx-head" d="M3 9h18" />
        <path className="la-calendar-off__fx-ring" d="M8 2v3" />
        <path className="la-calendar-off__fx-tl" d="M3.586 3.586A2 2 0 0 1 5 3h3.656" />
        <path className="la-calendar-off__fx-leaf" d="M3.5 21h17" />
      </g>
      <path className="la-calendar-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CalendarOffIcon
