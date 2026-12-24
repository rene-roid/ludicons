import { type SVGProps, useId } from 'react'

export interface ServerPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// More capacity: the plus is lifted and pressed in, and from it the racks light up until both are solid, with
// their load lights running; then the light gathers back into the plus.
const css = `
.la-server-plus .la-server-plus__spread { transform-box: view-box; transform-origin: 19px 12px; }
.la-server-plus .la-server-plus__fx-on { opacity: 0; }
.la-server-plus:hover .la-server-plus__plus, .la-server-plus.la-on .la-server-plus__plus { animation: la-server-plus-plus 1.05s both; }
.la-server-plus:hover .la-server-plus__fx-on, .la-server-plus.la-on .la-server-plus__fx-on { animation: la-server-plus-fx-on 1.05s both; }
.la-server-plus:hover .la-server-plus__spread, .la-server-plus.la-on .la-server-plus__spread { animation: la-server-plus-spread 1.05s both; }
.la-server-plus:hover .la-server-plus__work-a, .la-server-plus.la-on .la-server-plus__work-a { animation: la-server-plus-work-a 1.05s both; }
.la-server-plus:hover .la-server-plus__work-b, .la-server-plus.la-on .la-server-plus__work-b { animation: la-server-plus-work-b 1.05s both; }
@keyframes la-server-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.29% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  22.86% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.95%, 100% { transform: none; }
}
@keyframes la-server-plus-fx-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.43% { opacity: 1; animation-timing-function: steps(1, end); }
  96.19%, 100% { opacity: 0; }
}
@keyframes la-server-plus-spread {
  0%, 21.43% { transform: scale(.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.62%, 66.67% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.71% { transform: scale(.05); animation-timing-function: steps(1, end); }
  96.67%, 100% { transform: none; }
}
@keyframes la-server-plus-work-a {
  0%, 36.19% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  55.24% { transform: translateX(4px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  75.24%, 100% { transform: none; }
}
@keyframes la-server-plus-work-b {
  0%, 36.19% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  55.24% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  75.24%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-server-plus .la-server-plus__plus, .la-server-plus .la-server-plus__fx-on, .la-server-plus .la-server-plus__spread, .la-server-plus .la-server-plus__work-a, .la-server-plus .la-server-plus__work-b { animation: none !important; } }
`

export function ServerPlusIcon({ size = 24, animate, className, ...props }: ServerPlusIconProps) {
  const id = `la-server-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-server-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-reach`}>
          <circle className="la-server-plus__spread" cx="19" cy="12" r="20.5" />
        </clipPath>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000" strokeWidth="2.6">
            <path className="la-server-plus__work-a" d="M9 6h1.5" />
            <path className="la-server-plus__work-b" d="M13 18h1.5" />
          </g>
          <path className="la-server-plus__plus" stroke="#000" strokeWidth="6" d="M16 12h6M19 9v6" />
        </mask>
      </defs>
      <path d="M12.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2" />
      <path d="M22 18v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h8.5" />
      <path d="M6 6h.01" />
      <path d="M6 18h.01" />
      <g mask={`url(#${id}-face)`}>
        <g clipPath={`url(#${id}-reach)`}>
          <path className="la-server-plus__fx-on" fill="currentColor" stroke="none" d="M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
          <path className="la-server-plus__fx-on" fill="currentColor" stroke="none" d="M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" />
        </g>
      </g>
      <g className="la-server-plus__plus">
        <path d="M16 12h6" />
        <path d="M19 9v6" />
      </g>
    </svg>
  )
}

export default ServerPlusIcon
