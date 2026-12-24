import { type SVGProps, useId } from 'react'

export interface MoveDiagonal2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Which way? Both: the two arrows curl up into a little fellow in the middle, who looks one way, then the other,
// cannot choose, and splits in two; each half dashes to its own end, laying the shaft behind it, and turns into the
// head there.
const css = `
.la-move-diagonal-2 .la-move-diagonal-2__fx-run-nw, .la-move-diagonal-2 .la-move-diagonal-2__fx-run-se, .la-move-diagonal-2 .la-move-diagonal-2__fx-ball { opacity: 0; }
.la-move-diagonal-2 .la-move-diagonal-2__nw { transform-box: view-box; transform-origin: 5px 5px; }
.la-move-diagonal-2 .la-move-diagonal-2__se { transform-box: view-box; transform-origin: 19px 19px; }
.la-move-diagonal-2 .la-move-diagonal-2__fx-ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-move-diagonal-2 .la-move-diagonal-2__fx-run-nw { transform-box: view-box; transform-origin: 12px 12px; }
.la-move-diagonal-2 .la-move-diagonal-2__fx-run-se { transform-box: view-box; transform-origin: 12px 12px; }
.la-move-diagonal-2:hover .la-move-diagonal-2__nw, .la-move-diagonal-2.la-on .la-move-diagonal-2__nw { animation: la-move-diagonal-2-nw 1s both; }
.la-move-diagonal-2:hover .la-move-diagonal-2__se, .la-move-diagonal-2.la-on .la-move-diagonal-2__se { animation: la-move-diagonal-2-se 1s both; }
.la-move-diagonal-2:hover .la-move-diagonal-2__shaft, .la-move-diagonal-2.la-on .la-move-diagonal-2__shaft { animation: la-move-diagonal-2-shaft 1s both; }
.la-move-diagonal-2:hover .la-move-diagonal-2__fx-ball, .la-move-diagonal-2.la-on .la-move-diagonal-2__fx-ball { animation: la-move-diagonal-2-ball 1s both; }
.la-move-diagonal-2:hover .la-move-diagonal-2__gaze, .la-move-diagonal-2.la-on .la-move-diagonal-2__gaze { animation: la-move-diagonal-2-gaze 1s both; }
.la-move-diagonal-2:hover .la-move-diagonal-2__fx-run-nw, .la-move-diagonal-2.la-on .la-move-diagonal-2__fx-run-nw { animation: la-move-diagonal-2-run-nw 1s both; }
.la-move-diagonal-2:hover .la-move-diagonal-2__fx-run-se, .la-move-diagonal-2.la-on .la-move-diagonal-2__fx-run-se { animation: la-move-diagonal-2-run-se 1s both; }
@keyframes la-move-diagonal-2-nw {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  19% { opacity: 1; transform: translate(5.87px, 5.87px) scale(.4); animation-timing-function: steps(1, end); }
  19.5% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-diagonal-2-se {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  19% { opacity: 1; transform: translate(-5.87px, -5.87px) scale(.4); animation-timing-function: steps(1, end); }
  19.5% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-diagonal-2-shaft {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  19% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  19.5% { opacity: 0; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  64% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  81% { opacity: 1; stroke-dasharray: 0.37 2; stroke-dashoffset: -0.32; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-diagonal-2-ball {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  9% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23%, 53% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62% { opacity: 1; transform: scale(.85); animation-timing-function: steps(1, end); }
  62.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-move-diagonal-2-gaze {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  20.5%, 27% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32.5%, 42.5% { opacity: 1; transform: translate(-1.13px, -1.06px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  48%, 56% { opacity: 1; transform: translate(1.13px, 1.06px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  61%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-diagonal-2-run-nw {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  81% { opacity: 1; transform: translate(-4.38px, -4.38px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89% { opacity: 1; transform: translate(-7px, -7px) scale(.35); animation-timing-function: steps(1, end); }
  89.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-move-diagonal-2-run-se {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  81% { opacity: 1; transform: translate(4.38px, 4.38px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89% { opacity: 1; transform: translate(7px, 7px) scale(.35); animation-timing-function: steps(1, end); }
  89.5%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-move-diagonal-2 .la-move-diagonal-2__nw, .la-move-diagonal-2 .la-move-diagonal-2__se, .la-move-diagonal-2 .la-move-diagonal-2__shaft, .la-move-diagonal-2 .la-move-diagonal-2__fx-ball, .la-move-diagonal-2 .la-move-diagonal-2__gaze, .la-move-diagonal-2 .la-move-diagonal-2__fx-run-nw, .la-move-diagonal-2 .la-move-diagonal-2__fx-run-se { animation: none !important; } }
`

export function MoveDiagonal2Icon({ size = 24, animate, className, ...props }: MoveDiagonal2IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const eyesId = `la-move-diagonal-2-eyes-${uid}`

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
      className={`la-move-diagonal-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={eyesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-move-diagonal-2__gaze" fill="#000" stroke="none" d="M10.25 10.25a1.2 1.75 0 1 0 0 3.5 1.2 1.75 0 1 0 0-3.5zM13.75 10.25a1.2 1.75 0 1 0 0 3.5 1.2 1.75 0 1 0 0-3.5z" />
        </mask>
      </defs>
      <path className="la-move-diagonal-2__shaft" pathLength={1} d="m5 5 14 14" />
      <path className="la-move-diagonal-2__nw" d="M5 11V5h6" />
      <path className="la-move-diagonal-2__se" d="M19 13v6h-6" />
      <path className="la-move-diagonal-2__fx-run-nw" fill="currentColor" stroke="none" fillRule="evenodd" d="M8.5 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0 -7 0zM10 10.07a0.84 1.22 0 1 0 0 2.44 0.84 1.22 0 1 0 0-2.44zM12.45 10.07a0.84 1.22 0 1 0 0 2.44 0.84 1.22 0 1 0 0-2.44z" />
      <path className="la-move-diagonal-2__fx-run-se" fill="currentColor" stroke="none" fillRule="evenodd" d="M8.5 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0 -7 0zM11.55 11.49a0.84 1.22 0 1 0 0 2.44 0.84 1.22 0 1 0 0-2.44zM14 11.49a0.84 1.22 0 1 0 0 2.44 0.84 1.22 0 1 0 0-2.44z" />
      <g className="la-move-diagonal-2__fx-ball">
        <circle className="la-move-diagonal-2__fx-ball-in" cx="12" cy="12" r="5.2" fill="currentColor" stroke="none" mask={`url(#${eyesId})`} />
      </g>
    </svg>
  )
}

export default MoveDiagonal2Icon
