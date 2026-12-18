import type { SVGProps } from 'react'

export interface CircleListIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flicked: the ring is a round window onto a long list. A finger pulls the rows down a little, then flicks them: the
// list shoots up and coasts to a stop a page later, the three rows fading out as they near the top of the window while
// the next page of rows (props) fades in from the bottom and slows into their places. Each row (bullet and bar) fades
// as one piece by where it is: solid within 5.3u of the centre line, gone by 6.9u, so no row ever reaches the ring or
// is cut into slivers. The fades are sampled from the scroll's own easing every .5%. The next page starts 6u below the
// last row (14u down), so at both ends of the scroll every row out of place is invisible; on the last frame the list
// hands back to its own rows, which look identical.
const css = `
.la-circle-list .la-circle-list__fx-row-4, .la-circle-list .la-circle-list__fx-row-5, .la-circle-list .la-circle-list__fx-row-6 { opacity: 0; }
.la-circle-list:hover .la-circle-list__rows, .la-circle-list.la-on .la-circle-list__rows { animation: la-circle-list-flick 1s both; }
.la-circle-list:hover .la-circle-list__row-1, .la-circle-list.la-on .la-circle-list__row-1 { animation: la-circle-list-row-1 1s linear both; }
.la-circle-list:hover .la-circle-list__row-2, .la-circle-list.la-on .la-circle-list__row-2 { animation: la-circle-list-row-2 1s linear both; }
.la-circle-list:hover .la-circle-list__row-3, .la-circle-list.la-on .la-circle-list__row-3 { animation: la-circle-list-row-3 1s linear both; }
.la-circle-list:hover .la-circle-list__fx-row-4, .la-circle-list.la-on .la-circle-list__fx-row-4 { animation: la-circle-list-row-4 1s linear both; }
.la-circle-list:hover .la-circle-list__fx-row-5, .la-circle-list.la-on .la-circle-list__fx-row-5 { animation: la-circle-list-row-5 1s linear both; }
.la-circle-list:hover .la-circle-list__fx-row-6, .la-circle-list.la-on .la-circle-list__fx-row-6 { animation: la-circle-list-row-6 1s linear both; }
@keyframes la-circle-list-flick {
  0% { transform: none; animation-timing-function: cubic-bezier(.42, 0, .58, 1); }
  14%, 17% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.25, .7, .3, 1); }
  84%, 99.9% { transform: translateY(-14px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-circle-list-row-1 {
  0% { opacity: 1; }
  20.5% { opacity: 1; }
  21% { opacity: 0.95; }
  23% { opacity: 0.15; }
  23.5% { opacity: 0; }
  99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-circle-list-row-2 {
  0% { opacity: 1; }
  27% { opacity: 1; }
  27.5% { opacity: 0.93; }
  30% { opacity: 0.08; }
  30.5% { opacity: 0; }
  99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-circle-list-row-3 {
  0% { opacity: 1; }
  35.5% { opacity: 1; }
  36% { opacity: 0.95; }
  41% { opacity: 0.02; }
  41.5% { opacity: 0; }
  99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-circle-list-row-4 {
  0% { opacity: 0; }
  23.5% { opacity: 0; }
  24% { opacity: 0.12; }
  26% { opacity: 0.89; }
  26.5% { opacity: 1; }
  99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-circle-list-row-5 {
  0% { opacity: 0; }
  30.5% { opacity: 0; }
  31% { opacity: 0.11; }
  34% { opacity: 0.95; }
  34.5% { opacity: 1; }
  99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-circle-list-row-6 {
  0% { opacity: 0; }
  42% { opacity: 0; }
  51.5% { opacity: 0.98; }
  52% { opacity: 1; }
  99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-list .la-circle-list__rows, .la-circle-list .la-circle-list__row-1, .la-circle-list .la-circle-list__row-2, .la-circle-list .la-circle-list__row-3, .la-circle-list .la-circle-list__fx-row-4, .la-circle-list .la-circle-list__fx-row-5, .la-circle-list .la-circle-list__fx-row-6 { animation: none !important; } }
`

export function CircleListIcon({ size = 24, animate, className, ...props }: CircleListIconProps) {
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
      className={`la-circle-list${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-list__rows">
        <g className="la-circle-list__row-1">
          <path d="M12 8h4" />
          <path d="M8 8h.01" />
        </g>
        <g className="la-circle-list__row-2">
          <path d="M12 12h4" />
          <path d="M8 12h.01" />
        </g>
        <g className="la-circle-list__row-3">
          <path d="M12 16h4" />
          <path d="M8 16h.01" />
        </g>
        {/* the next page of the list, waiting below the window */}
        <path className="la-circle-list__fx-row-4" d="M12 22h4" />
        <path className="la-circle-list__fx-row-4" d="M8 22h.01" />
        <path className="la-circle-list__fx-row-5" d="M12 26h4" />
        <path className="la-circle-list__fx-row-5" d="M8 26h.01" />
        <path className="la-circle-list__fx-row-6" d="M12 30h4" />
        <path className="la-circle-list__fx-row-6" d="M8 30h.01" />
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleListIcon
