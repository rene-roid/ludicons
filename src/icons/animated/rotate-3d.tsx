import { type SVGProps } from 'react'

export interface Rotate3dIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned in space: the arrow draws back, then races once round the flat orbit, smaller at the far side, and the gap in the
// upright ring runs once round with it.
const css = `
.la-rotate-3d .la-rotate-3d__fx-run, .la-rotate-3d .la-rotate-3d__fx-spin { opacity: 0; }
.la-rotate-3d .la-rotate-3d__fit { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-3d:hover .la-rotate-3d__head, .la-rotate-3d.la-on .la-rotate-3d__head { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 50%; offset-anchor: 19px 15.57px; offset-rotate: auto 26.1deg; transform-box: view-box; }
.la-rotate-3d .la-rotate-3d__size { transform-box: view-box; transform-origin: 19.008px 15.567px; }
.la-rotate-3d:hover .la-rotate-3d__tall, .la-rotate-3d.la-on .la-rotate-3d__tall { animation: la-rotate-3d-line 1.04s both; }
.la-rotate-3d:hover .la-rotate-3d__fx-spin, .la-rotate-3d.la-on .la-rotate-3d__fx-spin { animation: la-rotate-3d-spin 1.04s both; }
.la-rotate-3d:hover .la-rotate-3d__line, .la-rotate-3d.la-on .la-rotate-3d__line { animation: la-rotate-3d-line 1.04s both; }
.la-rotate-3d:hover .la-rotate-3d__fx-run, .la-rotate-3d.la-on .la-rotate-3d__fx-run { animation: la-rotate-3d-run 1.04s both; }
.la-rotate-3d:hover .la-rotate-3d__head, .la-rotate-3d.la-on .la-rotate-3d__head { animation: la-rotate-3d-head 1.04s both; }
.la-rotate-3d:hover .la-rotate-3d__size, .la-rotate-3d.la-on .la-rotate-3d__size { animation: la-rotate-3d-size 1.04s both; }
.la-rotate-3d:hover .la-rotate-3d__fit, .la-rotate-3d.la-on .la-rotate-3d__fit { animation: la-rotate-3d-fit 1.04s both; }
@keyframes la-rotate-3d-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.48% { opacity: 0; animation-timing-function: steps(1, end); }
  92.31%, 100% { opacity: 1; }
}
@keyframes la-rotate-3d-run {
  0% { opacity: 0; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -5.94px; animation-timing-function: steps(1, end); }
  0.48% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -5.94px; animation-timing-function: linear; }
  6.15% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -4.83px; animation-timing-function: linear; }
  12.31% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -3.97px; animation-timing-function: linear; }
  18.46% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -3.54px; animation-timing-function: linear; }
  24.62% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -3.56px; animation-timing-function: linear; }
  30.77% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -4.14px; animation-timing-function: linear; }
  36.92% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -6.02px; animation-timing-function: linear; }
  43.08% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -9.95px; animation-timing-function: linear; }
  49.23% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -16.71px; animation-timing-function: linear; }
  55.38% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -27.04px; animation-timing-function: linear; }
  61.54% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -38.5px; animation-timing-function: linear; }
  67.69% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -46.25px; animation-timing-function: linear; }
  73.85% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -50.95px; animation-timing-function: linear; }
  80% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -53.36px; animation-timing-function: linear; }
  86.15% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -54.25px; animation-timing-function: linear; }
  92.31% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -54.38px; animation-timing-function: steps(1, end); }
  92.79%, 100% { opacity: 0; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -5.94px; }
}
@keyframes la-rotate-3d-spin {
  0% { opacity: 0; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -48.44px; animation-timing-function: steps(1, end); }
  0.48% { opacity: 1; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -48.44px; animation-timing-function: linear; }
  6.15% { opacity: 1; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -47.33px; animation-timing-function: linear; }
  12.31% { opacity: 1; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -46.47px; animation-timing-function: linear; }
  18.46% { opacity: 1; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -46.04px; animation-timing-function: linear; }
  24.62% { opacity: 1; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -46.06px; animation-timing-function: linear; }
  30.77% { opacity: 1; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -46.64px; animation-timing-function: linear; }
  36.92% { opacity: 1; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -48.52px; animation-timing-function: linear; }
  43.08% { opacity: 1; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -52.45px; animation-timing-function: linear; }
  49.23% { opacity: 1; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -59.21px; animation-timing-function: linear; }
  55.38% { opacity: 1; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -69.54px; animation-timing-function: linear; }
  61.54% { opacity: 1; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -81px; animation-timing-function: linear; }
  67.69% { opacity: 1; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -88.75px; animation-timing-function: linear; }
  73.85% { opacity: 1; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -93.45px; animation-timing-function: linear; }
  80% { opacity: 1; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -95.86px; animation-timing-function: linear; }
  86.15% { opacity: 1; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -96.75px; animation-timing-function: linear; }
  92.31% { opacity: 1; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -96.88px; animation-timing-function: steps(1, end); }
  92.79%, 100% { opacity: 0; stroke-dasharray: 32.84px 300px; stroke-dashoffset: -48.44px; }
}
@keyframes la-rotate-3d-head {
  0% { offset-distance: 50%; animation-timing-function: linear; }
  6.15% { offset-distance: 48.85%; animation-timing-function: linear; }
  12.31% { offset-distance: 47.96%; animation-timing-function: linear; }
  18.46% { offset-distance: 47.53%; animation-timing-function: linear; }
  24.62% { offset-distance: 47.54%; animation-timing-function: linear; }
  30.77% { offset-distance: 48.14%; animation-timing-function: linear; }
  36.92% { offset-distance: 50.08%; animation-timing-function: linear; }
  43.08% { offset-distance: 54.14%; animation-timing-function: linear; }
  49.23% { offset-distance: 61.11%; animation-timing-function: linear; }
  55.38% { offset-distance: 71.78%; animation-timing-function: linear; }
  61.54% { offset-distance: 83.61%; animation-timing-function: linear; }
  67.69% { offset-distance: 91.61%; animation-timing-function: linear; }
  73.85% { offset-distance: 96.46%; animation-timing-function: linear; }
  80% { offset-distance: 98.95%; animation-timing-function: linear; }
  86.15% { offset-distance: 99.87%; animation-timing-function: linear; }
  92.31%, 100% { offset-distance: 100%; animation-timing-function: linear; }
}
@keyframes la-rotate-3d-size {
  0% { transform: none; animation-timing-function: linear; }
  6.15% { transform: scale(1); animation-timing-function: linear; }
  12.31% { transform: scale(0.99); animation-timing-function: linear; }
  18.46% { transform: scale(0.99); animation-timing-function: linear; }
  24.62% { transform: scale(0.99); animation-timing-function: linear; }
  30.77% { transform: scale(0.99); animation-timing-function: linear; }
  36.92% { transform: scale(1); animation-timing-function: linear; }
  43.08% { transform: scale(0.97); animation-timing-function: linear; }
  49.23% { transform: scale(0.83); animation-timing-function: linear; }
  55.38% { transform: scale(0.62); animation-timing-function: linear; }
  61.54% { transform: scale(0.71); animation-timing-function: linear; }
  67.69% { transform: scale(0.9); animation-timing-function: linear; }
  73.85% { transform: scale(0.98); animation-timing-function: linear; }
  80% { transform: scale(1); animation-timing-function: linear; }
  86.15% { transform: scale(1); animation-timing-function: linear; }
  92.31%, 100% { transform: none; animation-timing-function: linear; }
}
@keyframes la-rotate-3d-fit {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.15%, 69.23% { transform: scale(.87); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.38%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rotate-3d .la-rotate-3d__tall, .la-rotate-3d .la-rotate-3d__fx-spin, .la-rotate-3d .la-rotate-3d__line, .la-rotate-3d .la-rotate-3d__fx-run, .la-rotate-3d .la-rotate-3d__head, .la-rotate-3d .la-rotate-3d__size, .la-rotate-3d .la-rotate-3d__fit { animation: none !important; } }
`

export function Rotate3dIcon({ size = 24, animate, className, ...props }: Rotate3dIconProps) {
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
      className={`la-rotate-3d${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-rotate-3d__fit">
        <path className="la-rotate-3d__tall" d="M16.472 7.528A5 10 0 1 0 13 21.798" />
        <path className="la-rotate-3d__fx-spin" d="M16.472 7.528A5 10 0 0 0 7.528 16.472 5 10 0 0 0 16.472 7.528 5 10 0 0 0 7.528 16.472 5 10 0 0 0 16.472 7.528 5 10 0 0 0 7.528 16.472 5 10 0 0 0 16.472 7.528" />
        <path className="la-rotate-3d__line" d="M21.798 11A10 5 0 1 0 19 15.57" />
        <path className="la-rotate-3d__fx-run" d="M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57" />
        <g className="la-rotate-3d__head">
          <path className="la-rotate-3d__size" d="m15.194 13.707 3.814 1.86-1.86 3.814" />
        </g>
      </g>
    </svg>
  )
}

export default Rotate3dIcon
