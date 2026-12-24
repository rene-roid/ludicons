import { type SVGProps, useId } from 'react'

export interface LaptopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shut and opened again: the lid closes, the laptop is opened, and its screen comes on, lighting up from the
// middle; it stays on for a beat and clears from the middle too, as in laptop-minimal. Lucide draws the lid and
// the keyboard as one path, so matching __fx pieces stand in while it folds.
const css = `
.la-laptop .la-laptop__fx-top, .la-laptop .la-laptop__fx-side, .la-laptop .la-laptop__fx-foot, .la-laptop .la-laptop__fx-shut { opacity: 0; }
.la-laptop .la-laptop__fx-light { transform-box: view-box; transform-origin: 12px 10.5px; opacity: 0; }
.la-laptop .la-laptop__dark { transform-box: view-box; transform-origin: 12px 10.5px; }
.la-laptop:hover .la-laptop__whole, .la-laptop.la-on .la-laptop__whole { animation: la-laptop-whole 1.15s both; }
.la-laptop:hover .la-laptop__fx-top, .la-laptop.la-on .la-laptop__fx-top { animation: la-laptop-parts 1.15s both, la-laptop-fold 1.15s both; }
.la-laptop:hover .la-laptop__fx-side, .la-laptop.la-on .la-laptop__fx-side { animation: la-laptop-parts 1.15s both, la-laptop-sides 1.15s both; }
.la-laptop:hover .la-laptop__fx-foot, .la-laptop.la-on .la-laptop__fx-foot { animation: la-laptop-foot 1.15s both; }
.la-laptop:hover .la-laptop__fx-shut, .la-laptop.la-on .la-laptop__fx-shut { animation: la-laptop-shut 1.15s both; }
.la-laptop:hover .la-laptop__fx-light, .la-laptop.la-on .la-laptop__fx-light { animation: la-laptop-light 1.15s both; }
.la-laptop:hover .la-laptop__dark, .la-laptop.la-on .la-laptop__dark { animation: la-laptop-dark 1.15s both; }
@keyframes la-laptop-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50.43%, 100% { opacity: 1; }
}
@keyframes la-laptop-parts {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20% { opacity: 0; animation-timing-function: steps(1, end); }
  26.96% { opacity: 1; animation-timing-function: steps(1, end); }
  50.43%, 100% { opacity: 0; }
}
@keyframes la-laptop-fold {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.09% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { transform: translateY(8px); animation-timing-function: steps(1, end); }
  26.96% { transform: translateY(8px); animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  46.96%, 100% { transform: none; }
}
@keyframes la-laptop-sides {
  0%, 6.09% { stroke-dasharray: 8 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: steps(1, end); }
  26.96% { stroke-dasharray: 8 20; stroke-dashoffset: 8; animation-timing-function: cubic-bezier(.4, .2, .3, 1); }
  46.96%, 100% { stroke-dasharray: 8 20; stroke-dashoffset: 0; }
}
@keyframes la-laptop-foot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  50.43%, 100% { opacity: 0; }
}
@keyframes la-laptop-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  26.96%, 100% { opacity: 0; }
}
@keyframes la-laptop-light {
  0% { opacity: 1; transform: scale(0); animation-timing-function: linear; }
  48.7% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  64.35% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  98.26%, 100% { opacity: 0; }
}
@keyframes la-laptop-dark {
  0%, 75.65% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  97.39%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-laptop .la-laptop__whole, .la-laptop .la-laptop__fx-top, .la-laptop .la-laptop__fx-side, .la-laptop .la-laptop__fx-foot, .la-laptop .la-laptop__fx-shut, .la-laptop .la-laptop__fx-light, .la-laptop .la-laptop__dark { animation: none !important; } }
`

export function LaptopIcon({ size = 24, animate, className, ...props }: LaptopIconProps) {
  const id = `la-laptop-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <mask id={`${id}-lit`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path d="M4 15.987V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8.987z" fill="#fff" stroke="none" />
          <circle className="la-laptop__dark" cx="12" cy="10.5" r="12" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-lit)`}>
        <circle className="la-laptop__fx-light" cx="12" cy="10.5" r="12" fill="currentColor" stroke="none" />
      </g>
      <path className="la-laptop__whole" d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z" />
      <path d="M20.054 15.987H3.946" />
      <path className="la-laptop__fx-top" d="M4 7.5V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v.5" />
      <path className="la-laptop__fx-side" pathLength={8} d="M4 15.526V7" />
      <path className="la-laptop__fx-side" pathLength={8} d="M20 15.526V7" />
      <path className="la-laptop__fx-foot" d="M20 15.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526" />
      <path className="la-laptop__fx-shut" d="M5 14.6h14" />
    </svg>
  )
}

export default LaptopIcon
