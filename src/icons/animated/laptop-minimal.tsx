import { type SVGProps, useId } from 'react'

export interface LaptopMinimalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shut, opened and logged in: the lid claps shut, the laptop is opened again and the screen switches on black, with
// a white prompt on it; somebody types a line, enter, and the screen goes off again. __fx pieces stand in for the
// screen while it folds: the top edge slides, the sides shorten with it.
const css = `
.la-laptop-minimal .la-laptop-minimal__fx-top, .la-laptop-minimal .la-laptop-minimal__fx-side, .la-laptop-minimal .la-laptop-minimal__fx-shut, .la-laptop-minimal .la-laptop-minimal__fx-foot { opacity: 0; }
.la-laptop-minimal .la-laptop-minimal__fx-screen { opacity: 0; transform-box: view-box; transform-origin: 12px 10px; transform: scale(1, 0.1); }
.la-laptop-minimal:hover .la-laptop-minimal__whole, .la-laptop-minimal.la-on .la-laptop-minimal__whole { animation: la-laptop-minimal-hand-over 1.25s both; }
.la-laptop-minimal:hover .la-laptop-minimal__fx-top, .la-laptop-minimal.la-on .la-laptop-minimal__fx-top { animation: la-laptop-minimal-fold 1.25s both, la-laptop-minimal-parts 1.25s both; }
.la-laptop-minimal:hover .la-laptop-minimal__fx-side, .la-laptop-minimal.la-on .la-laptop-minimal__fx-side { animation: la-laptop-minimal-sides 1.25s both, la-laptop-minimal-parts 1.25s both; }
.la-laptop-minimal:hover .la-laptop-minimal__fx-foot, .la-laptop-minimal.la-on .la-laptop-minimal__fx-foot { animation: la-laptop-minimal-parts 1.25s both; }
.la-laptop-minimal:hover .la-laptop-minimal__fx-shut, .la-laptop-minimal.la-on .la-laptop-minimal__fx-shut { animation: la-laptop-minimal-shut 1.25s both; }
.la-laptop-minimal:hover .la-laptop-minimal__desk, .la-laptop-minimal.la-on .la-laptop-minimal__desk { animation: la-laptop-minimal-thud 1.25s both; }
.la-laptop-minimal:hover .la-laptop-minimal__fx-screen, .la-laptop-minimal.la-on .la-laptop-minimal__fx-screen { animation: la-laptop-minimal-switch 1.25s both; }
.la-laptop-minimal:hover .la-laptop-minimal__typed, .la-laptop-minimal.la-on .la-laptop-minimal__typed { animation: la-laptop-minimal-type 1.25s both; }
@keyframes la-laptop-minimal-hand-over {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48.8%, 100% { opacity: 1; }
}
@keyframes la-laptop-minimal-fold {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.4% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.4% { transform: translate(0px, 8px); animation-timing-function: steps(1, end); }
  25.6% { transform: translate(0px, 8px); animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  45.6%, 100% { transform: none; }
}
@keyframes la-laptop-minimal-sides {
  0% { stroke-dasharray: 8 20; stroke-dashoffset: 0; animation-timing-function: linear; }
  6.4% { stroke-dasharray: 8 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.4% { stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: steps(1, end); }
  25.6% { stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  45.6%, 100% { stroke-dasharray: 8 20; stroke-dashoffset: 0; }
}
@keyframes la-laptop-minimal-parts {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  18.4% { opacity: 0; animation-timing-function: steps(1, end); }
  25.6% { opacity: 1; animation-timing-function: steps(1, end); }
  48.8%, 100% { opacity: 0; }
}
@keyframes la-laptop-minimal-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.4% { opacity: 1; animation-timing-function: steps(1, end); }
  25.6%, 100% { opacity: 0; }
}
@keyframes la-laptop-minimal-thud {
  0% { transform: none; animation-timing-function: steps(1, end); }
  18.4% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  24%, 100% { transform: none; }
}
@keyframes la-laptop-minimal-switch {
  0% { opacity: 0; transform: scale(1, 0.1); animation-timing-function: steps(1, end); }
  45.6% { opacity: 1; transform: scale(1, 0.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4% { opacity: 1; transform: scale(1, 1); animation-timing-function: linear; }
  84.8% { opacity: 1; transform: scale(1, 1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92% { opacity: 1; transform: scale(1, 0.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  96% { opacity: 1; transform: scale(0, 0.1); animation-timing-function: steps(1, end); }
  96.08%, 100% { opacity: 0; transform: scale(1, 0.1); }
}
@keyframes la-laptop-minimal-type {
  0% { stroke-dasharray: 0.01 20; animation-timing-function: steps(1, end); }
  57.6% { stroke-dasharray: 1.5 20; animation-timing-function: steps(1, end); }
  63.2% { stroke-dasharray: 3 20; animation-timing-function: steps(1, end); }
  68.8% { stroke-dasharray: 4.5 20; animation-timing-function: steps(1, end); }
  74.4%, 100% { stroke-dasharray: 6 20; }
}
@media (prefers-reduced-motion: reduce) { .la-laptop-minimal .la-laptop-minimal__whole, .la-laptop-minimal .la-laptop-minimal__fx-top, .la-laptop-minimal .la-laptop-minimal__fx-side, .la-laptop-minimal .la-laptop-minimal__fx-foot, .la-laptop-minimal .la-laptop-minimal__fx-shut, .la-laptop-minimal .la-laptop-minimal__desk, .la-laptop-minimal .la-laptop-minimal__fx-screen, .la-laptop-minimal .la-laptop-minimal__typed { animation: none !important; } }
`

export function LaptopMinimalIcon({ size = 24, animate, className, ...props }: LaptopMinimalIconProps) {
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
      className={`la-laptop-minimal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-laptop-minimal-text-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g stroke="#000">
            <path d="m7.2 7.6 2.4 2.4-2.4 2.4" />
            <path className="la-laptop-minimal__typed" d="M12.4 12.4h5" />
          </g>
        </mask>
      </defs>
      <g className="la-laptop-minimal__desk">
        <g mask={`url(#la-laptop-minimal-text-${uid})`}>
          <rect className="la-laptop-minimal__fx-screen" x="3" y="4" width="18" height="12" rx="2" fill="currentColor" stroke="none" />
        </g>
        <line x1="2" x2="22" y1="20" y2="20" />
        <rect className="la-laptop-minimal__whole" width="18" height="12" x="3" y="4" rx="2" ry="2" />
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
