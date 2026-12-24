import { type SVGProps, useId } from 'react'

export interface MoveHorizontalPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Which way? Both: the two arrows curl up into a little fellow in the middle, who looks one way, then the other,
// cannot choose, and splits in two; each half dashes to its own end, laying the shaft behind it, and turns into the
// head there.
const css = `
.la-move-horizontal-playful .la-move-horizontal-playful__fx-run-right, .la-move-horizontal-playful .la-move-horizontal-playful__fx-run-left, .la-move-horizontal-playful .la-move-horizontal-playful__fx-ball { opacity: 0; }
.la-move-horizontal-playful .la-move-horizontal-playful__right { transform-box: view-box; transform-origin: 22px 12px; }
.la-move-horizontal-playful .la-move-horizontal-playful__left { transform-box: view-box; transform-origin: 2px 12px; }
.la-move-horizontal-playful .la-move-horizontal-playful__fx-ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-move-horizontal-playful .la-move-horizontal-playful__fx-run-right { transform-box: view-box; transform-origin: 12px 12px; }
.la-move-horizontal-playful .la-move-horizontal-playful__fx-run-left { transform-box: view-box; transform-origin: 12px 12px; }
.la-move-horizontal-playful:hover .la-move-horizontal-playful__right, .la-move-horizontal-playful.la-on .la-move-horizontal-playful__right { animation: la-move-horizontal-playful-right 1s both; }
.la-move-horizontal-playful:hover .la-move-horizontal-playful__left, .la-move-horizontal-playful.la-on .la-move-horizontal-playful__left { animation: la-move-horizontal-playful-left 1s both; }
.la-move-horizontal-playful:hover .la-move-horizontal-playful__shaft, .la-move-horizontal-playful.la-on .la-move-horizontal-playful__shaft { animation: la-move-horizontal-playful-shaft 1s both; }
.la-move-horizontal-playful:hover .la-move-horizontal-playful__fx-ball, .la-move-horizontal-playful.la-on .la-move-horizontal-playful__fx-ball { animation: la-move-horizontal-playful-ball 1s both; }
.la-move-horizontal-playful:hover .la-move-horizontal-playful__gaze, .la-move-horizontal-playful.la-on .la-move-horizontal-playful__gaze { animation: la-move-horizontal-playful-gaze 1s both; }
.la-move-horizontal-playful:hover .la-move-horizontal-playful__fx-run-right, .la-move-horizontal-playful.la-on .la-move-horizontal-playful__fx-run-right { animation: la-move-horizontal-playful-run-right 1s both; }
.la-move-horizontal-playful:hover .la-move-horizontal-playful__fx-run-left, .la-move-horizontal-playful.la-on .la-move-horizontal-playful__fx-run-left { animation: la-move-horizontal-playful-run-left 1s both; }
@keyframes la-move-horizontal-playful-right {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  19% { opacity: 1; transform: translate(-8.4px, 0px) scale(.4); animation-timing-function: steps(1, end); }
  19.5% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-horizontal-playful-left {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  19% { opacity: 1; transform: translate(8.4px, 0px) scale(.4); animation-timing-function: steps(1, end); }
  19.5% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-horizontal-playful-shaft {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  19% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  19.5% { opacity: 0; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  64% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  81% { opacity: 1; stroke-dasharray: 0.38 2; stroke-dashoffset: -0.32; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-horizontal-playful-ball {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  9% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23%, 53% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62% { opacity: 1; transform: scale(.85); animation-timing-function: steps(1, end); }
  62.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-move-horizontal-playful-gaze {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  20.5%, 27% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32.5%, 42.5% { opacity: 1; transform: translate(1.4px, 0px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  48%, 56% { opacity: 1; transform: translate(-1.4px, 0px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  61%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-horizontal-playful-run-right {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  81% { opacity: 1; transform: translate(6.3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89% { opacity: 1; transform: translate(10px, 0px) scale(.35); animation-timing-function: steps(1, end); }
  89.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-move-horizontal-playful-run-left {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  81% { opacity: 1; transform: translate(-6.3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89% { opacity: 1; transform: translate(-10px, 0px) scale(.35); animation-timing-function: steps(1, end); }
  89.5%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-move-horizontal-playful .la-move-horizontal-playful__right, .la-move-horizontal-playful .la-move-horizontal-playful__left, .la-move-horizontal-playful .la-move-horizontal-playful__shaft, .la-move-horizontal-playful .la-move-horizontal-playful__fx-ball, .la-move-horizontal-playful .la-move-horizontal-playful__gaze, .la-move-horizontal-playful .la-move-horizontal-playful__fx-run-right, .la-move-horizontal-playful .la-move-horizontal-playful__fx-run-left { animation: none !important; } }
`

export function MoveHorizontalPlayfulIcon({ size = 24, animate, className, ...props }: MoveHorizontalPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const eyesId = `la-move-horizontal-playful-eyes-${uid}`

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
      className={`la-move-horizontal-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={eyesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-move-horizontal-playful__gaze" fill="#000" stroke="none" d="M10.25 10.25a1.2 1.75 0 1 0 0 3.5 1.2 1.75 0 1 0 0-3.5zM13.75 10.25a1.2 1.75 0 1 0 0 3.5 1.2 1.75 0 1 0 0-3.5z" />
        </mask>
      </defs>
      <path className="la-move-horizontal-playful__shaft" pathLength={1} d="M2 12h20" />
      <path className="la-move-horizontal-playful__right" d="m18 8 4 4-4 4" />
      <path className="la-move-horizontal-playful__left" d="m6 8-4 4 4 4" />
      <path className="la-move-horizontal-playful__fx-run-right" fill="currentColor" stroke="none" fillRule="evenodd" d="M8.5 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0 -7 0zM11.88 10.78a0.84 1.22 0 1 0 0 2.44 0.84 1.22 0 1 0 0-2.44zM14.32 10.78a0.84 1.22 0 1 0 0 2.44 0.84 1.22 0 1 0 0-2.44z" />
      <path className="la-move-horizontal-playful__fx-run-left" fill="currentColor" stroke="none" fillRule="evenodd" d="M8.5 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0 -7 0zM9.68 10.78a0.84 1.22 0 1 0 0 2.44 0.84 1.22 0 1 0 0-2.44zM12.13 10.78a0.84 1.22 0 1 0 0 2.44 0.84 1.22 0 1 0 0-2.44z" />
      <g className="la-move-horizontal-playful__fx-ball">
        <circle className="la-move-horizontal-playful__fx-ball-in" cx="12" cy="12" r="5.2" fill="currentColor" stroke="none" mask={`url(#${eyesId})`} />
      </g>
    </svg>
  )
}

export default MoveHorizontalPlayfulIcon
