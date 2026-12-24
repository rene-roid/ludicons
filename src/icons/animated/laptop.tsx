import { type SVGProps, useId } from 'react'

export interface LaptopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Video call: the lid claps shut, the laptop is opened again, and there is somebody on the screen: they pop up, wave
// hello and duck away. Lucide draws the lid and the keyboard as one path, so matching __fx pieces stand in while it
// folds: the top edge slides and the sides shorten with it.
const css = `
.la-laptop .la-laptop__fx-top, .la-laptop .la-laptop__fx-side, .la-laptop .la-laptop__fx-shut, .la-laptop .la-laptop__fx-base { opacity: 0; }
.la-laptop .la-laptop__fx-caller { opacity: 0; transform: translate(0px, 10px); }
.la-laptop .la-laptop__fx-arm { transform-box: view-box; transform-origin: 15.6px 14.6px; }
.la-laptop .la-laptop__fx-arm { opacity: 0; }
.la-laptop .la-laptop__fx-head, .la-laptop .la-laptop__fx-body { opacity: 0; }
.la-laptop:hover .la-laptop__whole, .la-laptop.la-on .la-laptop__whole { animation: la-laptop-hand-over 1.25s both; }
.la-laptop:hover .la-laptop__fx-top, .la-laptop.la-on .la-laptop__fx-top { animation: la-laptop-fold 1.25s both, la-laptop-parts 1.25s both; }
.la-laptop:hover .la-laptop__fx-side, .la-laptop.la-on .la-laptop__fx-side { animation: la-laptop-sides 1.25s both, la-laptop-parts 1.25s both; }
.la-laptop:hover .la-laptop__fx-shut, .la-laptop.la-on .la-laptop__fx-shut { animation: la-laptop-shut 1.25s both; }
.la-laptop:hover .la-laptop__fx-base, .la-laptop.la-on .la-laptop__fx-base { animation: la-laptop-base 1.25s both; }
.la-laptop:hover .la-laptop__desk, .la-laptop.la-on .la-laptop__desk { animation: la-laptop-thud 1.25s both; }
.la-laptop:hover .la-laptop__fx-caller, .la-laptop.la-on .la-laptop__fx-caller { animation: la-laptop-call 1.25s both; }
.la-laptop:hover .la-laptop__fx-arm, .la-laptop.la-on .la-laptop__fx-arm { animation: la-laptop-wave 1.25s both; }
.la-laptop:hover .la-laptop__fx-head, .la-laptop.la-on .la-laptop__fx-head { animation: la-laptop-head-show 1.25s both; }
.la-laptop:hover .la-laptop__fx-body, .la-laptop.la-on .la-laptop__fx-body { animation: la-laptop-head-show 1.25s both; }
@keyframes la-laptop-hand-over {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48.8%, 100% { opacity: 1; }
}
@keyframes la-laptop-fold {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.4% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.4% { transform: translate(0px, 8px); animation-timing-function: steps(1, end); }
  25.6% { transform: translate(0px, 8px); animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  45.6%, 100% { transform: none; }
}
@keyframes la-laptop-sides {
  0% { stroke-dasharray: 8 20; stroke-dashoffset: 0; animation-timing-function: linear; }
  6.4% { stroke-dasharray: 8 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.4% { stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: steps(1, end); }
  25.6% { stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  45.6%, 100% { stroke-dasharray: 8 20; stroke-dashoffset: 0; }
}
@keyframes la-laptop-parts {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  18.4% { opacity: 0; animation-timing-function: steps(1, end); }
  25.6% { opacity: 1; animation-timing-function: steps(1, end); }
  48.8%, 100% { opacity: 0; }
}
@keyframes la-laptop-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.4% { opacity: 1; animation-timing-function: steps(1, end); }
  25.6%, 100% { opacity: 0; }
}
@keyframes la-laptop-base {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  48.8%, 100% { opacity: 0; }
}
@keyframes la-laptop-thud {
  0% { transform: none; animation-timing-function: steps(1, end); }
  18.4% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  24%, 100% { transform: none; }
}
@keyframes la-laptop-call {
  0% { opacity: 0; transform: translate(0px, 10px); animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: translate(0px, 10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4% { opacity: 1; transform: none; animation-timing-function: linear; }
  83.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.8% { opacity: 1; transform: translate(0px, 10px); animation-timing-function: steps(1, end); }
  92.88%, 100% { opacity: 0; transform: translate(0px, 10px); }
}
@keyframes la-laptop-wave {
  0% { opacity: 1; transform: rotate(30deg); animation-timing-function: linear; }
  49.6% { opacity: 1; transform: rotate(30deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  58.4% { opacity: 1; transform: rotate(-14deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  65.6% { opacity: 1; transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  72.8% { opacity: 1; transform: rotate(-14deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  80.8%, 100% { opacity: 1; transform: rotate(10deg); }
}
@keyframes la-laptop-head-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.8% { opacity: 1; animation-timing-function: steps(1, end); }
  99.2%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-laptop .la-laptop__whole, .la-laptop .la-laptop__fx-top, .la-laptop .la-laptop__fx-side, .la-laptop .la-laptop__fx-shut, .la-laptop .la-laptop__fx-base, .la-laptop .la-laptop__desk, .la-laptop .la-laptop__fx-caller, .la-laptop .la-laptop__fx-arm, .la-laptop .la-laptop__fx-head, .la-laptop .la-laptop__fx-body { animation: none !important; } }
`

export function LaptopIcon({ size = 24, animate, className, ...props }: LaptopIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      <defs>
        <clipPath id={`la-laptop-screen-${uid}`}>
          <path d="M5 6h14v9H5z" />
        </clipPath>
      </defs>
      <g className="la-laptop__desk">
        <g clipPath={`url(#la-laptop-screen-${uid})`}>
          <g className="la-laptop__fx-caller" fill="currentColor">
            <circle cx="10.4" cy="9.3" r="2.1" stroke="none" className="la-laptop__fx-head" />
            <path stroke="none" className="la-laptop__fx-body" d="M5.9 16v-.6a3.4 3.4 0 0 1 3.4-3.2h2.2a3.4 3.4 0 0 1 3.4 3.2v.6z" />
            <path className="la-laptop__fx-arm" d="M15.6 14.6V9" />
          </g>
        </g>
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
