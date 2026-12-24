import type { SVGProps } from 'react'

export interface SwitchCameraIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The other camera: the lens turns in as the frame swings round half a turn the way its arrows point, opens wide to
// focus on the new view, and closes to its size.
const css = `
.la-switch-camera .la-switch-camera__body, .la-switch-camera .la-switch-camera__lens { transform-box: view-box; transform-origin: 12px 12px; }
.la-switch-camera:hover .la-switch-camera__body, .la-switch-camera.la-on .la-switch-camera__body { animation: la-switch-camera-body 1.05s both; }
.la-switch-camera:hover .la-switch-camera__lens, .la-switch-camera.la-on .la-switch-camera__lens { animation: la-switch-camera-lens 1.05s both; }
@keyframes la-switch-camera-body {
  0%, 5.71% { transform: rotate(0deg) scale(1); animation-timing-function: cubic-bezier(.5, 0, .8, .55); }
  31.43% { transform: rotate(90deg) scale(.92); animation-timing-function: cubic-bezier(.2, .45, .4, 1); }
  60.95%, 99.05% { transform: rotate(180deg) scale(1); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-switch-camera-lens {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  21.9%, 31.43% { transform: scale(.72); stroke-width: 2.78px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  57.14%, 66.67% { transform: scale(1.45); stroke-width: 1.38px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.29%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-switch-camera .la-switch-camera__body, .la-switch-camera .la-switch-camera__lens { animation: none !important; } }
`

export function SwitchCameraIcon({ size = 24, animate, className, ...props }: SwitchCameraIconProps) {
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
      className={`la-switch-camera${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-switch-camera__body">
        <path d="M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" />
        <path d="M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5" />
        <path d="m18 22-3-3 3-3" />
        <path d="m6 2 3 3-3 3" />
      </g>
      <circle className="la-switch-camera__lens" cx="12" cy="12" r="3" />
    </svg>
  )
}

export default SwitchCameraIcon
