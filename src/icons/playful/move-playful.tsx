import { type SVGProps, useId } from 'react'

export interface MovePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Which way? Every way: the four arrows curl up into a little fellow in the middle, who looks up, right, down and
// left, cannot choose, and bursts in four; each part dashes to its own end, laying the shaft behind it, and turns
// into the head there.
const css = `
.la-move-playful .la-move-playful__fx-run-up, .la-move-playful .la-move-playful__fx-run-right, .la-move-playful .la-move-playful__fx-run-down, .la-move-playful .la-move-playful__fx-run-left, .la-move-playful .la-move-playful__fx-ball { opacity: 0; }
.la-move-playful .la-move-playful__up { transform-box: view-box; transform-origin: 12px 2px; }
.la-move-playful .la-move-playful__right { transform-box: view-box; transform-origin: 22px 12px; }
.la-move-playful .la-move-playful__down { transform-box: view-box; transform-origin: 12px 22px; }
.la-move-playful .la-move-playful__left { transform-box: view-box; transform-origin: 2px 12px; }
.la-move-playful .la-move-playful__fx-ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-move-playful .la-move-playful__fx-run-up { transform-box: view-box; transform-origin: 12px 12px; }
.la-move-playful .la-move-playful__fx-run-right { transform-box: view-box; transform-origin: 12px 12px; }
.la-move-playful .la-move-playful__fx-run-down { transform-box: view-box; transform-origin: 12px 12px; }
.la-move-playful .la-move-playful__fx-run-left { transform-box: view-box; transform-origin: 12px 12px; }
.la-move-playful:hover .la-move-playful__up, .la-move-playful.la-on .la-move-playful__up { animation: la-move-playful-up 1.13s both; }
.la-move-playful:hover .la-move-playful__right, .la-move-playful.la-on .la-move-playful__right { animation: la-move-playful-right 1.13s both; }
.la-move-playful:hover .la-move-playful__down, .la-move-playful.la-on .la-move-playful__down { animation: la-move-playful-down 1.13s both; }
.la-move-playful:hover .la-move-playful__left, .la-move-playful.la-on .la-move-playful__left { animation: la-move-playful-left 1.13s both; }
.la-move-playful:hover .la-move-playful__shafts, .la-move-playful.la-on .la-move-playful__shafts { animation: la-move-playful-shafts 1.13s both; }
.la-move-playful:hover .la-move-playful__fx-ball, .la-move-playful.la-on .la-move-playful__fx-ball { animation: la-move-playful-ball 1.13s both; }
.la-move-playful:hover .la-move-playful__gaze, .la-move-playful.la-on .la-move-playful__gaze { animation: la-move-playful-gaze 1.13s both; }
.la-move-playful:hover .la-move-playful__fx-run-up, .la-move-playful.la-on .la-move-playful__fx-run-up { animation: la-move-playful-run-up 1.13s both; }
.la-move-playful:hover .la-move-playful__fx-run-right, .la-move-playful.la-on .la-move-playful__fx-run-right { animation: la-move-playful-run-right 1.13s both; }
.la-move-playful:hover .la-move-playful__fx-run-down, .la-move-playful.la-on .la-move-playful__fx-run-down { animation: la-move-playful-run-down 1.13s both; }
.la-move-playful:hover .la-move-playful__fx-run-left, .la-move-playful.la-on .la-move-playful__fx-run-left { animation: la-move-playful-run-left 1.13s both; }
@keyframes la-move-playful-up {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  16.81% { opacity: 1; transform: translate(0px, 8.4px) scale(.4); animation-timing-function: steps(1, end); }
  17.26% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  82.3% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.69%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-playful-right {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  16.81% { opacity: 1; transform: translate(-8.4px, 0px) scale(.4); animation-timing-function: steps(1, end); }
  17.26% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  82.3% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.69%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-playful-down {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  16.81% { opacity: 1; transform: translate(0px, -8.4px) scale(.4); animation-timing-function: steps(1, end); }
  17.26% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  82.3% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.69%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-playful-left {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  16.81% { opacity: 1; transform: translate(8.4px, 0px) scale(.4); animation-timing-function: steps(1, end); }
  17.26% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  82.3% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.69%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-playful-shafts {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  16.81% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  17.26% { opacity: 0; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  68.14% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  83.19% { opacity: 1; stroke-dasharray: 0.44 2; stroke-dashoffset: -0.29; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92.04%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-playful-ball {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  7.96% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.35%, 58.41% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.37% { opacity: 1; transform: scale(.85); animation-timing-function: steps(1, end); }
  66.81%, 100% { opacity: 0; transform: none; }
}
@keyframes la-move-playful-gaze {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  18.14%, 23.89% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28.76%, 33.63% { opacity: 1; transform: translate(0px, -1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  38.5%, 43.36% { opacity: 1; transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  48.23%, 53.1% { opacity: 1; transform: translate(0px, 1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  57.96%, 61.06% { opacity: 1; transform: translate(-1.6px, 0px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  65.49%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-playful-run-up {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  66.37% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  83.19% { opacity: 1; transform: translate(0px, -6.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.27% { opacity: 1; transform: translate(0px, -10px) scale(.35); animation-timing-function: steps(1, end); }
  90.71%, 100% { opacity: 0; transform: none; }
}
@keyframes la-move-playful-run-right {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  66.37% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  83.19% { opacity: 1; transform: translate(6.6px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.27% { opacity: 1; transform: translate(10px, 0px) scale(.35); animation-timing-function: steps(1, end); }
  90.71%, 100% { opacity: 0; transform: none; }
}
@keyframes la-move-playful-run-down {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  66.37% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  83.19% { opacity: 1; transform: translate(0px, 6.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.27% { opacity: 1; transform: translate(0px, 10px) scale(.35); animation-timing-function: steps(1, end); }
  90.71%, 100% { opacity: 0; transform: none; }
}
@keyframes la-move-playful-run-left {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  66.37% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  83.19% { opacity: 1; transform: translate(-6.6px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.27% { opacity: 1; transform: translate(-10px, 0px) scale(.35); animation-timing-function: steps(1, end); }
  90.71%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-move-playful .la-move-playful__up, .la-move-playful .la-move-playful__right, .la-move-playful .la-move-playful__down, .la-move-playful .la-move-playful__left, .la-move-playful .la-move-playful__shafts, .la-move-playful .la-move-playful__fx-ball, .la-move-playful .la-move-playful__gaze, .la-move-playful .la-move-playful__fx-run-up, .la-move-playful .la-move-playful__fx-run-right, .la-move-playful .la-move-playful__fx-run-down, .la-move-playful .la-move-playful__fx-run-left { animation: none !important; } }
`

