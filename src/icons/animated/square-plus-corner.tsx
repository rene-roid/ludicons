import { type SVGProps } from 'react'

export interface SquarePlusCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more in the collection: the plus is pressed in, and as it springs out again solid tiles open in the free places
// of the box, one after another; they hold for a beat and draw in again in the same order.
const css = `
.la-square-plus-corner .la-square-plus-corner__plus { transform-box: view-box; transform-origin: 18px 18px; }
.la-square-plus-corner .la-square-plus-corner__fx-tile-1, .la-square-plus-corner .la-square-plus-corner__fx-tile-2, .la-square-plus-corner .la-square-plus-corner__fx-tile-3 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-square-plus-corner:hover .la-square-plus-corner__plus, .la-square-plus-corner.la-on .la-square-plus-corner__plus { animation: la-square-plus-corner-plus 1.02s both; }
.la-square-plus-corner:hover .la-square-plus-corner__fx-tile-1, .la-square-plus-corner.la-on .la-square-plus-corner__fx-tile-1 { animation: la-square-plus-corner-tile-1 1.02s both; }
.la-square-plus-corner:hover .la-square-plus-corner__fx-tile-2, .la-square-plus-corner.la-on .la-square-plus-corner__fx-tile-2 { animation: la-square-plus-corner-tile-2 1.02s both; }
.la-square-plus-corner:hover .la-square-plus-corner__fx-tile-3, .la-square-plus-corner.la-on .la-square-plus-corner__fx-tile-3 { animation: la-square-plus-corner-tile-3 1.02s both; }
@keyframes la-square-plus-corner-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.65%, 22.55% { transform: scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.18%, 54.9% { transform: scale(1.15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.43%, 100% { transform: none; }
}
@keyframes la-square-plus-corner-tile-1 {
  0% { opacity: 0; transform: scale(0.08); animation-timing-function: steps(1, end); }
  23.53% { opacity: 1; transform: scale(0.08); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.14%, 58.82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.31% { opacity: 1; transform: scale(0.04); animation-timing-function: steps(1, end); }
  84.51%, 100% { opacity: 0; transform: scale(0.04); }
}
@keyframes la-square-plus-corner-tile-2 {
  0% { opacity: 0; transform: scale(0.08); animation-timing-function: steps(1, end); }
  29.41% { opacity: 1; transform: scale(0.08); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.02%, 64.71% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.2% { opacity: 1; transform: scale(0.04); animation-timing-function: steps(1, end); }
  90.39%, 100% { opacity: 0; transform: scale(0.04); }
}
@keyframes la-square-plus-corner-tile-3 {
  0% { opacity: 0; transform: scale(0.08); animation-timing-function: steps(1, end); }
  35.29% { opacity: 1; transform: scale(0.08); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.9%, 70.59% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.08% { opacity: 1; transform: scale(0.04); animation-timing-function: steps(1, end); }
  96.27%, 100% { opacity: 0; transform: scale(0.04); }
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
