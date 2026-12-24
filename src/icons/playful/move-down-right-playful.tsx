import { type SVGProps, useId } from 'react'

export interface MoveDownRightPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Off you go: the arrow curls up at its tail into a little fellow with two eyes, who looks down to the right, ducks
// and dashes there, laying the shaft behind him; at the end of it he turns into the arrowhead.
const css = `
.la-move-down-right-playful .la-move-down-right-playful__fx-ball { opacity: 0; }
.la-move-down-right-playful .la-move-down-right-playful__head { transform-box: view-box; transform-origin: 19px 19px; }
.la-move-down-right-playful .la-move-down-right-playful__fx-ball { transform-box: view-box; transform-origin: 5.5px 5.5px; }
.la-move-down-right-playful:hover .la-move-down-right-playful__head, .la-move-down-right-playful.la-on .la-move-down-right-playful__head { animation: la-move-down-right-playful-head 0.92s both; }
.la-move-down-right-playful:hover .la-move-down-right-playful__shaft, .la-move-down-right-playful.la-on .la-move-down-right-playful__shaft { animation: la-move-down-right-playful-shaft 0.92s both; }
.la-move-down-right-playful:hover .la-move-down-right-playful__fx-ball, .la-move-down-right-playful.la-on .la-move-down-right-playful__fx-ball { animation: la-move-down-right-playful-ball 0.92s both; }
.la-move-down-right-playful:hover .la-move-down-right-playful__gaze, .la-move-down-right-playful.la-on .la-move-down-right-playful__gaze { animation: la-move-down-right-playful-gaze 0.92s both; }
@keyframes la-move-down-right-playful-head {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  20.65% { opacity: 1; transform: translate(-12.37px, -12.37px) scale(.4); animation-timing-function: steps(1, end); }
  21.2% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  77.17% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92.39%, 100% { opacity: 1; transform: none; }
}
@keyframes la-move-down-right-playful-shaft {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  20.65% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  21.2% { opacity: 0; stroke-dasharray: 0.02 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  59.78% { opacity: 1; stroke-dasharray: 0.02 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  78.26% { opacity: 1; stroke-dasharray: 0.65 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89.13%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-down-right-playful-ball {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  9.78% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25%, 45.65% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.43% { opacity: 1; transform: translate(-0.35px, -0.35px) scale(.9); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  78.26% { opacity: 1; transform: translate(10.04px, 10.04px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.96% { opacity: 1; transform: translate(13.5px, 13.5px) scale(.3); animation-timing-function: steps(1, end); }
  87.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-move-down-right-playful-gaze {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  22.28%, 33.7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  39.67%, 86.96% { opacity: 1; transform: translate(1.13px, 1.06px); animation-timing-function: steps(1, end); }
  87.5%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-move-down-right-playful .la-move-down-right-playful__head, .la-move-down-right-playful .la-move-down-right-playful__shaft, .la-move-down-right-playful .la-move-down-right-playful__fx-ball, .la-move-down-right-playful .la-move-down-right-playful__gaze { animation: none !important; } }
`

export function MoveDownRightPlayfulIcon({ size = 24, animate, className, ...props }: MoveDownRightPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const eyesId = `la-move-down-right-playful-eyes-${uid}`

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
      className={`la-move-down-right-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={eyesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-move-down-right-playful__gaze" fill="#000" stroke="none" d="M3.75 3.75a1.2 1.75 0 1 0 0 3.5 1.2 1.75 0 1 0 0-3.5zM7.25 3.75a1.2 1.75 0 1 0 0 3.5 1.2 1.75 0 1 0 0-3.5z" />
        </mask>
      </defs>
      <path className="la-move-down-right-playful__shaft" pathLength={1} d="m5 5 14 14" />
      <path className="la-move-down-right-playful__head" d="M19 13v6h-6" />
      <g className="la-move-down-right-playful__fx-ball">
        <circle className="la-move-down-right-playful__fx-ball-in" cx="5.5" cy="5.5" r="4.7" fill="currentColor" stroke="none" mask={`url(#${eyesId})`} />
      </g>
    </svg>
  )
}

export default MoveDownRightPlayfulIcon
