import { type SVGProps, useId } from 'react'

export interface CameraIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A picture is taken: the lens turns in and then wide open to focus, the shutter is pressed, the camera dips a little
// and the flash turns it into its negative; the light clears from the lens outwards and the lens closes to its size.
const css = `
.la-camera .la-camera__lens, .la-camera .la-camera__hole { transform-box: view-box; transform-origin: 12px 13px; }
.la-camera .la-camera__fx-flash { opacity: 0; }
.la-camera:hover .la-camera__body, .la-camera.la-on .la-camera__body { animation: la-camera-body 1s both; }
.la-camera:hover .la-camera__lens, .la-camera.la-on .la-camera__lens { animation: la-camera-lens 1s both; }
.la-camera:hover .la-camera__hole, .la-camera.la-on .la-camera__hole { animation: la-camera-hole 1s both; }
.la-camera:hover .la-camera__fx-flash, .la-camera.la-on .la-camera__fx-flash { animation: la-camera-fx-flash 1s both; }
@keyframes la-camera-body {
  0%, 40% { transform: none; animation-timing-function: ease-out; }
  47% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-camera-lens {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17% { transform: scale(0.72); stroke-width: 2.78px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38%, 64% { transform: scale(1.45); stroke-width: 1.38px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-camera-hole {
  0% { transform: none; animation-timing-function: steps(1, end); }
  44% { transform: scale(0); animation-timing-function: steps(1, end); }
  56% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-camera-fx-flash {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; animation-timing-function: steps(1, end); }
  87%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-camera .la-camera__body, .la-camera .la-camera__lens, .la-camera .la-camera__hole, .la-camera .la-camera__fx-flash { animation: none !important; } }
`

export function CameraIcon({ size = 24, animate, className, ...props }: CameraIconProps) {
  const id = `la-camera-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-camera${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-flash`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-camera__lens" cx="12" cy="13" r="3" stroke="#000" />
          <circle className="la-camera__hole" cx="12" cy="13" r="14" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-clear`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-camera__hole" cx="12" cy="13" r="14" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g className="la-camera__body">
        <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
        <g mask={`url(#${id}-clear)`}>
          <circle className="la-camera__lens" cx="12" cy="13" r="3" />
        </g>
        <path className="la-camera__fx-flash" mask={`url(#${id}-flash)`} fill="currentColor" stroke="none" d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
      </g>
    </svg>
  )
}

export default CameraIcon
