import type { SVGProps } from 'react'

export interface SquareArrowLeftExitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Breaking out: the arrow is drawn right back into the box and the opening slides shut in front of it, shutting it
// in; it crouches, its shaft bunched up, then smashes out through the wall and right past it, bits of wall fly off
// ahead of it, the box is knocked back, and then both ease home. The bits and the arrow are allowed to leave the
// frame: the break-out is the story.
const css = `
.la-square-arrow-left-exit { overflow: visible; }
.la-square-arrow-left-exit .la-square-arrow-left-exit__fx-door { opacity: 0; }
.la-square-arrow-left-exit .la-square-arrow-left-exit__fx-bit-1 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-square-arrow-left-exit .la-square-arrow-left-exit__fx-bit-2 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-square-arrow-left-exit .la-square-arrow-left-exit__fx-bit-3 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-square-arrow-left-exit .la-square-arrow-left-exit__fx-bit-4 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-square-arrow-left-exit:hover .la-square-arrow-left-exit__arrow, .la-square-arrow-left-exit.la-on .la-square-arrow-left-exit__arrow { animation: la-square-arrow-left-exit-smash 1s both; }
.la-square-arrow-left-exit:hover .la-square-arrow-left-exit__shaft, .la-square-arrow-left-exit.la-on .la-square-arrow-left-exit__shaft { animation: la-square-arrow-left-exit-shaft 1s both; }
.la-square-arrow-left-exit:hover .la-square-arrow-left-exit__fx-door, .la-square-arrow-left-exit.la-on .la-square-arrow-left-exit__fx-door { animation: la-square-arrow-left-exit-door 1s both; }
.la-square-arrow-left-exit:hover .la-square-arrow-left-exit__box, .la-square-arrow-left-exit.la-on .la-square-arrow-left-exit__box { animation: la-square-arrow-left-exit-recoil 1s both; }
.la-square-arrow-left-exit:hover .la-square-arrow-left-exit__fx-bit-1, .la-square-arrow-left-exit.la-on .la-square-arrow-left-exit__fx-bit-1 { animation: la-square-arrow-left-exit-bit-1 1s both; }
.la-square-arrow-left-exit:hover .la-square-arrow-left-exit__fx-bit-2, .la-square-arrow-left-exit.la-on .la-square-arrow-left-exit__fx-bit-2 { animation: la-square-arrow-left-exit-bit-2 1s both; }
.la-square-arrow-left-exit:hover .la-square-arrow-left-exit__fx-bit-3, .la-square-arrow-left-exit.la-on .la-square-arrow-left-exit__fx-bit-3 { animation: la-square-arrow-left-exit-bit-3 1s both; }
.la-square-arrow-left-exit:hover .la-square-arrow-left-exit__fx-bit-4, .la-square-arrow-left-exit.la-on .la-square-arrow-left-exit__fx-bit-4 { animation: la-square-arrow-left-exit-bit-4 1s both; }
@keyframes la-square-arrow-left-exit-smash {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21%, 33% { transform: translate(5.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46% { transform: translate(7px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55%, 68% { transform: translate(-5.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-square-arrow-left-exit-shaft {
  0%, 33% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46% { stroke-dasharray: 1.05 3; stroke-dashoffset: -.15; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-square-arrow-left-exit-door {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  16% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  53.27%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-square-arrow-left-exit-recoil {
  0%, 53.27% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59%, 66% { transform: translate(1.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-arrow-left-exit-bit-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  53.27% { opacity: 1; transform: translate(-1.13px, -2.25px); animation-timing-function: cubic-bezier(.1, .8, .4, 1); }
  76% { opacity: 1; transform: translate(-2.5px, -5px) rotate(-65deg); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translate(-2.5px, -5px) rotate(-65deg); }
}
@keyframes la-square-arrow-left-exit-bit-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  53.27% { opacity: 1; transform: translate(-2.93px, -2.07px); animation-timing-function: cubic-bezier(.1, .8, .4, 1); }
  76% { opacity: 1; transform: translate(-6.5px, -4.6px) rotate(45deg); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translate(-6.5px, -4.6px) rotate(45deg); }
}
@keyframes la-square-arrow-left-exit-bit-3 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  53.27% { opacity: 1; transform: translate(-2.93px, 2.07px); animation-timing-function: cubic-bezier(.1, .8, .4, 1); }
  76% { opacity: 1; transform: translate(-6.5px, 4.6px) rotate(-45deg); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translate(-6.5px, 4.6px) rotate(-45deg); }
}
@keyframes la-square-arrow-left-exit-bit-4 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  53.27% { opacity: 1; transform: translate(-1.13px, 2.25px); animation-timing-function: cubic-bezier(.1, .8, .4, 1); }
  76% { opacity: 1; transform: translate(-2.5px, 5px) rotate(65deg); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translate(-2.5px, 5px) rotate(65deg); }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-left-exit .la-square-arrow-left-exit__arrow, .la-square-arrow-left-exit .la-square-arrow-left-exit__shaft, .la-square-arrow-left-exit .la-square-arrow-left-exit__fx-door, .la-square-arrow-left-exit .la-square-arrow-left-exit__box, .la-square-arrow-left-exit .la-square-arrow-left-exit__fx-bit-1, .la-square-arrow-left-exit .la-square-arrow-left-exit__fx-bit-2, .la-square-arrow-left-exit .la-square-arrow-left-exit__fx-bit-3, .la-square-arrow-left-exit .la-square-arrow-left-exit__fx-bit-4 { animation: none !important; } }
`

export function SquareArrowLeftExitIcon({ size = 24, animate, className, ...props }: SquareArrowLeftExitIconProps) {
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
      className={`la-square-arrow-left-exit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-arrow-left-exit__box">
        <path d="M3 17.67V19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v1.33" />
        <path className="la-square-arrow-left-exit__fx-door" pathLength={1} d="M3 6.33V12" />
        <path className="la-square-arrow-left-exit__fx-door" pathLength={1} d="M3 17.67V12" />
      </g>
      <path className="la-square-arrow-left-exit__fx-bit-1" d="M3 6.5L3 8.3" />
      <path className="la-square-arrow-left-exit__fx-bit-2" d="M3 8.5L3 10.3" />
      <path className="la-square-arrow-left-exit__fx-bit-3" d="M3 13.7L3 15.5" />
      <path className="la-square-arrow-left-exit__fx-bit-4" d="M3 15.7L3 17.5" />
      <g className="la-square-arrow-left-exit__arrow">
        <path className="la-square-arrow-left-exit__shaft" pathLength={1} d="M13 12H3" />
        <path d="m7 8-4 4 4 4" />
      </g>
    </svg>
  )
}

export default SquareArrowLeftExitIcon
