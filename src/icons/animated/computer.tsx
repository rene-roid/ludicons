import { type SVGProps, useId } from 'react'

export interface ComputerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hello! The old computer is switched on: the screen flickers on from a line, and there is the happy face it used to
// start up with; it blinks, gives a big smile, and the drive light flashes along; then the picture shrinks back to a
// line and goes out, and the cursor waits at the top of the screen.
const css = `
.la-computer .la-computer__fx-screen { transform-box: view-box; transform-origin: 12px 8px; }
.la-computer .la-computer__fx-screen { opacity: 0; }
.la-computer .la-computer__eyes { transform-box: view-box; transform-origin: 12px 6.4px; }
.la-computer .la-computer__grin { transform-box: view-box; transform-origin: 12px 9.6px; }
.la-computer:hover .la-computer__fx-screen, .la-computer.la-on .la-computer__fx-screen { animation: la-computer-switch 1.4s both, la-computer-screen-show 1.4s both; }
.la-computer:hover .la-computer__cursor, .la-computer.la-on .la-computer__cursor { animation: la-computer-cursor-hide 1.4s both; }
.la-computer:hover .la-computer__light, .la-computer.la-on .la-computer__light { animation: la-computer-light-hide 1.4s both; }
.la-computer:hover .la-computer__eyes, .la-computer.la-on .la-computer__eyes { animation: la-computer-blink 1.4s both; }
.la-computer:hover .la-computer__grin, .la-computer.la-on .la-computer__grin { animation: la-computer-grin 1.4s both; }
@keyframes la-computer-switch {
  0% { transform: scale(0.1, 0.12); animation-timing-function: steps(1, end); }
  5% { transform: scale(0.15, 0.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.71% { transform: scale(1, 0.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.57% { transform: scale(1, 1); animation-timing-function: linear; }
  77.14% { transform: scale(1, 1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.29% { transform: scale(1, 0.12); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.71%, 100% { transform: scale(0.1, 0.12); }
}
@keyframes la-computer-screen-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  90.71%, 100% { opacity: 0; }
}
@keyframes la-computer-cursor-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.29% { opacity: 0; animation-timing-function: steps(1, end); }
  92.14%, 100% { opacity: 1; }
}
@keyframes la-computer-light-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6.43% { opacity: 0; animation-timing-function: steps(1, end); }
  14.29% { opacity: 1; animation-timing-function: steps(1, end); }
  20.71% { opacity: 0; animation-timing-function: steps(1, end); }
  84.29%, 100% { opacity: 1; }
}
@keyframes la-computer-blink {
  0% { transform: none; animation-timing-function: linear; }
  30.71% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.29% { transform: scale(1, 0.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.86% { transform: none; animation-timing-function: linear; }
  42.14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.71% { transform: scale(1, 0.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.29%, 100% { transform: none; }
}
@keyframes la-computer-grin {
  0% { transform: none; animation-timing-function: steps(1, end); }
  4.29% { transform: scale(0.6, 0.5); animation-timing-function: linear; }
  49.29% { transform: scale(0.6, 0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.57% { transform: scale(1.12, 1.2); animation-timing-function: linear; }
  77.14% { transform: scale(1.12, 1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.29%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-computer .la-computer__fx-screen, .la-computer .la-computer__cursor, .la-computer .la-computer__light, .la-computer .la-computer__eyes, .la-computer .la-computer__grin { animation: none !important; } }
`

export function ComputerIcon({ size = 24, animate, className, ...props }: ComputerIconProps) {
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
      className={`la-computer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-computer-face-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path className="la-computer__eyes" stroke="#000" strokeWidth={1.7} d="M8.6 5.8v1.2M15.4 5.8v1.2" />
          <path className="la-computer__grin" stroke="#000" strokeWidth={1.5} d="M8.4 9.2q3.6 3 7.2 0" />
        </mask>
      </defs>
      <path d="M12 18h6" />
      <path className="la-computer__light" d="M6 18h.01" />
      <path className="la-computer__cursor" d="M8 6h1" />
      <rect x="2" y="14" width="20" height="8" rx="2" />
      <rect x="4" y="2" width="16" height="12" rx="2" />
      <g mask={`url(#la-computer-face-${uid})`}>
        <rect className="la-computer__fx-screen" x="4.5" y="2.5" width="15" height="11" rx="1.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default ComputerIcon
