import type { SVGProps } from 'react'

export interface SwitchCameraIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Selfie: the camera swings round half a turn the way its arrows point while the lens zooms in, and now it is you in it:
// the face lights up with a smile and gives a wink before the lens zooms back out.
const css = `
.la-switch-camera .la-switch-camera__fx-eye, .la-switch-camera .la-switch-camera__fx-eye-r, .la-switch-camera .la-switch-camera__fx-wink, .la-switch-camera .la-switch-camera__fx-smile { opacity: 0; }
.la-switch-camera .la-switch-camera__body, .la-switch-camera .la-switch-camera__lens { transform-box: view-box; transform-origin: 12px 12px; }
.la-switch-camera:hover .la-switch-camera__body, .la-switch-camera.la-on .la-switch-camera__body { animation: la-switch-camera-body 1.2s both; }
.la-switch-camera:hover .la-switch-camera__lens, .la-switch-camera.la-on .la-switch-camera__lens { animation: la-switch-camera-lens 1.2s both; }
.la-switch-camera:hover .la-switch-camera__fx-eye, .la-switch-camera.la-on .la-switch-camera__fx-eye { animation: la-switch-camera-fx-eye 1.2s both; }
.la-switch-camera:hover .la-switch-camera__fx-wink, .la-switch-camera.la-on .la-switch-camera__fx-wink { animation: la-switch-camera-fx-wink 1.2s both; }
.la-switch-camera:hover .la-switch-camera__fx-eye-r, .la-switch-camera.la-on .la-switch-camera__fx-eye-r { animation: la-switch-camera-fx-eye-r 1.2s both; }
.la-switch-camera:hover .la-switch-camera__fx-smile, .la-switch-camera.la-on .la-switch-camera__fx-smile { animation: la-switch-camera-fx-smile 1.2s both; }
@keyframes la-switch-camera-body {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.83% { transform: rotate(-10deg) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35% { transform: rotate(176deg) scale(.95); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 99.17% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-switch-camera-lens {
  0%, 8.33% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33%, 80% { transform: scale(1.6); stroke-width: 1.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-switch-camera-fx-eye {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; animation-timing-function: steps(1, end); }
  81.67%, 100% { opacity: 0; }
}
@keyframes la-switch-camera-fx-wink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  58.33% { opacity: 1; animation-timing-function: steps(1, end); }
  71.67%, 100% { opacity: 0; }
}
@keyframes la-switch-camera-fx-eye-r {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; animation-timing-function: steps(1, end); }
  58.33% { opacity: 0; animation-timing-function: steps(1, end); }
  71.67% { opacity: 1; animation-timing-function: steps(1, end); }
  81.67%, 100% { opacity: 0; }
}
@keyframes la-switch-camera-fx-smile {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .93; animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .93; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  81.67%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-switch-camera .la-switch-camera__body, .la-switch-camera .la-switch-camera__lens, .la-switch-camera .la-switch-camera__fx-eye, .la-switch-camera .la-switch-camera__fx-wink, .la-switch-camera .la-switch-camera__fx-eye-r, .la-switch-camera .la-switch-camera__fx-smile { animation: none !important; } }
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
      <path className="la-switch-camera__fx-eye" strokeWidth={1.4} d="M10.3 10.6v.4" />
      <path className="la-switch-camera__fx-eye-r" strokeWidth={1.4} d="M13.7 10.6v.4" />
      <path className="la-switch-camera__fx-wink" strokeWidth={1.2} d="M12.9 10.9h1.6" />
      <path className="la-switch-camera__fx-smile" pathLength={1} strokeWidth={1.4} d="M9.8 13.2q2.2 2.4 4.4 0" />
    </svg>
  )
}

export default SwitchCameraIcon
