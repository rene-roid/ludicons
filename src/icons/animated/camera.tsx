import type { SVGProps } from 'react'

export interface CameraIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Say cheese: the camera is raised and tipped back as it is lined up, then the shutter fires: the lens snaps
// shut to a pinhole and opens again, the camera jolts down with the click and a flash bursts off its shoulder.
const css = `
.la-camera__body { transform-box: view-box; transform-origin: 12px 20px; }
.la-camera__lens { transform-box: fill-box; transform-origin: center; }
.la-camera__fx-flash { opacity: 0; }
.la-camera:hover .la-camera__body, .la-camera.la-on .la-camera__body { animation: la-camera-aim .9s both; }
.la-camera:hover .la-camera__lens, .la-camera.la-on .la-camera__lens { animation: la-camera-shutter .9s both; }
.la-camera:hover .la-camera__fx-flash, .la-camera.la-on .la-camera__fx-flash { animation: la-camera-flash .9s ease-out both; }
@keyframes la-camera-aim {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 27% { transform: translateY(-.6px) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-camera-shutter {
  0%, 28% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32%, 38% { transform: scale(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-camera-flash {
  0%, 31% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  32% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  39% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  47% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  58%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.7; }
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
      {/* the flash: four rays bursting off the right shoulder, only while it fires */}
      <path className="la-camera__fx-flash" pathLength={1} strokeWidth={1.5} d="M20 2.8V.8" />
      <path className="la-camera__fx-flash" pathLength={1} strokeWidth={1.5} d="M21 3.3l1.6-1.15" />
      <path className="la-camera__fx-flash" pathLength={1} strokeWidth={1.5} d="M19 3.3l-1.6-1.15" />
      <path className="la-camera__fx-flash" pathLength={1} strokeWidth={1.5} d="M21.2 4.3l1.9.5" />
    </svg>
  )
}

export default CameraIcon
