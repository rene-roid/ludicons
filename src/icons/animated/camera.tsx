import { type SVGProps, useId } from 'react'

export interface CameraIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Say cheese: the lens zooms in on somebody, who breaks into a smile in it; the shutter is pressed, the camera dips
// under the finger and the flash goes off, turning the picture into its negative for a moment; then the lens zooms
// back out.
const css = `
.la-camera .la-camera__fx-eyes, .la-camera .la-camera__fx-smile, .la-camera .la-camera__fx-flash { opacity: 0; }
.la-camera .la-camera__lens { transform-box: fill-box; transform-origin: center; }
.la-camera:hover .la-camera__body, .la-camera.la-on .la-camera__body { animation: la-camera-body 1.2s both; }
.la-camera:hover .la-camera__lens, .la-camera.la-on .la-camera__lens { animation: la-camera-lens 1.2s both; }
.la-camera:hover .la-camera__fx-eyes, .la-camera.la-on .la-camera__fx-eyes { animation: la-camera-eyes 1.2s both; }
.la-camera:hover .la-camera__fx-smile, .la-camera.la-on .la-camera__fx-smile { animation: la-camera-smile 1.2s both; }
.la-camera:hover .la-camera__fx-flash, .la-camera.la-on .la-camera__fx-flash { animation: la-camera-flash 1.2s both; }
@keyframes la-camera-body {
  0%, 39.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.67%, 53.33% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.67%, 100% { transform: none; }
}
@keyframes la-camera-lens {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  19.17%, 71.67% { transform: scale(1.6); stroke-width: 1.2px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  91.67%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-camera-eyes {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.17% { opacity: 1; animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 0; }
}
@keyframes la-camera-smile {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: steps(1, end); }
  19.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-camera-flash {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  49.17% { opacity: 1; animation-timing-function: steps(1, end); }
  65.83%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-camera .la-camera__body, .la-camera .la-camera__lens, .la-camera .la-camera__fx-eyes, .la-camera .la-camera__fx-smile, .la-camera .la-camera__fx-flash { animation: none !important; } }
`

export function CameraIcon({ size = 24, animate, className, ...props }: CameraIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const negativeId = `la-camera-negative-${uid}`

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
        <mask id={negativeId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle cx="12" cy="13" r="4.8" fill="#000" stroke="none" />
          <path stroke="#fff" strokeWidth="1.5" d="M10.3 11.6v.4M13.7 11.6v.4M9.8 14.2q2.2 2.4 4.4 0" />
        </mask>
      </defs>
      <g className="la-camera__body">
        <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
        <circle className="la-camera__lens" cx="12" cy="13" r="3" />
        <path className="la-camera__fx-eyes" strokeWidth="1.4" d="M10.3 11.6v.4M13.7 11.6v.4" />
        <path className="la-camera__fx-smile" pathLength={1} strokeWidth="1.4" d="M9.8 14.2q2.2 2.4 4.4 0" />
        <path className="la-camera__fx-flash" mask={`url(#${negativeId})`} fill="currentColor" d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
      </g>
    </svg>
  )
}

export default CameraIcon
