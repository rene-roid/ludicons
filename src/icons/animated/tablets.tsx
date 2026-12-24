import type { SVGProps } from 'react'

export interface TabletsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned over: half of each tablet, up to its score line, takes on colour, and the two tablets turn half a turn
// against each other; then the colour runs back into the line.
const css = `
.la-tablets .la-tablets__one, .la-tablets .la-tablets__fx-half-one { transform-box: view-box; transform-origin: 7px 7px; }
.la-tablets .la-tablets__two, .la-tablets .la-tablets__fx-half-two { transform-box: view-box; transform-origin: 17px 17px; }
.la-tablets .la-tablets__fx-half-one, .la-tablets .la-tablets__fx-half-two { opacity: 0; }
.la-tablets:hover .la-tablets__one, .la-tablets.la-on .la-tablets__one { animation: la-tablets-one 1s both; }
.la-tablets:hover .la-tablets__two, .la-tablets.la-on .la-tablets__two { animation: la-tablets-two 1s both; }
.la-tablets:hover .la-tablets__fx-half-one, .la-tablets.la-on .la-tablets__fx-half-one { animation: la-tablets-fx-half-one 1s both; }
.la-tablets:hover .la-tablets__fx-half-two, .la-tablets.la-on .la-tablets__fx-half-two { animation: la-tablets-fx-half-two 1s both; }
@keyframes la-tablets-one {
  0%, 13% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  72%, 98% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-tablets-two {
  0%, 13% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  72%, 98% { transform: rotate(-180deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-tablets-fx-half-one {
  0%, 0% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93% { opacity: 1; transform: scaleY(0); animation-timing-function: steps(1, end); }
  93.1%, 100% { opacity: 0; transform: scaleY(0); }
}
@keyframes la-tablets-fx-half-two {
  0%, 6% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  26%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93% { opacity: 1; transform: scaleY(0); animation-timing-function: steps(1, end); }
  93.1%, 100% { opacity: 0; transform: scaleY(0); }
}
@media (prefers-reduced-motion: reduce) { .la-tablets .la-tablets__one, .la-tablets .la-tablets__two, .la-tablets .la-tablets__fx-half-one, .la-tablets .la-tablets__fx-half-two { animation: none !important; } }
`

export function TabletsIcon({ size = 24, animate, className, ...props }: TabletsIconProps) {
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
      className={`la-tablets${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="7" cy="7" r="5" />
      <circle cx="17" cy="17" r="5" />
      <g className="la-tablets__one">
        <path d="m3.46 10.54 7.08-7.08" />
        <g transform="rotate(-45 7 7)">
          <path className="la-tablets__fx-half-one" fill="currentColor" stroke="none" d="M2 7a5 5 0 0 1 10 0z" />
        </g>
      </g>
      <g className="la-tablets__two">
        <path d="M12 17h10" />
        <path className="la-tablets__fx-half-two" fill="currentColor" stroke="none" d="M12 17a5 5 0 0 1 10 0z" />
      </g>
    </svg>
  )
}

export default TabletsIcon
