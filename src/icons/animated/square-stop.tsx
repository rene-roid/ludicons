import { type SVGProps, useId } from 'react'

export interface SquareStopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stopped: ink closes in from the frame until the button is solid with a white stop square in it, the square is
// pressed in and comes back, and the button opens up again from the middle (as circle-stop).
const css = `
.la-square-stop .la-square-stop__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-stop .la-square-stop__fx-ink { opacity: 0; }
.la-square-stop .la-square-stop__stop { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-stop:hover .la-square-stop__hole, .la-square-stop.la-on .la-square-stop__hole { animation: la-square-stop-hole 1.05s both; }
.la-square-stop:hover .la-square-stop__fx-ink, .la-square-stop.la-on .la-square-stop__fx-ink { animation: la-square-stop-fx-ink 1.05s both; }
.la-square-stop:hover .la-square-stop__stop, .la-square-stop.la-on .la-square-stop__stop { animation: la-square-stop-stop 1.05s both; }
@keyframes la-square-stop-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16.19%, 70.48% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14%, 100% { transform: none; }
}
@keyframes la-square-stop-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.33%, 100% { opacity: 0; }
}
@keyframes la-square-stop-stop {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.38% { transform: scale(.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-stop .la-square-stop__hole, .la-square-stop .la-square-stop__fx-ink, .la-square-stop .la-square-stop__stop { animation: none !important; } }
`

export function SquareStopIcon({ size = 24, animate, className, ...props }: SquareStopIconProps) {
  const id = `la-square-stop-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <rect className="la-square-stop__stop" x="9" y="9" width="6" height="6" rx="1" fill="#000" />
            <rect className="la-square-stop__hole" x="3" y="3" width="18" height="18" rx="2" fill="#000" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect className="la-square-stop__hole" x="3" y="3" width="18" height="18" rx="2" fill="#fff" stroke="#fff" />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g mask={`url(#${id}-bare)`}>
        <rect x="9" y="9" width="6" height="6" rx="1" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <rect className="la-square-stop__fx-ink" x="3" y="3" width="18" height="18" rx="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default SquareStopIcon
