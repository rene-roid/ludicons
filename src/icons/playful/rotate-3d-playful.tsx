import { type SVGProps, useId } from 'react'

export interface Rotate3dPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Round he goes: the tall orbit winds itself up into a round fellow in the middle, and the arrow races once round
// him, big in front of his face, small and out of sight behind his back, and spins him with it: his eyes slide off
// one side and come round again on the other. Then he unwinds.
const css = `
.la-rotate-3d-playful .la-rotate-3d-playful__head { transform-box: view-box; transform-origin: 0 0; offset-anchor: 19px 15.57px; offset-rotate: auto 26.1deg; }
.la-rotate-3d-playful .la-rotate-3d-playful__fx-run, .la-rotate-3d-playful .la-rotate-3d-playful__fx-ball { opacity: 0; }
.la-rotate-3d-playful .la-rotate-3d-playful__size { transform-box: view-box; transform-origin: 19.008px 15.567px; }
.la-rotate-3d-playful .la-rotate-3d-playful__fx-ball { transform-box: view-box; transform-origin: 12px 10px; }
.la-rotate-3d-playful .la-rotate-3d-playful__fit { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-3d-playful:hover .la-rotate-3d-playful__line, .la-rotate-3d-playful.la-on .la-rotate-3d-playful__line { animation: la-rotate-3d-playful-line 1.08s both; }
.la-rotate-3d-playful:hover .la-rotate-3d-playful__fx-run, .la-rotate-3d-playful.la-on .la-rotate-3d-playful__fx-run { animation: la-rotate-3d-playful-run 1.08s both; }
.la-rotate-3d-playful:hover .la-rotate-3d-playful__head, .la-rotate-3d-playful.la-on .la-rotate-3d-playful__head { animation: la-rotate-3d-playful-head 1.08s both; }
.la-rotate-3d-playful:hover .la-rotate-3d-playful__size, .la-rotate-3d-playful.la-on .la-rotate-3d-playful__size { animation: la-rotate-3d-playful-size 1.08s both; }
.la-rotate-3d-playful:hover .la-rotate-3d-playful__near, .la-rotate-3d-playful.la-on .la-rotate-3d-playful__near { animation: la-rotate-3d-playful-near 1.08s both; }
.la-rotate-3d-playful:hover .la-rotate-3d-playful__fx-ball, .la-rotate-3d-playful.la-on .la-rotate-3d-playful__fx-ball { animation: la-rotate-3d-playful-ball 1.08s both; }
.la-rotate-3d-playful:hover .la-rotate-3d-playful__tall, .la-rotate-3d-playful.la-on .la-rotate-3d-playful__tall { animation: la-rotate-3d-playful-tall 1.08s both; }
.la-rotate-3d-playful:hover .la-rotate-3d-playful__eyes, .la-rotate-3d-playful.la-on .la-rotate-3d-playful__eyes { animation: la-rotate-3d-playful-eyes 1.08s both; }
.la-rotate-3d-playful:hover .la-rotate-3d-playful__fit, .la-rotate-3d-playful.la-on .la-rotate-3d-playful__fit { animation: la-rotate-3d-playful-fit 1.08s both; }
@keyframes la-rotate-3d-playful-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.46% { opacity: 0; animation-timing-function: steps(1, end); }
  88.89%, 100% { opacity: 1; }
}
@keyframes la-rotate-3d-playful-run {
  0% { opacity: 0; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -5.94px; animation-timing-function: steps(1, end); }
  0.46%, 2.78% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -5.94px; animation-timing-function: linear; }
  11.11% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -4.74px; animation-timing-function: linear; }
  16.67% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -5.06px; animation-timing-function: linear; }
  22.22% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -6.07px; animation-timing-function: linear; }
  27.78% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -7.89px; animation-timing-function: linear; }
  33.33% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -10.61px; animation-timing-function: linear; }
  38.89% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -14.3px; animation-timing-function: linear; }
  44.44% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -18.98px; animation-timing-function: linear; }
  50% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -24.54px; animation-timing-function: linear; }
  55.56% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -30.63px; animation-timing-function: linear; }
  61.11% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -36.76px; animation-timing-function: linear; }
  66.67% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -42.37px; animation-timing-function: linear; }
  72.22% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -47.04px; animation-timing-function: linear; }
  77.78% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -50.59px; animation-timing-function: linear; }
  83.33% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -53.01px; animation-timing-function: linear; }
  88.89% { opacity: 1; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -54.38px; animation-timing-function: steps(1, end); }
  89.07%, 100% { opacity: 0; stroke-dasharray: 42.5px 200px; stroke-dashoffset: -5.94px; }
}
@keyframes la-rotate-3d-playful-head {
  0%, 2.78% { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 50%; animation-timing-function: linear; }
  11.11% { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 48.76%; animation-timing-function: linear; }
  16.67% { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 49.09%; animation-timing-function: linear; }
  22.22% { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 50.14%; animation-timing-function: linear; }
  27.78% { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 52.02%; animation-timing-function: linear; }
  33.33% { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 54.82%; animation-timing-function: linear; }
  38.89% { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 58.63%; animation-timing-function: linear; }
  44.44% { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 63.47%; animation-timing-function: linear; }
  50% { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 69.2%; animation-timing-function: linear; }
  55.56% { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 75.49%; animation-timing-function: linear; }
  61.11% { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 81.81%; animation-timing-function: linear; }
  66.67% { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 87.6%; animation-timing-function: linear; }
  72.22% { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 92.43%; animation-timing-function: linear; }
  77.78% { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 96.09%; animation-timing-function: linear; }
  83.33% { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 98.59%; animation-timing-function: linear; }
  88.89%, 100% { offset-path: path('M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57'); offset-distance: 100%; }
}
@keyframes la-rotate-3d-playful-size {
  0%, 2.78% { transform: none; animation-timing-function: linear; }
  11.11%, 22.22% { transform: scale(1); animation-timing-function: linear; }
  27.78% { transform: scale(0.95); animation-timing-function: linear; }
  33.33% { transform: scale(0.84); animation-timing-function: linear; }
  38.89% { transform: scale(0.7); animation-timing-function: linear; }
  44.44% { transform: scale(0.62); animation-timing-function: linear; }
  50% { transform: scale(0.6); animation-timing-function: linear; }
  55.56% { transform: scale(0.68); animation-timing-function: linear; }
  61.11% { transform: scale(0.91); animation-timing-function: linear; }
  66.67%, 83.33% { transform: scale(1); animation-timing-function: linear; }
  88.89%, 100% { transform: none; }
}
@keyframes la-rotate-3d-playful-near {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  32.41% { opacity: 0; animation-timing-function: steps(1, end); }
  59.26%, 100% { opacity: 1; }
}
@keyframes la-rotate-3d-playful-ball {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  8.33% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.3%, 74.07% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  81.94% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  82.04%, 100% { opacity: 0; transform: none; }
}
@keyframes la-rotate-3d-playful-tall {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  15.74% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: -.5; animation-timing-function: steps(1, end); }
  15.93% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: -.5; animation-timing-function: steps(1, end); }
  76.85% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: -.5; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  93.52%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-rotate-3d-playful-eyes {
  0%, 30.56% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  45.37% { transform: translateX(10px); animation-timing-function: steps(1, end); }
  50% { transform: translateX(-10px); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  63.89%, 100% { transform: none; }
}
@keyframes la-rotate-3d-playful-fit {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16.67%, 70.37% { transform: scale(.88); animation-timing-function: ease-in-out; }
  88.89%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rotate-3d-playful .la-rotate-3d-playful__line, .la-rotate-3d-playful .la-rotate-3d-playful__fx-run, .la-rotate-3d-playful .la-rotate-3d-playful__head, .la-rotate-3d-playful .la-rotate-3d-playful__size, .la-rotate-3d-playful .la-rotate-3d-playful__near, .la-rotate-3d-playful .la-rotate-3d-playful__fx-ball, .la-rotate-3d-playful .la-rotate-3d-playful__tall, .la-rotate-3d-playful .la-rotate-3d-playful__eyes, .la-rotate-3d-playful .la-rotate-3d-playful__fit { animation: none !important; } }
`

