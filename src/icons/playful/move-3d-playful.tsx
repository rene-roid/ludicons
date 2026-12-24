import { type SVGProps, useId } from 'react'

export interface Move3dPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Three ways to go: the axes curl up into a little fellow in the corner, who looks up, along, and off into the
// distance, and goes all three ways at once: one of him runs up, one along, and one away from us, getting smaller
// and smaller, each laying its axis behind it.
const css = `
.la-move-3d-playful .la-move-3d-playful__fx-run-up, .la-move-3d-playful .la-move-3d-playful__fx-run-right, .la-move-3d-playful .la-move-3d-playful__fx-run-depth, .la-move-3d-playful .la-move-3d-playful__fx-ball { opacity: 0; }
.la-move-3d-playful .la-move-3d-playful__up { transform-box: view-box; transform-origin: 5px 3px; }
.la-move-3d-playful .la-move-3d-playful__right { transform-box: view-box; transform-origin: 21px 19px; }
.la-move-3d-playful .la-move-3d-playful__fx-ball { transform-box: view-box; transform-origin: 6px 18px; }
.la-move-3d-playful .la-move-3d-playful__fx-run-up { transform-box: view-box; transform-origin: 6px 18px; }
.la-move-3d-playful .la-move-3d-playful__fx-run-right { transform-box: view-box; transform-origin: 6px 18px; }
.la-move-3d-playful .la-move-3d-playful__fx-run-depth { transform-box: view-box; transform-origin: 6px 18px; }
.la-move-3d-playful:hover .la-move-3d-playful__up, .la-move-3d-playful.la-on .la-move-3d-playful__up { animation: la-move-3d-playful-up 1.08s both; }
.la-move-3d-playful:hover .la-move-3d-playful__right, .la-move-3d-playful.la-on .la-move-3d-playful__right { animation: la-move-3d-playful-right 1.08s both; }
.la-move-3d-playful:hover .la-move-3d-playful__axes, .la-move-3d-playful.la-on .la-move-3d-playful__axes { animation: la-move-3d-playful-axes 1.08s both; }
.la-move-3d-playful:hover .la-move-3d-playful__axes-z, .la-move-3d-playful.la-on .la-move-3d-playful__axes-z { animation: la-move-3d-playful-axes-z 1.08s both; }
.la-move-3d-playful:hover .la-move-3d-playful__fx-ball, .la-move-3d-playful.la-on .la-move-3d-playful__fx-ball { animation: la-move-3d-playful-ball 1.08s both; }
.la-move-3d-playful:hover .la-move-3d-playful__gaze, .la-move-3d-playful.la-on .la-move-3d-playful__gaze { animation: la-move-3d-playful-gaze 1.08s both; }
.la-move-3d-playful:hover .la-move-3d-playful__fx-run-up, .la-move-3d-playful.la-on .la-move-3d-playful__fx-run-up { animation: la-move-3d-playful-run-up 1.08s both; }
.la-move-3d-playful:hover .la-move-3d-playful__fx-run-right, .la-move-3d-playful.la-on .la-move-3d-playful__fx-run-right { animation: la-move-3d-playful-run-right 1.08s both; }
.la-move-3d-playful:hover .la-move-3d-playful__fx-run-depth, .la-move-3d-playful.la-on .la-move-3d-playful__fx-run-depth { animation: la-move-3d-playful-run-depth 1.08s both; }
@keyframes la-move-3d-playful-up {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  17.59% { opacity: 1; transform: translate(0.89px, 13.4px) scale(.4); animation-timing-function: steps(1, end); }
  18.06% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  81.48% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.44%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-3d-playful-right {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  17.59% { opacity: 1; transform: translate(-13.4px, -0.89px) scale(.4); animation-timing-function: steps(1, end); }
  18.06% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  81.48% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.44%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-3d-playful-axes {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  17.59% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  18.06% { opacity: 0; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  66.67% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  82.41% { opacity: 1; stroke-dasharray: 0.64 2; stroke-dashoffset: -0.19; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91.67%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-3d-playful-axes-z {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  17.59% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  18.06% { opacity: 0; stroke-dasharray: 0.02 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  66.67% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  92.59% { opacity: 1; stroke-dasharray: 0.84 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.37%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-3d-playful-ball {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  8.33% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.3%, 56.48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.81% { opacity: 1; transform: scale(.85); animation-timing-function: steps(1, end); }
  65.28%, 100% { opacity: 0; transform: none; }
}
@keyframes la-move-3d-playful-gaze {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  18.98%, 25% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30.09%, 37.04% { opacity: 1; transform: translate(0px, -1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  42.13%, 49.07% { opacity: 1; transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54.17%, 59.26% { opacity: 1; transform: translate(1.13px, -1.06px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  63.89%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-3d-playful-run-up {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  64.81% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  82.41% { opacity: 1; transform: translate(-0.77px, -11.61px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89.81% { opacity: 1; transform: translate(-1px, -15px) scale(.35); animation-timing-function: steps(1, end); }
  90.28%, 100% { opacity: 0; transform: none; }
}
@keyframes la-move-3d-playful-run-right {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  64.81% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  82.41% { opacity: 1; transform: translate(11.61px, 0.77px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89.81% { opacity: 1; transform: translate(15px, 1px) scale(.35); animation-timing-function: steps(1, end); }
  90.28%, 100% { opacity: 0; transform: none; }
}
@keyframes la-move-3d-playful-run-depth {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  64.81% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  92.59% { opacity: 1; transform: translate(4.29px, -4.29px) scale(.35); animation-timing-function: steps(1, end); }
  93.06%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-move-3d-playful .la-move-3d-playful__up, .la-move-3d-playful .la-move-3d-playful__right, .la-move-3d-playful .la-move-3d-playful__axes, .la-move-3d-playful .la-move-3d-playful__axes-z, .la-move-3d-playful .la-move-3d-playful__fx-ball, .la-move-3d-playful .la-move-3d-playful__gaze, .la-move-3d-playful .la-move-3d-playful__fx-run-up, .la-move-3d-playful .la-move-3d-playful__fx-run-right, .la-move-3d-playful .la-move-3d-playful__fx-run-depth { animation: none !important; } }
`

