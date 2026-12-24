import { type SVGProps, useId } from 'react'

export interface MoveVerticalPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Which way? Both: the two arrows curl up into a little fellow in the middle, who looks one way, then the other,
// cannot choose, and splits in two; each half dashes to its own end, laying the shaft behind it, and turns into the
// head there.
const css = `
.la-move-vertical-playful .la-move-vertical-playful__fx-run-down, .la-move-vertical-playful .la-move-vertical-playful__fx-run-up, .la-move-vertical-playful .la-move-vertical-playful__fx-ball { opacity: 0; }
.la-move-vertical-playful .la-move-vertical-playful__down { transform-box: view-box; transform-origin: 12px 22px; }
.la-move-vertical-playful .la-move-vertical-playful__up { transform-box: view-box; transform-origin: 12px 2px; }
.la-move-vertical-playful .la-move-vertical-playful__fx-ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-move-vertical-playful .la-move-vertical-playful__fx-run-down { transform-box: view-box; transform-origin: 12px 12px; }
.la-move-vertical-playful .la-move-vertical-playful__fx-run-up { transform-box: view-box; transform-origin: 12px 12px; }
.la-move-vertical-playful:hover .la-move-vertical-playful__down, .la-move-vertical-playful.la-on .la-move-vertical-playful__down { animation: la-move-vertical-playful-down 1s both; }
.la-move-vertical-playful:hover .la-move-vertical-playful__up, .la-move-vertical-playful.la-on .la-move-vertical-playful__up { animation: la-move-vertical-playful-up 1s both; }
.la-move-vertical-playful:hover .la-move-vertical-playful__shaft, .la-move-vertical-playful.la-on .la-move-vertical-playful__shaft { animation: la-move-vertical-playful-shaft 1s both; }
.la-move-vertical-playful:hover .la-move-vertical-playful__fx-ball, .la-move-vertical-playful.la-on .la-move-vertical-playful__fx-ball { animation: la-move-vertical-playful-ball 1s both; }
.la-move-vertical-playful:hover .la-move-vertical-playful__gaze, .la-move-vertical-playful.la-on .la-move-vertical-playful__gaze { animation: la-move-vertical-playful-gaze 1s both; }
.la-move-vertical-playful:hover .la-move-vertical-playful__fx-run-down, .la-move-vertical-playful.la-on .la-move-vertical-playful__fx-run-down { animation: la-move-vertical-playful-run-down 1s both; }
.la-move-vertical-playful:hover .la-move-vertical-playful__fx-run-up, .la-move-vertical-playful.la-on .la-move-vertical-playful__fx-run-up { animation: la-move-vertical-playful-run-up 1s both; }
@keyframes la-move-vertical-playful-down {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  19% { opacity: 1; transform: translate(0px, -8.4px) scale(.4); animation-timing-function: steps(1, end); }
  19.5% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-vertical-playful-up {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  19% { opacity: 1; transform: translate(0px, 8.4px) scale(.4); animation-timing-function: steps(1, end); }
  19.5% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-vertical-playful-shaft {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  19% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  19.5% { opacity: 0; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  64% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  81% { opacity: 1; stroke-dasharray: 0.38 2; stroke-dashoffset: -0.32; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-vertical-playful-ball {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  9% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23%, 53% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62% { opacity: 1; transform: scale(.85); animation-timing-function: steps(1, end); }
  62.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-move-vertical-playful-gaze {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  20.5%, 27% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32.5%, 42.5% { opacity: 1; transform: translate(0px, 1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  48%, 56% { opacity: 1; transform: translate(0px, -1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  61%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-vertical-playful-run-down {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  81% { opacity: 1; transform: translate(0px, 6.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89% { opacity: 1; transform: translate(0px, 10px) scale(.35); animation-timing-function: steps(1, end); }
  89.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-move-vertical-playful-run-up {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  81% { opacity: 1; transform: translate(0px, -6.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89% { opacity: 1; transform: translate(0px, -10px) scale(.35); animation-timing-function: steps(1, end); }
  89.5%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-move-vertical-playful .la-move-vertical-playful__down, .la-move-vertical-playful .la-move-vertical-playful__up, .la-move-vertical-playful .la-move-vertical-playful__shaft, .la-move-vertical-playful .la-move-vertical-playful__fx-ball, .la-move-vertical-playful .la-move-vertical-playful__gaze, .la-move-vertical-playful .la-move-vertical-playful__fx-run-down, .la-move-vertical-playful .la-move-vertical-playful__fx-run-up { animation: none !important; } }
`

export function MoveVerticalPlayfulIcon({ size = 24, animate, className, ...props }: MoveVerticalPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const eyesId = `la-move-vertical-playful-eyes-${uid}`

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
      className={`la-move-vertical-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={eyesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-move-vertical-playful__gaze" fill="#000" stroke="none" d="M10.25 10.25a1.2 1.75 0 1 0 0 3.5 1.2 1.75 0 1 0 0-3.5zM13.75 10.25a1.2 1.75 0 1 0 0 3.5 1.2 1.75 0 1 0 0-3.5z" />
        </mask>
      </defs>
      <path className="la-move-vertical-playful__shaft" pathLength={1} d="M12 2v20" />
      <path className="la-move-vertical-playful__down" d="m8 18 4 4 4-4" />
      <path className="la-move-vertical-playful__up" d="m8 6 4-4 4 4" />
      <path className="la-move-vertical-playful__fx-run-down" fill="currentColor" stroke="none" fillRule="evenodd" d="M8.5 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0 -7 0zM10.78 11.78a0.84 1.22 0 1 0 0 2.44 0.84 1.22 0 1 0 0-2.44zM13.22 11.78a0.84 1.22 0 1 0 0 2.44 0.84 1.22 0 1 0 0-2.44z" />
      <path className="la-move-vertical-playful__fx-run-up" fill="currentColor" stroke="none" fillRule="evenodd" d="M8.5 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0 -7 0zM10.78 9.78a0.84 1.22 0 1 0 0 2.44 0.84 1.22 0 1 0 0-2.44zM13.22 9.78a0.84 1.22 0 1 0 0 2.44 0.84 1.22 0 1 0 0-2.44z" />
      <g className="la-move-vertical-playful__fx-ball">
        <circle className="la-move-vertical-playful__fx-ball-in" cx="12" cy="12" r="5.2" fill="currentColor" stroke="none" mask={`url(#${eyesId})`} />
      </g>
    </svg>
  )
}

export default MoveVerticalPlayfulIcon