export function Rotate3dPlayfulIcon({ size = 24, animate, className, ...props }: Rotate3dPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const faceId = `la-rotate-3d-playful-face-${uid}`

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
      className={`la-rotate-3d-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={faceId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-rotate-3d-playful__eyes" stroke="#000" strokeWidth={2.2} d="M9.4 9.5v1.3M13.4 9.5v1.3" />
          <path stroke="#000" strokeWidth={4.4} d="M2 12a10 5 0 0 0 20 0" />
          <g className="la-rotate-3d-playful__near">
            <g className="la-rotate-3d-playful__head">
              <path className="la-rotate-3d-playful__size" stroke="#000" strokeWidth={4.6} d="m15.194 13.707 3.814 1.86-1.86 3.814" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-rotate-3d-playful__fit">
      <path className="la-rotate-3d-playful__tall" pathLength={1} d="M16.472 7.528A5 10 0 1 0 13 21.798" />
      <path className="la-rotate-3d-playful__line" d="M21.798 11A10 5 0 1 0 19 15.57" />
      <path className="la-rotate-3d-playful__fx-run" d="M19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57A10 5 0 0 0 5 8.43 10 5 0 0 0 19 15.57" />
      <g className="la-rotate-3d-playful__head">
        <path className="la-rotate-3d-playful__size" d="m15.194 13.707 3.814 1.86-1.86 3.814" />
      </g>
      <g className="la-rotate-3d-playful__fx-ball">
        <circle className="la-rotate-3d-playful__fx-ball-in" cx="12" cy="9.4" r="6.8" fill="currentColor" stroke="none" mask={`url(#${faceId})`} />
      </g>
      </g>
    </svg>
  )
}

export default Rotate3dPlayfulIcon
