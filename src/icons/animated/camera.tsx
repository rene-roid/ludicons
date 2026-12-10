import type { SVGProps } from 'react'

export interface CameraIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Say cheese: the shutter button is pressed hard and the camera squats under the finger, the shutter fires and
// the lens snaps shut to a pinhole, holds a beat while the camera rises back, and slowly opens again.
const css = `
.la-camera__body { transform-box: view-box; transform-origin: 12px 20px; }
.la-camera__lens { transform-box: fill-box; transform-origin: center; }
.la-camera:hover .la-camera__body, .la-camera.la-on .la-camera__body { animation: la-camera-aim .75s both; }
.la-camera:hover .la-camera__lens, .la-camera.la-on .la-camera__lens { animation: la-camera-shutter .75s both; }
@keyframes la-camera-aim {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  15%, 20% { transform: translateY(1.6px) scale(1.03, .9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 100% { transform: none; }
}
@keyframes la-camera-shutter {
  0%, 16% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22%, 36% { transform: scale(.36); stroke-width: 3.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-camera .la-camera__body, .la-camera .la-camera__lens { animation: none !important; } }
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
    </svg>
  )
}

export default CameraIcon