export function Move3dPlayfulIcon({ size = 24, animate, className, ...props }: Move3dPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const eyesId = `la-move-3d-playful-eyes-${uid}`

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
      className={`la-move-3d-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={eyesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-move-3d-playful__gaze" fill="#000" stroke="none" d="M4.25 16.25a1.2 1.75 0 1 0 0 3.5 1.2 1.75 0 1 0 0-3.5zM7.75 16.25a1.2 1.75 0 1 0 0 3.5 1.2 1.75 0 1 0 0-3.5z" />
        </mask>
      </defs>
      <path className="la-move-3d-playful__axes" pathLength={1} d="M5 3v16h16" />
      <path className="la-move-3d-playful__axes-z" pathLength={1} d="m5 19 6-6" />
      <path className="la-move-3d-playful__up" d="m2 6 3-3 3 3" />
      <path className="la-move-3d-playful__right" d="m18 16 3 3-3 3" />
      <path className="la-move-3d-playful__fx-run-up" fill="currentColor" stroke="none" fillRule="evenodd" d="M2.8 18a3.2 3.2 0 1 0 6.4 0 3.2 3.2 0 1 0 -6.4 0zM4.81 15.88a0.77 1.12 0 1 0 0 2.24 0.77 1.12 0 1 0 0-2.24zM7.05 15.88a0.77 1.12 0 1 0 0 2.24 0.77 1.12 0 1 0 0-2.24z" />
      <path className="la-move-3d-playful__fx-run-right" fill="currentColor" stroke="none" fillRule="evenodd" d="M2.8 18a3.2 3.2 0 1 0 6.4 0 3.2 3.2 0 1 0 -6.4 0zM5.98 16.95a0.77 1.12 0 1 0 0 2.24 0.77 1.12 0 1 0 0-2.24zM8.22 16.95a0.77 1.12 0 1 0 0 2.24 0.77 1.12 0 1 0 0-2.24z" />
      <path className="la-move-3d-playful__fx-run-depth" fill="currentColor" stroke="none" fillRule="evenodd" d="M2.8 18a3.2 3.2 0 1 0 6.4 0 3.2 3.2 0 1 0 -6.4 0zM5.66 16.17a0.77 1.12 0 1 0 0 2.24 0.77 1.12 0 1 0 0-2.24zM7.9 16.17a0.77 1.12 0 1 0 0 2.24 0.77 1.12 0 1 0 0-2.24z" />
      <g className="la-move-3d-playful__fx-ball">
        <circle className="la-move-3d-playful__fx-ball-in" cx="6" cy="18" r="4.8" fill="currentColor" stroke="none" mask={`url(#${eyesId})`} />
      </g>
    </svg>
  )
}

export default Move3dPlayfulIcon
