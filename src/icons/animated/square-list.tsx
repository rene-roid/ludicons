import type { SVGProps } from 'react'

export interface SquareListIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flicked: the box is a window onto a long list. A finger pulls the rows down a little, then flicks them: the
// list scrolls up three rows and coasts to a stop, each row fading out as it nears the top of the window while the
// next rows (props) fade in from the bottom and slow into their places. Each row (bullet and bar) fades as one piece by
// where it is: solid within 6u of the centre line, gone by 7u, so three solid rows travel together most of the time,
// and no row ever reaches the box. The fades are sampled from the scroll's own easing every .5%. On the last frame
// the list hands back to its own rows, which look identical.
const css = `
.la-square-list .la-square-list__fx-row-4, .la-square-list .la-square-list__fx-row-5, .la-square-list .la-square-list__fx-row-6 { opacity: 0; }
.la-square-list:hover .la-square-list__rows, .la-square-list.la-on .la-square-list__rows { animation: la-square-list-flick .9s both; }
.la-square-list:hover .la-square-list__row-1, .la-square-list.la-on .la-square-list__row-1 { animation: la-square-list-row-1 .9s linear both; }
.la-square-list:hover .la-square-list__row-2, .la-square-list.la-on .la-square-list__row-2 { animation: la-square-list-row-2 .9s linear both; }
.la-square-list:hover .la-square-list__row-3, .la-square-list.la-on .la-square-list__row-3 { animation: la-square-list-row-3 .9s linear both; }
.la-square-list:hover .la-square-list__fx-row-4, .la-square-list.la-on .la-square-list__fx-row-4 { animation: la-square-list-row-4 .9s linear both; }
.la-square-list:hover .la-square-list__fx-row-5, .la-square-list.la-on .la-square-list__fx-row-5 { animation: la-square-list-row-5 .9s linear both; }
.la-square-list:hover .la-square-list__fx-row-6, .la-square-list.la-on .la-square-list__fx-row-6 { animation: la-square-list-row-6 .9s linear both; }
@keyframes la-square-list-flick {
  0% { transform: none; animation-timing-function: cubic-bezier(.42, 0, .58, 1); }
  13% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.25, .6, .4, 1); }
  85%, 99.9% { transform: translateY(-12px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-square-list-row-1 {
  0% { opacity: 1; }
  20.5% { opacity: 1; }
  21% { opacity: 0.94; }
  23% { opacity: 0.09; }
  23.5% { opacity: 0; }
  99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-square-list-row-2 {
  0% { opacity: 1; }
  31% { opacity: 1; }
  31.5% { opacity: 0.92; }
  34.5% { opacity: 0.01; }
  99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-square-list-row-3 {
  0% { opacity: 1; }
  49% { opacity: 0.99; }
  57.5% { opacity: 0.02; }
  58% { opacity: 0; }
  99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-square-list-row-4 {
  0% { opacity: 0; }
  18.5% { opacity: 0; }
  19% { opacity: 0.19; }
  20.5% { opacity: 0.85; }
  21% { opacity: 1; }
  99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-square-list-row-5 {
  0% { opacity: 0; }
  28% { opacity: 0; }
  28.5% { opacity: 0.05; }
  31% { opacity: 0.91; }
  31.5% { opacity: 1; }
  99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-square-list-row-6 {
  0% { opacity: 0; }
  43% { opacity: 0.01; }
  49% { opacity: 1; }
  99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-list .la-square-list__rows, .la-square-list .la-square-list__row-1, .la-square-list .la-square-list__row-2, .la-square-list .la-square-list__row-3, .la-square-list .la-square-list__fx-row-4, .la-square-list .la-square-list__fx-row-5, .la-square-list .la-square-list__fx-row-6 { animation: none !important; } }
`

export function SquareListIcon({ size = 24, animate, className, ...props }: SquareListIconProps) {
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
      className={`la-square-list${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-list__rows">
        <g className="la-square-list__row-1">
          <path d="M12 8h4" />
          <path d="M8 8h.01" />
        </g>
        <g className="la-square-list__row-2">
          <path d="M12 12h4" />
          <path d="M8 12h.01" />
        </g>
        <g className="la-square-list__row-3">
          <path d="M12 16h4" />
          <path d="M8 16h.01" />
        </g>
        {/* the next page of the list, waiting below the window */}
        <path className="la-square-list__fx-row-4" d="M12 20h4" />
        <path className="la-square-list__fx-row-4" d="M8 20h.01" />
        <path className="la-square-list__fx-row-5" d="M12 24h4" />
        <path className="la-square-list__fx-row-5" d="M8 24h.01" />
        <path className="la-square-list__fx-row-6" d="M12 28h4" />
        <path className="la-square-list__fx-row-6" d="M8 28h.01" />
      </g>
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  )
}

export default SquareListIcon
