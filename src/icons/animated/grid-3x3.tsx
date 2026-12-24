import { type SVGProps, useId } from 'react'

export interface Grid3x3IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Grid view: a wave runs from the top left corner to the bottom right and turns each cell into a solid tile of
// its own; the nine tiles stand for a beat, then the same wave turns them back into the grid.
const css = `
.la-grid-3x3 .la-grid-3x3__fx-t0, .la-grid-3x3 .la-grid-3x3__fx-t1, .la-grid-3x3 .la-grid-3x3__fx-t2, .la-grid-3x3 .la-grid-3x3__fx-t3 { opacity: 0; }
.la-grid-3x3 .la-grid-3x3__fx-t0, .la-grid-3x3 .la-grid-3x3__fx-t1, .la-grid-3x3 .la-grid-3x3__fx-t2, .la-grid-3x3 .la-grid-3x3__fx-t3, .la-grid-3x3 .la-grid-3x3__fx-t4 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-grid-3x3:hover .la-grid-3x3__fx-t0, .la-grid-3x3.la-on .la-grid-3x3__fx-t0 { animation: la-grid-3x3-t0 0.82s both; }
.la-grid-3x3:hover .la-grid-3x3__fx-t1, .la-grid-3x3.la-on .la-grid-3x3__fx-t1 { animation: la-grid-3x3-t1 0.82s both; }
.la-grid-3x3:hover .la-grid-3x3__fx-t2, .la-grid-3x3.la-on .la-grid-3x3__fx-t2 { animation: la-grid-3x3-t2 0.82s both; }
.la-grid-3x3:hover .la-grid-3x3__fx-t3, .la-grid-3x3.la-on .la-grid-3x3__fx-t3 { animation: la-grid-3x3-t3 0.82s both; }
.la-grid-3x3:hover .la-grid-3x3__fx-t4, .la-grid-3x3.la-on .la-grid-3x3__fx-t4 { animation: la-grid-3x3-t4 0.82s both; }
@keyframes la-grid-3x3-t0 {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  6.1% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.73% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  65.85%, 100% { opacity: 0; transform: none; }
}
@keyframes la-grid-3x3-t1 {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  12.8% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.44% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  73.17%, 100% { opacity: 0; transform: none; }
}
@keyframes la-grid-3x3-t2 {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  19.51% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.15% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  80.49%, 100% { opacity: 0; transform: none; }
}
@keyframes la-grid-3x3-t3 {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  26.22% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.85% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  87.8%, 100% { opacity: 0; transform: none; }
}
@keyframes la-grid-3x3-t4 {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  32.93% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.56% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.12%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-3x3 .la-grid-3x3__fx-t0, .la-grid-3x3 .la-grid-3x3__fx-t1, .la-grid-3x3 .la-grid-3x3__fx-t2, .la-grid-3x3 .la-grid-3x3__fx-t3, .la-grid-3x3 .la-grid-3x3__fx-t4 { animation: none !important; } }
`

export function Grid3x3Icon({ size = 24, animate, className, ...props }: Grid3x3IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const linesId = `la-grid-3x3-lines-${uid}`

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
      className={`la-grid-3x3${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={linesId}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g fill="#000" stroke="none">
            <rect className="la-grid-3x3__fx-t0" width="7.4" height="7.4" x="1.1" y="1.1" />
            <rect className="la-grid-3x3__fx-t1" width="7.4" height="7.4" x="8.3" y="1.1" />
            <rect className="la-grid-3x3__fx-t1" width="7.4" height="7.4" x="1.1" y="8.3" />
            <rect className="la-grid-3x3__fx-t2" width="7.4" height="7.4" x="15.5" y="1.1" />
            <rect className="la-grid-3x3__fx-t2" width="7.4" height="7.4" x="8.3" y="8.3" />
            <rect className="la-grid-3x3__fx-t2" width="7.4" height="7.4" x="1.1" y="15.5" />
            <rect className="la-grid-3x3__fx-t3" width="7.4" height="7.4" x="15.5" y="8.3" />
            <rect className="la-grid-3x3__fx-t3" width="7.4" height="7.4" x="8.3" y="15.5" />
            <rect className="la-grid-3x3__fx-t4" width="7.4" height="7.4" x="15.5" y="15.5" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${linesId})`}>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18" />
        <path d="M3 15h18" />
        <path d="M9 3v18" />
        <path d="M15 3v18" />
      </g>
      <g fill="currentColor" stroke="none">
        <rect className="la-grid-3x3__fx-t0" width="5.6" height="5.6" x="2" y="2" rx="1.2" />
        <rect className="la-grid-3x3__fx-t1" width="5.6" height="5.6" x="9.2" y="2" rx="1.2" />
        <rect className="la-grid-3x3__fx-t1" width="5.6" height="5.6" x="2" y="9.2" rx="1.2" />
        <rect className="la-grid-3x3__fx-t2" width="5.6" height="5.6" x="16.4" y="2" rx="1.2" />
        <rect className="la-grid-3x3__fx-t2" width="5.6" height="5.6" x="9.2" y="9.2" rx="1.2" />
        <rect className="la-grid-3x3__fx-t2" width="5.6" height="5.6" x="2" y="16.4" rx="1.2" />
        <rect className="la-grid-3x3__fx-t3" width="5.6" height="5.6" x="16.4" y="9.2" rx="1.2" />
        <rect className="la-grid-3x3__fx-t3" width="5.6" height="5.6" x="9.2" y="16.4" rx="1.2" />
        <rect className="la-grid-3x3__fx-t4" width="5.6" height="5.6" x="16.4" y="16.4" rx="1.2" />
      </g>
    </svg>
  )
}

export default Grid3x3Icon
