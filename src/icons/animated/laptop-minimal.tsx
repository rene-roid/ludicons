import { type SVGProps, useId } from 'react'

export interface LaptopMinimalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shut and opened again: the lid closes, the laptop is opened, and its screen comes on, lighting up from the
// middle; it stays on for a beat and clears from the middle too. __fx pieces stand in for the screen while it
// folds: the top edge slides, the sides shorten with it.
const css = `
.la-laptop-minimal .la-laptop-minimal__fx-top, .la-laptop-minimal .la-laptop-minimal__fx-side, .la-laptop-minimal .la-laptop-minimal__fx-foot, .la-laptop-minimal .la-laptop-minimal__fx-shut { opacity: 0; }
.la-laptop-minimal .la-laptop-minimal__fx-light { transform-box: view-box; transform-origin: 12px 10px; opacity: 0; }
.la-laptop-minimal .la-laptop-minimal__dark { transform-box: view-box; transform-origin: 12px 10px; }
.la-laptop-minimal:hover .la-laptop-minimal__whole, .la-laptop-minimal.la-on .la-laptop-minimal__whole { animation: la-laptop-minimal-whole 1.15s both; }
.la-laptop-minimal:hover .la-laptop-minimal__fx-top, .la-laptop-minimal.la-on .la-laptop-minimal__fx-top { animation: la-laptop-minimal-parts 1.15s both, la-laptop-minimal-fold 1.15s both; }
.la-laptop-minimal:hover .la-laptop-minimal__fx-side, .la-laptop-minimal.la-on .la-laptop-minimal__fx-side { animation: la-laptop-minimal-parts 1.15s both, la-laptop-minimal-sides 1.15s both; }
.la-laptop-minimal:hover .la-laptop-minimal__fx-foot, .la-laptop-minimal.la-on .la-laptop-minimal__fx-foot { animation: la-laptop-minimal-parts 1.15s both; }
.la-laptop-minimal:hover .la-laptop-minimal__fx-shut, .la-laptop-minimal.la-on .la-laptop-minimal__fx-shut { animation: la-laptop-minimal-shut 1.15s both; }
.la-laptop-minimal:hover .la-laptop-minimal__fx-light, .la-laptop-minimal.la-on .la-laptop-minimal__fx-light { animation: la-laptop-minimal-light 1.15s both; }
.la-laptop-minimal:hover .la-laptop-minimal__dark, .la-laptop-minimal.la-on .la-laptop-minimal__dark { animation: la-laptop-minimal-dark 1.15s both; }
@keyframes la-laptop-minimal-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50.43%, 100% { opacity: 1; }
}
@keyframes la-laptop-minimal-parts {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20% { opacity: 0; animation-timing-function: steps(1, end); }
  26.96% { opacity: 1; animation-timing-function: steps(1, end); }
  50.43%, 100% { opacity: 0; }
}
@keyframes la-laptop-minimal-fold {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.09% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { transform: translateY(8px); animation-timing-function: steps(1, end); }
  26.96% { transform: translateY(8px); animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  46.96%, 100% { transform: none; }
}
@keyframes la-laptop-minimal-sides {
  0%, 6.09% { stroke-dasharray: 8 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: steps(1, end); }
  26.96% { stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  46.96%, 100% { stroke-dasharray: 8 20; stroke-dashoffset: 0; }
}
@keyframes la-laptop-minimal-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  26.96%, 100% { opacity: 0; }
}
@keyframes la-laptop-minimal-light {
  0% { opacity: 1; transform: scale(0); animation-timing-function: linear; }
  48.7% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  64.35% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  98.26%, 100% { opacity: 0; }
}
@keyframes la-laptop-minimal-dark {
  0%, 75.65% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  97.39%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-laptop-minimal .la-laptop-minimal__whole, .la-laptop-minimal .la-laptop-minimal__fx-top, .la-laptop-minimal .la-laptop-minimal__fx-side, .la-laptop-minimal .la-laptop-minimal__fx-foot, .la-laptop-minimal .la-laptop-minimal__fx-shut, .la-laptop-minimal .la-laptop-minimal__fx-light, .la-laptop-minimal .la-laptop-minimal__dark { animation: none !important; } }
`

export function LaptopMinimalIcon({ size = 24, animate, className, ...props }: LaptopMinimalIconProps) {
  const id = `la-laptop-minimal-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <mask id={`${id}-lit`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="3" y="4" width="18" height="12" rx="2" fill="#fff" stroke="none" />
          <circle className="la-laptop-minimal__dark" cx="12" cy="10" r="12" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-lit)`}>
        <circle className="la-laptop-minimal__fx-light" cx="12" cy="10" r="12" fill="currentColor" stroke="none" />
      </g>
      <line x1="2" x2="22" y1="20" y2="20" />
      <rect className="la-laptop-minimal__whole" width="18" height="12" x="3" y="4" rx="2" ry="2" />
      <path className="la-laptop-minimal__fx-top" d="M3 6.5V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v.5" />
      <path className="la-laptop-minimal__fx-side" pathLength={8} d="M3 14V6" />
      <path className="la-laptop-minimal__fx-side" pathLength={8} d="M21 14V6" />
      <path className="la-laptop-minimal__fx-foot" d="M3 14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
      <path className="la-laptop-minimal__fx-shut" d="M4 18h16" />
    </svg>
  )
}

export default LaptopMinimalIcon
