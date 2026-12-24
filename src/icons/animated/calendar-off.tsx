import { type SVGProps, useId } from 'react'

export interface CalendarOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Called off: the slash pulls back up and the calendar heals whole behind it; a page is turned over the rings, and
// the next one is half way up when the slash comes back down and strikes it through. The page hangs there cut, then
// drops flat again, unturned.
const css = `
.la-calendar-off .la-calendar-off__fx-br, .la-calendar-off .la-calendar-off__fx-head, .la-calendar-off .la-calendar-off__fx-ring, .la-calendar-off .la-calendar-off__fx-tl, .la-calendar-off .la-calendar-off__fx-leaf { opacity: 0; }
.la-calendar-off .la-calendar-off__fx-leaf { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-off:hover .la-calendar-off__thud, .la-calendar-off.la-on .la-calendar-off__thud { animation: la-calendar-off-thud 1.2s both; }
.la-calendar-off:hover .la-calendar-off__page, .la-calendar-off.la-on .la-calendar-off__page { animation: la-calendar-off-page 1.2s both; }
.la-calendar-off:hover .la-calendar-off__slash, .la-calendar-off.la-on .la-calendar-off__slash { animation: la-calendar-off-slash 1.2s both; }
.la-calendar-off:hover .la-calendar-off__fx-br, .la-calendar-off.la-on .la-calendar-off__fx-br { animation: la-calendar-off-br 1.2s both; }
.la-calendar-off:hover .la-calendar-off__fx-ring, .la-calendar-off.la-on .la-calendar-off__fx-ring { animation: la-calendar-off-ring 1.2s both; }
.la-calendar-off:hover .la-calendar-off__fx-tl, .la-calendar-off.la-on .la-calendar-off__fx-tl { animation: la-calendar-off-tl 1.2s both; }
.la-calendar-off:hover .la-calendar-off__head, .la-calendar-off.la-on .la-calendar-off__head { animation: la-calendar-off-head 1.2s both; }
.la-calendar-off:hover .la-calendar-off__fx-head, .la-calendar-off.la-on .la-calendar-off__fx-head { animation: la-calendar-off-fx-head 1.2s both; }
.la-calendar-off:hover .la-calendar-off__fx-leaf, .la-calendar-off.la-on .la-calendar-off__fx-leaf { animation: la-calendar-off-leaf 1.2s both; }
.la-calendar-off:hover .la-calendar-off__gap, .la-calendar-off.la-on .la-calendar-off__gap { animation: la-calendar-off-gap 1.2s both; }
@keyframes la-calendar-off-thud {
  0%, 58.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.08% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.17%, 100% { transform: none; }
}
@keyframes la-calendar-off-page {
  0%, 40% { transform: none; animation-timing-function: ease-out; }
  43.75% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  59.17%, 100% { transform: none; }
}
@keyframes la-calendar-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.58% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  10% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  50.42% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.33%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-calendar-off-br {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  57.67%, 100% { opacity: 0; }
}
@keyframes la-calendar-off-ring {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.17% { opacity: 1; animation-timing-function: steps(1, end); }
  54.83%, 100% { opacity: 0; }
}
@keyframes la-calendar-off-tl {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.83% { opacity: 1; animation-timing-function: steps(1, end); }
  53.33%, 100% { opacity: 0; }
}
@keyframes la-calendar-off-head {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7.5% { opacity: 0; animation-timing-function: steps(1, end); }
  55.83%, 100% { opacity: 1; }
}
@keyframes la-calendar-off-fx-head {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  7.5%, 10% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  22.58% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  35.83% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  36.17% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  40%, 41.25% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  50% { opacity: 1; transform: translateY(-1px); animation-timing-function: steps(1, end); }
  55.83%, 100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-off-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  12.42% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  22.58% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  40% { opacity: 1; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  40.83% { opacity: 0; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  41.25% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  53.33%, 69.17% { opacity: 1; transform: translateY(-6.6px) skewY(-13deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.17% { opacity: 1; transform: translateY(-0.4px) skewY(0deg); animation-timing-function: steps(1, end); }
  79.58%, 100% { opacity: 0; transform: translateY(-0.4px) skewY(0deg); }
}
@keyframes la-calendar-off-gap {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  55.42%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-off .la-calendar-off__thud, .la-calendar-off .la-calendar-off__page, .la-calendar-off .la-calendar-off__slash, .la-calendar-off .la-calendar-off__fx-br, .la-calendar-off .la-calendar-off__fx-ring, .la-calendar-off .la-calendar-off__fx-tl, .la-calendar-off .la-calendar-off__head, .la-calendar-off .la-calendar-off__fx-head, .la-calendar-off .la-calendar-off__fx-leaf, .la-calendar-off .la-calendar-off__gap { animation: none !important; } }
`

export function CalendarOffIcon({ size = 24, animate, className, ...props }: CalendarOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const tornId = `la-calendar-off-torn-${uid}`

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
      <defs>
        <mask id={tornId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-calendar-off__gap" stroke="#000" strokeWidth="5.6" d="m2 2 20 20" />
        </mask>
      </defs>
      <g className="la-calendar-off__thud">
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
          <g mask={`url(#${tornId})`}>
            <path className="la-calendar-off__fx-leaf" d="M3.5 21h17" />
          </g>
        </g>
        <path className="la-calendar-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default CalendarOffIcon
