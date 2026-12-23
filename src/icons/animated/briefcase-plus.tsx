import type { SVGProps } from 'react'

export interface BriefcasePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more thing for the case: it is swung over and set down with a thud, then the plus jumps out of its
// corner and is slammed back in, driving the whole case down.
const css = `
.la-briefcase-plus .la-briefcase-plus__swing { transform-box: view-box; transform-origin: 12px 11px; }
.la-briefcase-plus .la-briefcase-plus__plus { transform-box: view-box; transform-origin: 19px 17px; }
.la-briefcase-plus:hover .la-briefcase-plus__swing, .la-briefcase-plus.la-on .la-briefcase-plus__swing { animation: la-briefcase-plus-swing 1.1s both; }
.la-briefcase-plus:hover .la-briefcase-plus__plus, .la-briefcase-plus.la-on .la-briefcase-plus__plus { animation: la-briefcase-plus-plus 1.1s both; }
@keyframes la-briefcase-plus-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  15%, 19% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28%, 32% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 55% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59%, 66% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-briefcase-plus-plus {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 50% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase-plus .la-briefcase-plus__swing, .la-briefcase-plus .la-briefcase-plus__plus { animation: none !important; } }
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
        <path d="M13.354 20H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3.354" />
        <path d="M16 11.354V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        <g className="la-briefcase-plus__plus">
          <path d="M16 17h6" />
          <path d="M19 14v6" />
        </g>
      </g>
    </svg>
  )
}

export default BriefcasePlusIcon
