import type { SVGProps } from 'react'

export interface LaptopMinimalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shut and opened (like laptop): the lid tips back, folds down on its hinge and claps flat onto the keyboard, knocking the laptop
// down a pixel; it lies closed for a beat, then the lid swings smoothly open again.
// __fx pieces stand in for the screen while it folds: the top edge slides, the sides shorten with it.
const css = `
.la-laptop-minimal__fx-foot, .la-laptop-minimal__fx-top, .la-laptop-minimal__fx-side, .la-laptop-minimal__fx-shut { opacity: 0; }
.la-laptop-minimal:hover .la-laptop-minimal__whole, .la-laptop-minimal.la-on .la-laptop-minimal__whole { animation: la-laptop-minimal-hand-over 1.05s steps(1, end) both; }
.la-laptop-minimal:hover .la-laptop-minimal__fx-foot, .la-laptop-minimal.la-on .la-laptop-minimal__fx-foot { animation: la-laptop-minimal-parts 1.05s steps(1, end) both; }
.la-laptop-minimal:hover .la-laptop-minimal__fx-top, .la-laptop-minimal.la-on .la-laptop-minimal__fx-top { animation: la-laptop-minimal-fold 1.05s both, la-laptop-minimal-parts 1.05s steps(1, end) both; }
.la-laptop-minimal:hover .la-laptop-minimal__fx-side, .la-laptop-minimal.la-on .la-laptop-minimal__fx-side { animation: la-laptop-minimal-sides 1.05s both, la-laptop-minimal-parts 1.05s steps(1, end) both; }
.la-laptop-minimal:hover .la-laptop-minimal__fx-shut, .la-laptop-minimal.la-on .la-laptop-minimal__fx-shut { animation: la-laptop-minimal-shut 1.05s steps(1, end) both; }
.la-laptop-minimal:hover .la-laptop-minimal__desk, .la-laptop-minimal.la-on .la-laptop-minimal__desk { animation: la-laptop-minimal-thud 1.05s steps(1, end) both; }
@keyframes la-laptop-minimal-hand-over {
  0% { opacity: 0; }
  99%, 100% { opacity: 1; }
}
@keyframes la-laptop-minimal-parts {
  0% { opacity: 1; }
  27% { opacity: 0; }
  39% { opacity: 1; }
  99%, 100% { opacity: 0; }
}
@keyframes la-laptop-minimal-fold {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27% { transform: translateY(8px); animation-timing-function: steps(1, end); }
  39% { transform: translateY(8px); animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-laptop-minimal-sides {
  0%, 10% { stroke-dasharray: 8 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27% { stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: steps(1, end); }
  39% { stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  92%, 100% { stroke-dasharray: 8 20; stroke-dashoffset: 0; }
}
@keyframes la-laptop-minimal-shut {
  0% { opacity: 0; }
  27% { opacity: 1; }
  39%, 100% { opacity: 0; }
}
@keyframes la-laptop-minimal-thud {
  0% { transform: none; }
  27% { transform: translateY(1px); }
  34%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-laptop-minimal .la-laptop-minimal__whole, .la-laptop-minimal .la-laptop-minimal__fx-foot, .la-laptop-minimal .la-laptop-minimal__fx-top, .la-laptop-minimal .la-laptop-minimal__fx-side, .la-laptop-minimal .la-laptop-minimal__fx-shut, .la-laptop-minimal .la-laptop-minimal__desk { animation: none !important; } }
`

export function LaptopMinimalIcon({ size = 24, animate, className, ...props }: LaptopMinimalIconProps) {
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
      className={`la-laptop-minimal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-laptop-minimal__desk">
        <rect className="la-laptop-minimal__whole" width="18" height="12" x="3" y="4" rx="2" ry="2" />
        <line x1="2" x2="22" y1="20" y2="20" />
        <path className="la-laptop-minimal__fx-top" d="M3 6.5V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v.5" />
        <path className="la-laptop-minimal__fx-side" pathLength={8} d="M3 14V6" />
        <path className="la-laptop-minimal__fx-side" pathLength={8} d="M21 14V6" />
        <path className="la-laptop-minimal__fx-foot" d="M3 14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
        <path className="la-laptop-minimal__fx-shut" d="M4 18h16" />
      </g>
    </svg>
  )
}

export default LaptopMinimalIcon
