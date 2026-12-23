import type { SVGProps } from 'react'

export interface LaptopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shut and opened: the lid tips back, folds down on its hinge and claps shut, knocking the laptop down a pixel; it lies closed for
// a beat, then the lid swings smoothly open again.
// Lucide draws the lid and the keyboard as one path, so matching __fx pieces stand in: the lid's top edge slides, its sides shorten
// with it, and the keyboard stays put.
const css = `
.la-laptop__fx-top, .la-laptop__fx-side, .la-laptop__fx-base, .la-laptop__fx-shut { opacity: 0; }
.la-laptop:hover .la-laptop__whole, .la-laptop.la-on .la-laptop__whole { animation: la-laptop-hand-over 1.05s steps(1, end) both; }
.la-laptop:hover .la-laptop__fx-top, .la-laptop.la-on .la-laptop__fx-top { animation: la-laptop-fold 1.05s both, la-laptop-parts 1.05s steps(1, end) both; }
.la-laptop:hover .la-laptop__fx-side, .la-laptop.la-on .la-laptop__fx-side { animation: la-laptop-sides 1.05s both, la-laptop-parts 1.05s steps(1, end) both; }
.la-laptop:hover .la-laptop__fx-base, .la-laptop.la-on .la-laptop__fx-base { animation: la-laptop-base 1.05s steps(1, end) both; }
.la-laptop:hover .la-laptop__fx-shut, .la-laptop.la-on .la-laptop__fx-shut { animation: la-laptop-shut 1.05s steps(1, end) both; }
.la-laptop:hover .la-laptop__desk, .la-laptop.la-on .la-laptop__desk { animation: la-laptop-thud 1.05s steps(1, end) both; }
@keyframes la-laptop-hand-over {
  0% { opacity: 0; }
  99%, 100% { opacity: 1; }
}
@keyframes la-laptop-fold {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27% { transform: translateY(8px); animation-timing-function: steps(1, end); }
  39% { transform: translateY(8px); animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-laptop-parts {
  0% { opacity: 1; }
  27% { opacity: 0; }
  39% { opacity: 1; }
  99%, 100% { opacity: 0; }
}
@keyframes la-laptop-sides {
  0%, 10% { stroke-dasharray: 8 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27% { stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: steps(1, end); }
  39% { stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  92%, 100% { stroke-dasharray: 8 20; stroke-dashoffset: 0; }
}
@keyframes la-laptop-base {
  0% { opacity: 1; }
  99%, 100% { opacity: 0; }
}
@keyframes la-laptop-shut {
  0% { opacity: 0; }
  27% { opacity: 1; }
  39%, 100% { opacity: 0; }
}
@keyframes la-laptop-thud {
  0% { transform: none; }
  27% { transform: translateY(1px); }
  34%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-laptop .la-laptop__whole, .la-laptop .la-laptop__fx-top, .la-laptop .la-laptop__fx-side, .la-laptop .la-laptop__fx-base, .la-laptop .la-laptop__fx-shut, .la-laptop .la-laptop__desk { animation: none !important; } }
`

export function LaptopIcon({ size = 24, animate, className, ...props }: LaptopIconProps) {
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
      className={`la-laptop${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-laptop__desk">
        <path className="la-laptop__whole" d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z" />
        <path d="M20.054 15.987H3.946" />
        <path className="la-laptop__fx-top" d="M4 7.5V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v.5" />
        <path className="la-laptop__fx-side" pathLength={8} d="M4 15.526V7" />
        <path className="la-laptop__fx-side" pathLength={8} d="M20 15.526V7" />
        <path className="la-laptop__fx-base" d="M20 15.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526" />
        <path className="la-laptop__fx-shut" d="M5 14.6h14" />
      </g>
    </svg>
  )
}

export default LaptopIcon
