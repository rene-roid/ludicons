import type { SVGProps } from 'react'

export interface CircleArrowUpLeftExitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Breaking out: the arrow is drawn right back inside the ring and the ring closes behind it, shutting it in; it
// crouches, its shaft bunched up, then smashes out through the wall to its corner, bits of ring fly off past it and
// the ring is knocked back a little and eases home. The bits are allowed to leave the frame: the break-out is the
// story.
const css = `
.la-circle-arrow-up-left-exit { overflow: visible; }
.la-circle-arrow-up-left-exit .la-circle-arrow-up-left-exit__fx-gate { opacity: 0; }
.la-circle-arrow-up-left-exit .la-circle-arrow-up-left-exit__fx-bit-1 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-circle-arrow-up-left-exit .la-circle-arrow-up-left-exit__fx-bit-2 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-circle-arrow-up-left-exit .la-circle-arrow-up-left-exit__fx-bit-3 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-circle-arrow-up-left-exit .la-circle-arrow-up-left-exit__fx-bit-4 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-circle-arrow-up-left-exit:hover .la-circle-arrow-up-left-exit__arrow, .la-circle-arrow-up-left-exit.la-on .la-circle-arrow-up-left-exit__arrow { animation: la-circle-arrow-up-left-exit-shoot 1s both; }
.la-circle-arrow-up-left-exit:hover .la-circle-arrow-up-left-exit__shaft, .la-circle-arrow-up-left-exit.la-on .la-circle-arrow-up-left-exit__shaft { animation: la-circle-arrow-up-left-exit-shaft 1s both; }
.la-circle-arrow-up-left-exit:hover .la-circle-arrow-up-left-exit__fx-gate, .la-circle-arrow-up-left-exit.la-on .la-circle-arrow-up-left-exit__fx-gate { animation: la-circle-arrow-up-left-exit-gate 1s both; }
.la-circle-arrow-up-left-exit:hover .la-circle-arrow-up-left-exit__ring, .la-circle-arrow-up-left-exit.la-on .la-circle-arrow-up-left-exit__ring { animation: la-circle-arrow-up-left-exit-recoil 1s both; }
.la-circle-arrow-up-left-exit:hover .la-circle-arrow-up-left-exit__fx-bit-1, .la-circle-arrow-up-left-exit.la-on .la-circle-arrow-up-left-exit__fx-bit-1 { animation: la-circle-arrow-up-left-exit-bit-1 1s both; }
.la-circle-arrow-up-left-exit:hover .la-circle-arrow-up-left-exit__fx-bit-2, .la-circle-arrow-up-left-exit.la-on .la-circle-arrow-up-left-exit__fx-bit-2 { animation: la-circle-arrow-up-left-exit-bit-2 1s both; }
.la-circle-arrow-up-left-exit:hover .la-circle-arrow-up-left-exit__fx-bit-3, .la-circle-arrow-up-left-exit.la-on .la-circle-arrow-up-left-exit__fx-bit-3 { animation: la-circle-arrow-up-left-exit-bit-3 1s both; }
.la-circle-arrow-up-left-exit:hover .la-circle-arrow-up-left-exit__fx-bit-4, .la-circle-arrow-up-left-exit.la-on .la-circle-arrow-up-left-exit__fx-bit-4 { animation: la-circle-arrow-up-left-exit-bit-4 1s both; }
@keyframes la-circle-arrow-up-left-exit-shoot {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 33% { transform: translate(5.9px, 5.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46% { transform: translate(6.9px, 6.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54% { transform: none; }
  100% { transform: none; }
}
@keyframes la-circle-arrow-up-left-exit-shaft {
  0% { stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 33% { stroke-dasharray: .74 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46% { stroke-dasharray: .66 3; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 100% { stroke-dasharray: 1.05 3; }
}
@keyframes la-circle-arrow-up-left-exit-gate {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  15% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  51.7%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-circle-arrow-up-left-exit-recoil {
  0% { transform: none; }
  51.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 64% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-circle-arrow-up-left-exit-bit-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  51.6% { opacity: 1; transform: translate(-1.48px, -0.23px); animation-timing-function: cubic-bezier(.15, .7, .5, 1); }
  76% { opacity: 1; transform: translate(-7.9px, -1.25px) rotate(-70deg); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translate(-7.9px, -1.25px) rotate(-70deg); }
}
@keyframes la-circle-arrow-up-left-exit-bit-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  51.6% { opacity: 1; transform: translate(-2.6px, -1.5px); animation-timing-function: cubic-bezier(.15, .7, .5, 1); }
  76% { opacity: 1; transform: translate(-8.23px, -4.75px) rotate(50deg); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translate(-8.23px, -4.75px) rotate(50deg); }
}
@keyframes la-circle-arrow-up-left-exit-bit-3 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  51.6% { opacity: 1; transform: translate(-1.5px, -2.6px); animation-timing-function: cubic-bezier(.15, .7, .5, 1); }
  76% { opacity: 1; transform: translate(-4.75px, -8.23px) rotate(-50deg); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translate(-4.75px, -8.23px) rotate(-50deg); }
}
@keyframes la-circle-arrow-up-left-exit-bit-4 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  51.6% { opacity: 1; transform: translate(-0.23px, -1.48px); animation-timing-function: cubic-bezier(.15, .7, .5, 1); }
  76% { opacity: 1; transform: translate(-1.25px, -7.9px) rotate(70deg); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translate(-1.25px, -7.9px) rotate(70deg); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-arrow-up-left-exit .la-circle-arrow-up-left-exit__arrow, .la-circle-arrow-up-left-exit .la-circle-arrow-up-left-exit__shaft, .la-circle-arrow-up-left-exit .la-circle-arrow-up-left-exit__fx-gate, .la-circle-arrow-up-left-exit .la-circle-arrow-up-left-exit__ring, .la-circle-arrow-up-left-exit .la-circle-arrow-up-left-exit__fx-bit-1, .la-circle-arrow-up-left-exit .la-circle-arrow-up-left-exit__fx-bit-2, .la-circle-arrow-up-left-exit .la-circle-arrow-up-left-exit__fx-bit-3, .la-circle-arrow-up-left-exit .la-circle-arrow-up-left-exit__fx-bit-4 { animation: none !important; } }
`

export function CircleArrowUpLeftExitIcon({ size = 24, animate, className, ...props }: CircleArrowUpLeftExitIconProps) {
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
      className={`la-circle-arrow-up-left-exit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-arrow-up-left-exit__ring">
        <path d="M12 2A10 10 0 1 1 2 12" />
        <path className="la-circle-arrow-up-left-exit__fx-gate" pathLength={1} d="M2 12A10 10 0 0 1 12 2" />
      </g>
      <path className="la-circle-arrow-up-left-exit__fx-bit-1" d="M1.92 11.72L2.33 9.15" />
      <path className="la-circle-arrow-up-left-exit__fx-bit-2" d="M2.69 8.13L3.99 5.87" />
      <path className="la-circle-arrow-up-left-exit__fx-bit-3" d="M5.87 3.99L8.13 2.69" />
      <path className="la-circle-arrow-up-left-exit__fx-bit-4" d="M9.15 2.33L11.72 1.92" />
      <g className="la-circle-arrow-up-left-exit__arrow">
        <path className="la-circle-arrow-up-left-exit__shaft" pathLength={1} d="m2 2 10 10" />
        <path d="M2 8V2h6" />
      </g>
    </svg>
  )
}

export default CircleArrowUpLeftExitIcon
