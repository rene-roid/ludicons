import { type SVGProps, useId } from 'react'

export interface LaptopMinimalCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// All set: the tick is pulled back as the lid claps shut; the laptop is opened again, the tick is flicked across the
// screen, and the whole screen lights up solid behind it with the tick shining white, then clears from the middle.
// __fx pieces stand in for the screen while it folds, as in laptop-minimal.
const css = `
.la-laptop-minimal-check .la-laptop-minimal-check__fx-top, .la-laptop-minimal-check .la-laptop-minimal-check__fx-side, .la-laptop-minimal-check .la-laptop-minimal-check__fx-shut, .la-laptop-minimal-check .la-laptop-minimal-check__fx-foot { opacity: 0; }
.la-laptop-minimal-check .la-laptop-minimal-check__fx-light { opacity: 0; transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-laptop-minimal-check .la-laptop-minimal-check__fx-dark { opacity: 0; transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__whole, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__whole { animation: la-laptop-minimal-check-hand-over 1.25s both; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__fx-top, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__fx-top { animation: la-laptop-minimal-check-fold 1.25s both, la-laptop-minimal-check-parts 1.25s both; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__fx-side, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__fx-side { animation: la-laptop-minimal-check-sides 1.25s both, la-laptop-minimal-check-parts 1.25s both; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__fx-foot, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__fx-foot { animation: la-laptop-minimal-check-parts 1.25s both; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__fx-shut, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__fx-shut { animation: la-laptop-minimal-check-shut 1.25s both; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__desk, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__desk { animation: la-laptop-minimal-check-thud 1.25s both; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__tick, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__tick { animation: la-laptop-minimal-check-tick 1.25s both; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__gate, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__gate { animation: la-laptop-minimal-check-gate 1.25s both; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__fx-light, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__fx-light { animation: la-laptop-minimal-check-light 1.25s both; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__fx-dark, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__fx-dark { animation: la-laptop-minimal-check-dark 1.25s both; }
@keyframes la-laptop-minimal-check-hand-over {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48.8%, 100% { opacity: 1; }
}
@keyframes la-laptop-minimal-check-fold {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.4% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.4% { transform: translate(0px, 8px); animation-timing-function: steps(1, end); }
  25.6% { transform: translate(0px, 8px); animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  45.6%, 100% { transform: none; }
}
@keyframes la-laptop-minimal-check-sides {
  0% { stroke-dasharray: 8 20; stroke-dashoffset: 0; animation-timing-function: linear; }
  6.4% { stroke-dasharray: 8 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.4% { stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: steps(1, end); }
  25.6% { stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  45.6%, 100% { stroke-dasharray: 8 20; stroke-dashoffset: 0; }
}
@keyframes la-laptop-minimal-check-parts {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  18.4% { opacity: 0; animation-timing-function: steps(1, end); }
  25.6% { opacity: 1; animation-timing-function: steps(1, end); }
  48.8%, 100% { opacity: 0; }
}
@keyframes la-laptop-minimal-check-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.4% { opacity: 1; animation-timing-function: steps(1, end); }
  25.6%, 100% { opacity: 0; }
}
@keyframes la-laptop-minimal-check-thud {
  0% { transform: none; animation-timing-function: steps(1, end); }
  18.4% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  24%, 100% { transform: none; }
}
@keyframes la-laptop-minimal-check-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.8% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  44% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.58; animation-timing-function: linear; }
  48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.58; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.6%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-laptop-minimal-check-gate {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12.8% { opacity: 0; animation-timing-function: steps(1, end); }
  44%, 100% { opacity: 1; }
}
@keyframes la-laptop-minimal-check-light {
  0% { opacity: 1; transform: scale(0); animation-timing-function: linear; }
  52.8% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.6%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-laptop-minimal-check-dark {
  0% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  76.8% { opacity: 1; transform: scale(0.02); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.2% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.6%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-laptop-minimal-check .la-laptop-minimal-check__whole, .la-laptop-minimal-check .la-laptop-minimal-check__fx-top, .la-laptop-minimal-check .la-laptop-minimal-check__fx-side, .la-laptop-minimal-check .la-laptop-minimal-check__fx-foot, .la-laptop-minimal-check .la-laptop-minimal-check__fx-shut, .la-laptop-minimal-check .la-laptop-minimal-check__desk, .la-laptop-minimal-check .la-laptop-minimal-check__tick, .la-laptop-minimal-check .la-laptop-minimal-check__gate, .la-laptop-minimal-check .la-laptop-minimal-check__fx-light, .la-laptop-minimal-check .la-laptop-minimal-check__fx-dark { animation: none !important; } }
`

export function LaptopMinimalCheckIcon({ size = 24, animate, className, ...props }: LaptopMinimalCheckIconProps) {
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
      className={`la-laptop-minimal-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-laptop-minimal-check-off-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle className="la-laptop-minimal-check__fx-light" cx="11" cy="12" r="13" fill="#000" stroke="none" />
          <circle className="la-laptop-minimal-check__fx-dark" cx="11" cy="12" r="13" fill="#fff" stroke="none" />
        </mask>
        <mask id={`la-laptop-minimal-check-lit-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="3" y="4" width="18" height="12" rx="2" fill="#fff" stroke="none" />
          <circle className="la-laptop-minimal-check__fx-dark" cx="11" cy="12" r="13" fill="#000" stroke="none" />
          <g stroke="#000">
            <g className="la-laptop-minimal-check__gate">
              <path className="la-laptop-minimal-check__tick" pathLength={1} d="m9 10 2 2 4-4" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-laptop-minimal-check__desk">
        <g mask={`url(#la-laptop-minimal-check-lit-${uid})`}>
          <circle className="la-laptop-minimal-check__fx-light" cx="11" cy="12" r="13" fill="currentColor" stroke="none" />
        </g>
        <g mask={`url(#la-laptop-minimal-check-off-${uid})`}>
          <g className="la-laptop-minimal-check__gate">
            <path className="la-laptop-minimal-check__tick" pathLength={1} d="m9 10 2 2 4-4" />
          </g>
        </g>
        <path d="M2 20h20" />
        <rect className="la-laptop-minimal-check__whole" x="3" y="4" width="18" height="12" rx="2" />
        <path className="la-laptop-minimal-check__fx-top" d="M3 6.5V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v.5" />
        <path className="la-laptop-minimal-check__fx-side" pathLength={8} d="M3 14V6" />
        <path className="la-laptop-minimal-check__fx-side" pathLength={8} d="M21 14V6" />
        <path className="la-laptop-minimal-check__fx-foot" d="M3 14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
        <path className="la-laptop-minimal-check__fx-shut" d="M4 18h16" />
      </g>
    </svg>
  )
}

export default LaptopMinimalCheckIcon