export function MovePlayfulIcon({ size = 24, animate, className, ...props }: MovePlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const eyesId = `la-move-playful-eyes-${uid}`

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
      className={`la-move-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={eyesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-move-playful__gaze" fill="#000" stroke="none" d="M10.25 10.25a1.2 1.75 0 1 0 0 3.5 1.2 1.75 0 1 0 0-3.5zM13.75 10.25a1.2 1.75 0 1 0 0 3.5 1.2 1.75 0 1 0 0-3.5z" />
        </mask>
      </defs>
      <path className="la-move-playful__shafts" pathLength={1} d="M12 2v20" />
      <path className="la-move-playful__shafts" pathLength={1} d="M2 12h20" />
      <path className="la-move-playful__up" d="m9 5 3-3 3 3" />
      <path className="la-move-playful__right" d="m19 9 3 3-3 3" />
      <path className="la-move-playful__down" d="m15 19-3 3-3-3" />
      <path className="la-move-playful__left" d="m5 9-3 3 3 3" />
      <path className="la-move-playful__fx-run-up" fill="currentColor" stroke="none" fillRule="evenodd" d="M8.8 12a3.2 3.2 0 1 0 6.4 0 3.2 3.2 0 1 0 -6.4 0zM10.88 9.88a0.77 1.12 0 1 0 0 2.24 0.77 1.12 0 1 0 0-2.24zM13.12 9.88a0.77 1.12 0 1 0 0 2.24 0.77 1.12 0 1 0 0-2.24z" />
      <path className="la-move-playful__fx-run-right" fill="currentColor" stroke="none" fillRule="evenodd" d="M8.8 12a3.2 3.2 0 1 0 6.4 0 3.2 3.2 0 1 0 -6.4 0zM11.98 10.88a0.77 1.12 0 1 0 0 2.24 0.77 1.12 0 1 0 0-2.24zM14.22 10.88a0.77 1.12 0 1 0 0 2.24 0.77 1.12 0 1 0 0-2.24z" />
      <path className="la-move-playful__fx-run-down" fill="currentColor" stroke="none" fillRule="evenodd" d="M8.8 12a3.2 3.2 0 1 0 6.4 0 3.2 3.2 0 1 0 -6.4 0zM10.88 11.88a0.77 1.12 0 1 0 0 2.24 0.77 1.12 0 1 0 0-2.24zM13.12 11.88a0.77 1.12 0 1 0 0 2.24 0.77 1.12 0 1 0 0-2.24z" />
      <path className="la-move-playful__fx-run-left" fill="currentColor" stroke="none" fillRule="evenodd" d="M8.8 12a3.2 3.2 0 1 0 6.4 0 3.2 3.2 0 1 0 -6.4 0zM9.78 10.88a0.77 1.12 0 1 0 0 2.24 0.77 1.12 0 1 0 0-2.24zM12.02 10.88a0.77 1.12 0 1 0 0 2.24 0.77 1.12 0 1 0 0-2.24z" />
      <g className="la-move-playful__fx-ball">
        <circle className="la-move-playful__fx-ball-in" cx="12" cy="12" r="5.2" fill="currentColor" stroke="none" mask={`url(#${eyesId})`} />
      </g>
    </svg>
  )
}

export default MovePlayfulIcon
