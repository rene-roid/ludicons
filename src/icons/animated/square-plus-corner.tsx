import type { SVGProps } from 'react'

export interface SquarePlusCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more, and one more, and one more: the plus is pressed three times and every press drops another solid tile into the box, until
// the three of them and the plus itself fill it, two by two; then they are cleared away again.
const css = `
.la-square-plus-corner .la-square-plus-corner__plus { transform-box: view-box; transform-origin: 18px 18px; }
.la-square-plus-corner .la-square-plus-corner__fx-tile-1, .la-square-plus-corner .la-square-plus-corner__fx-tile-2, .la-square-plus-corner .la-square-plus-corner__fx-tile-3 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-square-plus-corner:hover .la-square-plus-corner__plus, .la-square-plus-corner.la-on .la-square-plus-corner__plus { animation: la-square-plus-corner-plus 1.25s both; }
.la-square-plus-corner:hover .la-square-plus-corner__fx-tile-1, .la-square-plus-corner.la-on .la-square-plus-corner__fx-tile-1 { animation: la-square-plus-corner-tile-1 1.25s both; }
.la-square-plus-corner:hover .la-square-plus-corner__fx-tile-2, .la-square-plus-corner.la-on .la-square-plus-corner__fx-tile-2 { animation: la-square-plus-corner-tile-2 1.25s both; }
.la-square-plus-corner:hover .la-square-plus-corner__fx-tile-3, .la-square-plus-corner.la-on .la-square-plus-corner__fx-tile-3 { animation: la-square-plus-corner-tile-3 1.25s both; }
@keyframes la-square-plus-corner-plus {
  0%, 3.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8%, 9.6% { transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.6%, 22.4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.2%, 28.8% { transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.8%, 41.6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.4%, 48% { transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 100% { transform: none; }
}
@keyframes la-square-plus-corner-tile-1 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  8.8% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2%, 72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-square-plus-corner-tile-2 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  28% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.4%, 76.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.4% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  84.48%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-square-plus-corner-tile-3 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  47.2% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.6%, 80.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.8% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  88.88%, 100% { opacity: 0; transform: scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-square-plus-corner .la-square-plus-corner__plus, .la-square-plus-corner .la-square-plus-corner__fx-tile-1, .la-square-plus-corner .la-square-plus-corner__fx-tile-2, .la-square-plus-corner .la-square-plus-corner__fx-tile-3 { animation: none !important; } }
`

export function SquarePlusCornerIcon({ size = 24, animate, className, ...props }: SquarePlusCornerIconProps) {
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
      className={`la-square-plus-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12.354 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7.354" />
      <rect className="la-square-plus-corner__fx-tile-1" x="5.7" y="5.7" width="5.6" height="5.6" rx="1" fill="currentColor" stroke="none" />
      <rect className="la-square-plus-corner__fx-tile-2" x="12.7" y="5.7" width="5.6" height="5.6" rx="1" fill="currentColor" stroke="none" />
      <rect className="la-square-plus-corner__fx-tile-3" x="5.7" y="12.7" width="5.6" height="5.6" rx="1" fill="currentColor" stroke="none" />
      <g className="la-square-plus-corner__plus">
        <path d="M15 18h6" />
        <path d="M18 15v6" />
      </g>
    </svg>
  )
}

export default SquarePlusCornerIcon
