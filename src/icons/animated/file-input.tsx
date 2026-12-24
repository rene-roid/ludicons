import type { SVGProps } from 'react'

export interface FileInputIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Received: the arrow backs out through the gap in the wall and charges in, and once inside it swings round on its point and
// flicks out one arm into a big tick, in and accepted; then the tick folds up and is an arrow again at the door.
// The shaft is drawn into the point while the head turns, and one side of the head grows into the tick's long arm.
const css = `
.la-file-input__head { transform-box: view-box; transform-origin: 12px 15px; }
.la-file-input__fx-arm { opacity: 0; }
.la-file-input:hover .la-file-input__arrow, .la-file-input.la-on .la-file-input__arrow { animation: la-file-input-move 1.15s both; }
.la-file-input:hover .la-file-input__shaft, .la-file-input.la-on .la-file-input__shaft { animation: la-file-input-shaft 1.15s both; }
.la-file-input:hover .la-file-input__head, .la-file-input.la-on .la-file-input__head { animation: la-file-input-turn 1.15s both, la-file-input-bold 1.15s both; }
.la-file-input:hover .la-file-input__fx-arm, .la-file-input.la-on .la-file-input__fx-arm { animation: la-file-input-arm 1.15s both; }
@keyframes la-file-input-move {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14%, 18% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  30% { transform: translateX(3.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 70% { transform: translate(-1.4px, 3.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-file-input-bold {
  0%, 36% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 68% { stroke-width: 3; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86%, 100% { stroke-width: 2; }
}
@keyframes la-file-input-turn {
  0%, 29% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 70% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-file-input-shaft {
  0%, 27% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 76% { stroke-dasharray: .05 2; stroke-dashoffset: -0.95; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  95%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-file-input-arm {
  0%, 34% { opacity: 0; stroke-dasharray: .4 2; animation-timing-function: steps(1, end); }
  34.1% { opacity: 1; stroke-dasharray: .4 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 68% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  82% { opacity: 1; stroke-dasharray: .4 2; animation-timing-function: steps(1, end); }
  82.1%, 100% { opacity: 0; stroke-dasharray: .4 2; }
}
@media (prefers-reduced-motion: reduce) { .la-file-input .la-file-input__arrow, .la-file-input .la-file-input__shaft, .la-file-input .la-file-input__head, .la-file-input .la-file-input__fx-arm { animation: none !important; } }
`

export function FileInputIcon({ size = 24, animate, className, ...props }: FileInputIconProps) {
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
      className={`la-file-input${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path d="M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1" />
      <g className="la-file-input__arrow">
        <path className="la-file-input__shaft" pathLength={1} d="M4 15h8" />
        <g className="la-file-input__head">
          <path d="m9 18 3-3-3-3" />
          <path className="la-file-input__fx-arm" pathLength={1} d="M12 15 5.4 8.4" />
        </g>
      </g>
    </svg>
  )
}

export default FileInputIcon
