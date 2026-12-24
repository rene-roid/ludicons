import type { SVGProps } from 'react'

export interface SquareArrowDownLeftExitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Breaking out: the arrow is drawn right back into the box and the opening slides shut in front of it, shutting it
// in; it crouches, its shaft bunched up, then smashes out through the corner and right past it, bits of corner fly
// off ahead of it, the box is knocked back, and then both ease home. The bits and the arrow are allowed to leave
// the frame: the break-out is the story.
const css = `
.la-square-arrow-down-left-exit { overflow: visible; }
.la-square-arrow-down-left-exit .la-square-arrow-down-left-exit__fx-door { opacity: 0; }
.la-square-arrow-down-left-exit .la-square-arrow-down-left-exit__fx-bit-1 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-square-arrow-down-left-exit .la-square-arrow-down-left-exit__fx-bit-2 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-square-arrow-down-left-exit .la-square-arrow-down-left-exit__fx-bit-3 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-square-arrow-down-left-exit .la-square-arrow-down-left-exit__fx-bit-4 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-square-arrow-down-left-exit:hover .la-square-arrow-down-left-exit__arrow, .la-square-arrow-down-left-exit.la-on .la-square-arrow-down-left-exit__arrow { animation: la-square-arrow-down-left-exit-smash 1s both; }
.la-square-arrow-down-left-exit:hover .la-square-arrow-down-left-exit__shaft, .la-square-arrow-down-left-exit.la-on .la-square-arrow-down-left-exit__shaft { animation: la-square-arrow-down-left-exit-shaft 1s both; }
.la-square-arrow-down-left-exit:hover .la-square-arrow-down-left-exit__fx-door, .la-square-arrow-down-left-exit.la-on .la-square-arrow-down-left-exit__fx-door { animation: la-square-arrow-down-left-exit-door 1s both; }
.la-square-arrow-down-left-exit:hover .la-square-arrow-down-left-exit__box, .la-square-arrow-down-left-exit.la-on .la-square-arrow-down-left-exit__box { animation: la-square-arrow-down-left-exit-recoil 1s both; }
.la-square-arrow-down-left-exit:hover .la-square-arrow-down-left-exit__fx-bit-1, .la-square-arrow-down-left-exit.la-on .la-square-arrow-down-left-exit__fx-bit-1 { animation: la-square-arrow-down-left-exit-bit-1 1s both; }
.la-square-arrow-down-left-exit:hover .la-square-arrow-down-left-exit__fx-bit-2, .la-square-arrow-down-left-exit.la-on .la-square-arrow-down-left-exit__fx-bit-2 { animation: la-square-arrow-down-left-exit-bit-2 1s both; }
.la-square-arrow-down-left-exit:hover .la-square-arrow-down-left-exit__fx-bit-3, .la-square-arrow-down-left-exit.la-on .la-square-arrow-down-left-exit__fx-bit-3 { animation: la-square-arrow-down-left-exit-bit-3 1s both; }
.la-square-arrow-down-left-exit:hover .la-square-arrow-down-left-exit__fx-bit-4, .la-square-arrow-down-left-exit.la-on .la-square-arrow-down-left-exit__fx-bit-4 { animation: la-square-arrow-down-left-exit-bit-4 1s both; }
@keyframes la-square-arrow-down-left-exit-smash {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21%, 33% { transform: translate(5.5px, -5.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46% { transform: translate(6.6px, -6.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55%, 68% { transform: translate(-4px, 4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-square-arrow-down-left-exit-shaft {
  0%, 33% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46% { stroke-dasharray: .88 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-square-arrow-down-left-exit-door {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  16% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  53.53%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-square-arrow-down-left-exit-recoil {
  0%, 53.53% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59%, 66% { transform: translate(1.1px, -1.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-arrow-down-left-exit-bit-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  53.53% { opacity: 1; transform: translate(0.9px, 2.79px); animation-timing-function: cubic-bezier(.1, .8, .4, 1); }
  76% { opacity: 1; transform: translate(2px, 6.2px) rotate(-60deg); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translate(2px, 6.2px) rotate(-60deg); }
}
@keyframes la-square-arrow-down-left-exit-bit-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  53.53% { opacity: 1; transform: translate(-2.79px, -0.9px); animation-timing-function: cubic-bezier(.1, .8, .4, 1); }
  76% { opacity: 1; transform: translate(-6.2px, -2px) rotate(60deg); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translate(-6.2px, -2px) rotate(60deg); }
}
@keyframes la-square-arrow-down-left-exit-bit-3 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  53.53% { opacity: 1; transform: translate(-0.27px, 3.83px); animation-timing-function: cubic-bezier(.1, .8, .4, 1); }
  76% { opacity: 1; transform: translate(-0.6px, 8.5px) rotate(45deg); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translate(-0.6px, 8.5px) rotate(45deg); }
}
@keyframes la-square-arrow-down-left-exit-bit-4 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  53.53% { opacity: 1; transform: translate(-3.83px, 0.27px); animation-timing-function: cubic-bezier(.1, .8, .4, 1); }
  76% { opacity: 1; transform: translate(-8.5px, 0.6px) rotate(-45deg); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translate(-8.5px, 0.6px) rotate(-45deg); }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-down-left-exit .la-square-arrow-down-left-exit__arrow, .la-square-arrow-down-left-exit .la-square-arrow-down-left-exit__shaft, .la-square-arrow-down-left-exit .la-square-arrow-down-left-exit__fx-door, .la-square-arrow-down-left-exit .la-square-arrow-down-left-exit__box, .la-square-arrow-down-left-exit .la-square-arrow-down-left-exit__fx-bit-1, .la-square-arrow-down-left-exit .la-square-arrow-down-left-exit__fx-bit-2, .la-square-arrow-down-left-exit .la-square-arrow-down-left-exit__fx-bit-3, .la-square-arrow-down-left-exit .la-square-arrow-down-left-exit__fx-bit-4 { animation: none !important; } }
`

export function SquareArrowDownLeftExitIcon({ size = 24, animate, className, ...props }: SquareArrowDownLeftExitIconProps) {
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
      className={`la-square-arrow-down-left-exit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-arrow-down-left-exit__box">
        <path d="M13 21h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6" />
        <path className="la-square-arrow-down-left-exit__fx-door" pathLength={1} d="M13 21L5 21C4.47 21 3.96 20.79 3.59 20.41" />
        <path className="la-square-arrow-down-left-exit__fx-door" pathLength={1} d="M3 11L3 19C3 19.53 3.21 20.04 3.59 20.41" />
      </g>
      <path className="la-square-arrow-down-left-exit__fx-bit-1" d="M9.7 21L11.5 21" />
      <path className="la-square-arrow-down-left-exit__fx-bit-2" d="M3 12.5L3 14.3" />
      <path className="la-square-arrow-down-left-exit__fx-bit-3" d="M5.7 21L7.5 21" />
      <path className="la-square-arrow-down-left-exit__fx-bit-4" d="M3 16.5L3 18.3" />
      <g className="la-square-arrow-down-left-exit__arrow">
        <path className="la-square-arrow-down-left-exit__shaft" pathLength={1} d="m3 21 9-9" />
        <path d="M9 21H3v-6" />
      </g>
    </svg>
  )
}

export default SquareArrowDownLeftExitIcon
