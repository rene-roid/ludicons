import type { SVGProps } from 'react'

export interface CircleStopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stopped dead: the little square winds back and spins up inside the dial, faster and faster, until the button is
// pressed: the spin halts at once, dead square, the button goes down 1px (all the room the ring has) and the stop sign
// lights up solid; then the button comes back up and the light goes out. The fill is an `__fx` square under the outline.
const css = `
.la-circle-stop .la-circle-stop__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-stop .la-circle-stop__fx-lit { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-circle-stop:hover .la-circle-stop__button, .la-circle-stop.la-on .la-circle-stop__button { animation: la-circle-stop-press 1.1s both; }
.la-circle-stop:hover .la-circle-stop__spin, .la-circle-stop.la-on .la-circle-stop__spin { animation: la-circle-stop-spin 1.1s both; }
.la-circle-stop:hover .la-circle-stop__fx-lit, .la-circle-stop.la-on .la-circle-stop__fx-lit { animation: la-circle-stop-lit 1.1s both; }
@keyframes la-circle-stop-press {
  0%, 45% { transform: none; animation-timing-function: steps(1, start); }
  46%, 62% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  78%, 100% { transform: none; }
}
@keyframes la-circle-stop-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  12% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .8, .7); }
  45% { transform: rotate(270deg); animation-timing-function: steps(1, start); }
  46%, 100% { transform: none; }
}
@keyframes la-circle-stop-lit {
  0%, 45% { transform: scale(0); animation-timing-function: steps(1, start); }
  46%, 72% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  90%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-stop .la-circle-stop__button, .la-circle-stop .la-circle-stop__spin, .la-circle-stop .la-circle-stop__fx-lit { animation: none !important; } }
`

export function CircleStopIcon({ size = 24, animate, className, ...props }: CircleStopIconProps) {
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
      className={`la-circle-stop${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-stop__button">
        <circle cx="12" cy="12" r="10" />
        <g className="la-circle-stop__spin">
          <rect className="la-circle-stop__fx-lit" x="9" y="9" width="6" height="6" rx="1" fill="currentColor" stroke="none" />
          <rect x="9" y="9" width="6" height="6" rx="1" />
        </g>
      </g>
    </svg>
  )
}

export default CircleStopIcon
