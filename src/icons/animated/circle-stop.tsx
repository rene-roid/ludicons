import { type SVGProps, useId } from 'react'

export interface CircleStopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stopped: ink closes in from the ring until the button is solid with a white stop square in it, the square is
// pressed in and comes back, and the button opens up again from the middle.
const css = `
.la-circle-stop .la-circle-stop__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-stop .la-circle-stop__fx-ink { opacity: 0; }
.la-circle-stop .la-circle-stop__stop { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-stop:hover .la-circle-stop__hole, .la-circle-stop.la-on .la-circle-stop__hole { animation: la-circle-stop-hole 1.05s both; }
.la-circle-stop:hover .la-circle-stop__fx-ink, .la-circle-stop.la-on .la-circle-stop__fx-ink { animation: la-circle-stop-ink 1.05s both; }
.la-circle-stop:hover .la-circle-stop__stop, .la-circle-stop.la-on .la-circle-stop__stop { animation: la-circle-stop-stop 1.05s both; }
@keyframes la-circle-stop-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16.19%, 70.48% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14%, 100% { transform: none; }
}
@keyframes la-circle-stop-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.33%, 100% { opacity: 0; }
}
@keyframes la-circle-stop-stop {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.38% { transform: scale(.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-stop .la-circle-stop__hole, .la-circle-stop .la-circle-stop__fx-ink, .la-circle-stop .la-circle-stop__stop { animation: none !important; } }
`

export function CircleStopIcon({ size = 24, animate, className, ...props }: CircleStopIconProps) {
  const id = `la-circle-stop-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <rect className="la-circle-stop__stop" x="9" y="9" width="6" height="6" rx="1" fill="#000" />
            <circle className="la-circle-stop__hole" cx="12" cy="12" r="10" fill="#000" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-circle-stop__hole" cx="12" cy="12" r="10" fill="#fff" stroke="#fff" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g mask={`url(#${id}-bare)`}>
        <rect x="9" y="9" width="6" height="6" rx="1" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-circle-stop__fx-ink" cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CircleStopIcon
