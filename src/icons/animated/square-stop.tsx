import type { SVGProps } from 'react'

export interface SquareStopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stopped dead: the little square winds back and spins up, faster and faster, until the button is pressed: the spin
// halts at once, dead square, the whole button goes down and the stop sign lights up solid; then the button comes back
// up and the light goes out. The fill is an `__fx` square under the outline.
const css = `
.la-square-stop .la-square-stop__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-stop .la-square-stop__fx-lit { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-square-stop:hover .la-square-stop__button, .la-square-stop.la-on .la-square-stop__button { animation: la-square-stop-press 1.1s both; }
.la-square-stop:hover .la-square-stop__spin, .la-square-stop.la-on .la-square-stop__spin { animation: la-square-stop-spin 1.1s both; }
.la-square-stop:hover .la-square-stop__fx-lit, .la-square-stop.la-on .la-square-stop__fx-lit { animation: la-square-stop-lit 1.1s both; }
@keyframes la-square-stop-press {
  0%, 45% { transform: none; animation-timing-function: steps(1, start); }
  46%, 62% { transform: translateY(2px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  78%, 100% { transform: none; }
}
@keyframes la-square-stop-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  12% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .8, .7); }
  45% { transform: rotate(270deg); animation-timing-function: steps(1, start); }
  46%, 100% { transform: none; }
}
@keyframes la-square-stop-lit {
  0%, 45% { transform: scale(0); animation-timing-function: steps(1, start); }
  46%, 72% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  90%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-square-stop .la-square-stop__button, .la-square-stop .la-square-stop__spin, .la-square-stop .la-square-stop__fx-lit { animation: none !important; } }
`

export function SquareStopIcon({ size = 24, animate, className, ...props }: SquareStopIconProps) {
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
      className={`la-square-stop${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-stop__button">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <g className="la-square-stop__spin">
          <rect className="la-square-stop__fx-lit" x="9" y="9" width="6" height="6" rx="1" fill="currentColor" stroke="none" />
          <rect x="9" y="9" width="6" height="6" rx="1" />
        </g>
      </g>
    </svg>
  )
}

export default SquareStopIcon
