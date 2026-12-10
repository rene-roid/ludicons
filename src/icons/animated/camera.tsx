import type { SVGProps } from 'react'

export interface CameraIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Say cheese: the shutter button is pressed and the camera sinks under the finger, then the shutter fires: the
// lens snaps shut to a pinhole and opens again, the camera kicks up with the click and a flash bursts out
// beside its shoulder.
const css = `
.la-camera__body { transform-box: view-box; transform-origin: 12px 20px; }
.la-camera__lens { transform-box: fill-box; transform-origin: center; }
.la-camera__fx-flash { opacity: 0; }
.la-camera:hover .la-camera__body, .la-camera.la-on .la-camera__body { animation: la-camera-aim .8s both; }
.la-camera:hover .la-camera__lens, .la-camera.la-on .la-camera__lens { animation: la-camera-shutter .8s both; }
.la-camera:hover .la-camera__fx-flash, .la-camera.la-on .la-camera__fx-flash { animation: la-camera-flash .8s ease-out both; }
@keyframes la-camera-aim {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24%, 28% { transform: translateY(1.2px) scale(1.02, .92); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { transform: translateY(-.6px); animation-timing-function: ease-in-out; }
  60%, 100% { transform: none; }
}
@keyframes la-camera-shutter {
  0%, 28% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32%, 38% { transform: scale(.36); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-camera-flash {
  0%, 31% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  32% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  38%, 46% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  54%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-camera .la-camera__body, .la-camera .la-camera__lens, .la-camera .la-camera__fx-flash { animation: none !important; } }
`

export function CameraIcon({ size = 24, animate, className, ...props }: CameraIconProps) {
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
      <g className="la-camera__body">
        <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
        <circle className="la-camera__lens" cx="12" cy="13" r="3" />
      </g>
      {/* the flash: three long rays fanning out beside the right shoulder, clear of the body, only while it fires */}
      <path className="la-camera__fx-flash" pathLength={1} d="M19.41 3.81 17.64 2.04" />
      <path className="la-camera__fx-flash" pathLength={1} d="M20.4 3.4V1" />
      <path className="la-camera__fx-flash" pathLength={1} d="M21.39 3.81l1.48-1.48" />
    </svg>
  )
}

export default CameraIcon
