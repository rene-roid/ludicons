import type { SVGProps } from 'react'

export interface CircleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawn with a compass: an arm reaches out from the centre to the rim, winds back most of a turn, taking the line up with it,
// then swings round and draws the circle again in one sweep, and folds back into the centre. The arm and the line's end
// are one thing, so they share their times and easing; both start at the top.
const css = `
.la-circle .la-circle__swing { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle .la-circle__fx-arm { opacity: 0; }
.la-circle:hover .la-circle__ring, .la-circle.la-on .la-circle__ring { animation: la-circle-draw 1.2s both; }
.la-circle:hover .la-circle__swing, .la-circle.la-on .la-circle__swing { animation: la-circle-swing 1.2s both; }
.la-circle:hover .la-circle__fx-arm, .la-circle.la-on .la-circle__fx-arm { animation: la-circle-reach 1.2s both; }
.la-circle .la-circle__ring { transform-box: view-box; transform-origin: 12px 12px; }
@keyframes la-circle-draw {
  0% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: step-end; }
  1%, 12% { transform: rotate(-90deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: .05; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  38%, 42% { transform: rotate(-90deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8833; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  84%, 98.9% { transform: rotate(-90deg); stroke-dasharray: 1.05 2.1; stroke-dashoffset: .05; animation-timing-function: step-end; }
  99%, 100% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-circle-swing {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  38%, 42% { transform: rotate(-300deg); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-circle-reach {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11%, 85% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .5); }
  95% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: step-end; }
  95.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; }
}
@media (prefers-reduced-motion: reduce) { .la-circle .la-circle__ring, .la-circle .la-circle__swing, .la-circle .la-circle__fx-arm { animation: none !important; } }
`

export function CircleIcon({ size = 24, animate, className, ...props }: CircleIconProps) {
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
      className={`la-circle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-circle__ring" pathLength={1} cx="12" cy="12" r="10" />
      <g className="la-circle__swing">
        <path className="la-circle__fx-arm" pathLength={1} d="M12 12V2" />
      </g>
    </svg>
  )
}

export default CircleIcon
