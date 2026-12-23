import type { SVGProps } from 'react'

export interface BriefcasePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more thing for the case: it is swung over and set down with a thud, then the plus springs up out of
// its corner, the case's cut edges giving way to it, and is slammed back in, driving the whole case down.
const css = `
.la-briefcase-plus .la-briefcase-plus__swing { transform-box: view-box; transform-origin: 12px 11px; }
.la-briefcase-plus .la-briefcase-plus__plus { transform-box: view-box; transform-origin: 19px 17px; }
.la-briefcase-plus:hover .la-briefcase-plus__swing, .la-briefcase-plus.la-on .la-briefcase-plus__swing { animation: la-briefcase-plus-swing 1.1s both; }
.la-briefcase-plus:hover .la-briefcase-plus__plus, .la-briefcase-plus.la-on .la-briefcase-plus__plus { animation: la-briefcase-plus-plus 1.1s both; }
.la-briefcase-plus:hover .la-briefcase-plus__body, .la-briefcase-plus.la-on .la-briefcase-plus__body { animation: la-briefcase-plus-body 1.1s both; }
.la-briefcase-plus:hover .la-briefcase-plus__strap, .la-briefcase-plus.la-on .la-briefcase-plus__strap { animation: la-briefcase-plus-strap 1.1s both; }
@keyframes la-briefcase-plus-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  15%, 19% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28%, 32% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 71% { transform: translateY(2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-briefcase-plus-plus {
  0%, 31% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 52% { transform: translateY(-4.5px) rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61%, 100% { transform: none; }
}
@keyframes la-briefcase-plus-body {
  0%, 31% { stroke-dasharray: 48.3 60; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 52% { stroke-dasharray: 45.5 60; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61%, 100% { stroke-dasharray: 48.3 60; }
}
@keyframes la-briefcase-plus-strap {
  0%, 31% { stroke-dasharray: 60 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 52% { stroke-dasharray: 60 60; stroke-dashoffset: -2.6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61%, 100% { stroke-dasharray: 60 60; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase-plus .la-briefcase-plus__swing, .la-briefcase-plus .la-briefcase-plus__plus, .la-briefcase-plus .la-briefcase-plus__body, .la-briefcase-plus .la-briefcase-plus__strap { animation: none !important; } }
`

export function BriefcasePlusIcon({ size = 24, animate, className, ...props }: BriefcasePlusIconProps) {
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
      <g className="la-briefcase-plus__swing">
        <path className="la-briefcase-plus__body" d="M13.354 20H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3.354" />
        <path className="la-briefcase-plus__strap" d="M16 11.354V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        <g className="la-briefcase-plus__plus">
          <path d="M16 17h6" />
          <path d="M19 14v6" />
        </g>
      </g>
    </svg>
  )
}

export default BriefcasePlusIcon
