import { type SVGProps, useId } from 'react'

export interface BriefcasePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The handle is pushed down into the case and something shoots up out of the top in its place (shared by the
// briefcases). It is a blank document, and every press of the plus adds a line to it, one, two; then it drops back
// in and the handle comes up again.
const css = `
.la-briefcase-plus { overflow: visible; }
.la-briefcase-plus .la-briefcase-plus__fx-paper, .la-briefcase-plus .la-briefcase-plus__fx-handle, .la-briefcase-plus .la-briefcase-plus__fx-straps { opacity: 0; }
.la-briefcase-plus .la-briefcase-plus__plus { transform-box: view-box; transform-origin: 19px 17px; }
.la-briefcase-plus:hover .la-briefcase-plus__case, .la-briefcase-plus.la-on .la-briefcase-plus__case { animation: la-briefcase-plus-case 1.15s both; }
.la-briefcase-plus:hover .la-briefcase-plus__fx-handle, .la-briefcase-plus.la-on .la-briefcase-plus__fx-handle { animation: la-briefcase-plus-handle 1.15s both; }
.la-briefcase-plus:hover .la-briefcase-plus__fx-paper, .la-briefcase-plus.la-on .la-briefcase-plus__fx-paper { animation: la-briefcase-plus-paper 1.15s both; }
.la-briefcase-plus:hover .la-briefcase-plus__fx-paper-one, .la-briefcase-plus.la-on .la-briefcase-plus__fx-paper-one { animation: la-briefcase-plus-paper-one 1.15s both; }
.la-briefcase-plus:hover .la-briefcase-plus__fx-paper-two, .la-briefcase-plus.la-on .la-briefcase-plus__fx-paper-two { animation: la-briefcase-plus-paper-two 1.15s both; }
.la-briefcase-plus:hover .la-briefcase-plus__strap, .la-briefcase-plus.la-on .la-briefcase-plus__strap { animation: la-briefcase-plus-strap 1.15s both; }
.la-briefcase-plus:hover .la-briefcase-plus__fx-straps, .la-briefcase-plus.la-on .la-briefcase-plus__fx-straps { animation: la-briefcase-plus-straps 1.15s both; }
.la-briefcase-plus:hover .la-briefcase-plus__plus, .la-briefcase-plus.la-on .la-briefcase-plus__plus { animation: la-briefcase-plus-plus 1.15s both; }
@keyframes la-briefcase-plus-case {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 62% { transform: translateY(2px); animation-timing-function: ease-out; }
  66.96% { transform: translateY(2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-briefcase-plus-handle {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 66% { opacity: 1; transform: translateY(6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; transform: none; }
}
@keyframes la-briefcase-plus-paper {
  0% { opacity: 0; transform: translateY(13px); animation-timing-function: steps(1, end); }
  13.04% { opacity: 1; transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 57.39% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.96% { opacity: 1; transform: translateY(13px); animation-timing-function: steps(1, end); }
  67.39%, 100% { opacity: 0; transform: translateY(13px); }
}
@keyframes la-briefcase-plus-paper-one {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: steps(1, end); }
  34.78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.61%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-briefcase-plus-paper-two {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: steps(1, end); }
  48.7% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.52%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-briefcase-plus-strap {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4% { opacity: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; }
}
@keyframes la-briefcase-plus-straps {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@keyframes la-briefcase-plus-plus {
  0%, 27.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.91% { transform: scale(.65); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.87%, 41.74% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.83% { transform: scale(.65); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase-plus .la-briefcase-plus__case, .la-briefcase-plus .la-briefcase-plus__fx-handle, .la-briefcase-plus .la-briefcase-plus__fx-paper, .la-briefcase-plus .la-briefcase-plus__fx-paper-one, .la-briefcase-plus .la-briefcase-plus__fx-paper-two, .la-briefcase-plus .la-briefcase-plus__strap, .la-briefcase-plus .la-briefcase-plus__fx-straps, .la-briefcase-plus .la-briefcase-plus__plus { animation: none !important; } }
`

export function BriefcasePlusIcon({ size = 24, animate, className, ...props }: BriefcasePlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const topId = `la-briefcase-plus-top-${uid}`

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
      className={`la-briefcase-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={topId}>
          <path d="M-2-16h28V6H-2z" />
        </clipPath>
      </defs>
      <g className="la-briefcase-plus__case">
        <g clipPath={`url(#${topId})`}>
          <g className="la-briefcase-plus__fx-paper">
            <path className="la-briefcase-plus__fx-paper-sheet" d="M5 9V-4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1V9" />
            <path className="la-briefcase-plus__fx-paper-one" pathLength={1} d="M9-1.2h6" />
            <path className="la-briefcase-plus__fx-paper-two" pathLength={1} d="M9 2.8h6" />
          </g>
          <path className="la-briefcase-plus__fx-handle" d="M16 9V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v5" />
        </g>
        <path d="M13.354 20H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3.354" />
        <path className="la-briefcase-plus__strap" d="M16 11.354V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        <path className="la-briefcase-plus__fx-straps" d="M8 6v14M16 6v5.354" />
        <g className="la-briefcase-plus__plus">
          <path d="M16 17h6" />
          <path d="M19 14v6" />
        </g>
      </g>
    </svg>
  )
}

export default BriefcasePlusIcon
