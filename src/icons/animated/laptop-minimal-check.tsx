import type { SVGProps } from 'react'

export interface LaptopMinimalCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shut, opened and approved (laptop-minimal's motion): the tick is pulled back as the lid folds down and claps shut; the lid swings
// open again and the tick is flicked across the screen.
// __fx pieces stand in for the screen while it folds: the top edge slides, the sides shorten with it.
const css = `
.la-laptop-minimal-check__fx-foot, .la-laptop-minimal-check__fx-top, .la-laptop-minimal-check__fx-side, .la-laptop-minimal-check__fx-shut { opacity: 0; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__whole, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__whole { animation: la-laptop-minimal-check-hand-over 1.15s steps(1, end) both; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__fx-foot, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__fx-foot { animation: la-laptop-minimal-check-parts 1.15s steps(1, end) both; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__fx-top, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__fx-top { animation: la-laptop-minimal-check-fold 1.15s both, la-laptop-minimal-check-parts 1.15s steps(1, end) both; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__fx-side, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__fx-side { animation: la-laptop-minimal-check-sides 1.15s both, la-laptop-minimal-check-parts 1.15s steps(1, end) both; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__fx-shut, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__fx-shut { animation: la-laptop-minimal-check-shut 1.15s steps(1, end) both; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__desk, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__desk { animation: la-laptop-minimal-check-thud 1.15s steps(1, end) both; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__gate, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__gate { animation: la-laptop-minimal-check-gate 1.15s steps(1, end) both; }
.la-laptop-minimal-check:hover .la-laptop-minimal-check__tick, .la-laptop-minimal-check.la-on .la-laptop-minimal-check__tick { animation: la-laptop-minimal-check-tick 1.15s both; }
@keyframes la-laptop-minimal-check-hand-over {
  0% { opacity: 0; }
  99%, 100% { opacity: 1; }
}
@keyframes la-laptop-minimal-check-parts {
  0% { opacity: 1; }
  27% { opacity: 0; }
  39% { opacity: 1; }
  99%, 100% { opacity: 0; }
}
@keyframes la-laptop-minimal-check-fold {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27% { transform: translateY(8px); animation-timing-function: steps(1, end); }
  39% { transform: translateY(8px); animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-laptop-minimal-check-sides {
  0%, 10% { stroke-dasharray: 8 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27% { stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: steps(1, end); }
  39% { stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  72%, 100% { stroke-dasharray: 8 20; stroke-dashoffset: 0; }
}
@keyframes la-laptop-minimal-check-shut {
  0% { opacity: 0; }
  27% { opacity: 1; }
  39%, 100% { opacity: 0; }
}
@keyframes la-laptop-minimal-check-thud {
  0% { transform: none; }
  27% { transform: translateY(1px); }
  34%, 100% { transform: none; }
}
@keyframes la-laptop-minimal-check-gate {
  0% { opacity: 1; }
  19% { opacity: 0; }
  66%, 100% { opacity: 1; }
}
@keyframes la-laptop-minimal-check-tick {
  0%, 3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  64%, 73% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.58; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  87%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-laptop-minimal-check .la-laptop-minimal-check__whole, .la-laptop-minimal-check .la-laptop-minimal-check__fx-foot, .la-laptop-minimal-check .la-laptop-minimal-check__fx-top, .la-laptop-minimal-check .la-laptop-minimal-check__fx-side, .la-laptop-minimal-check .la-laptop-minimal-check__fx-shut, .la-laptop-minimal-check .la-laptop-minimal-check__desk, .la-laptop-minimal-check .la-laptop-minimal-check__gate, .la-laptop-minimal-check .la-laptop-minimal-check__tick { animation: none !important; } }
`

export function LaptopMinimalCheckIcon({ size = 24, animate, className, ...props }: LaptopMinimalCheckIconProps) {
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
      <g className="la-laptop-minimal-check__desk">
        <path d="M2 20h20" />
        <rect className="la-laptop-minimal-check__whole" x="3" y="4" width="18" height="12" rx="2" />
        <path className="la-laptop-minimal-check__fx-top" d="M3 6.5V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v.5" />
        <path className="la-laptop-minimal-check__fx-side" pathLength={8} d="M3 14V6" />
        <path className="la-laptop-minimal-check__fx-side" pathLength={8} d="M21 14V6" />
        <path className="la-laptop-minimal-check__fx-foot" d="M3 14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
        <path className="la-laptop-minimal-check__fx-shut" d="M4 18h16" />
        <g className="la-laptop-minimal-check__gate">
          <path className="la-laptop-minimal-check__tick" pathLength={1} d="m9 10 2 2 4-4" />
        </g>
      </g>
    </svg>
  )
}

export default LaptopMinimalCheckIcon
