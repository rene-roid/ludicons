import type { SVGProps } from 'react'

export interface LayoutDashboardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Widgets resized: the gutter of the left column slides up while the one of the right column slides down, so every
// short widget grows as tall as the long ones were and back again.
const css = `
.la-layout-dashboard .la-layout-dashboard__fx-ink { opacity: 0; }
.la-layout-dashboard:hover .la-layout-dashboard__tile, .la-layout-dashboard.la-on .la-layout-dashboard__tile { animation: la-layout-dashboard-handover 1.1s both; }
.la-layout-dashboard:hover .la-layout-dashboard__fx-ink, .la-layout-dashboard.la-on .la-layout-dashboard__fx-ink { animation: la-layout-dashboard-stand-in 1.1s both; }
.la-layout-dashboard:hover .la-layout-dashboard__up, .la-layout-dashboard.la-on .la-layout-dashboard__up { animation: la-layout-dashboard-up 1.1s both; }
.la-layout-dashboard:hover .la-layout-dashboard__up-half, .la-layout-dashboard.la-on .la-layout-dashboard__up-half { animation: la-layout-dashboard-up-half 1.1s both; }
.la-layout-dashboard:hover .la-layout-dashboard__down, .la-layout-dashboard.la-on .la-layout-dashboard__down { animation: la-layout-dashboard-down 1.1s both; }
.la-layout-dashboard:hover .la-layout-dashboard__down-half, .la-layout-dashboard.la-on .la-layout-dashboard__down-half { animation: la-layout-dashboard-down-half 1.1s both; }
@keyframes la-layout-dashboard-handover {
  0%, 99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-layout-dashboard-stand-in {
  0%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-layout-dashboard-up {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translate(0, .8px); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  40%, 52% { transform: translate(0, -4px); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-layout-dashboard-up-half {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translate(0, .4px); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  40%, 52% { transform: translate(0, -2px); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-layout-dashboard-down {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translate(0, -.8px); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  40%, 52% { transform: translate(0, 4px); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-layout-dashboard-down-half {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translate(0, -.4px); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  40%, 52% { transform: translate(0, 2px); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  82%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-dashboard .la-layout-dashboard__tile, .la-layout-dashboard .la-layout-dashboard__fx-ink, .la-layout-dashboard .la-layout-dashboard__up, .la-layout-dashboard .la-layout-dashboard__up-half, .la-layout-dashboard .la-layout-dashboard__down, .la-layout-dashboard .la-layout-dashboard__down-half { animation: none !important; } }
`

export function LayoutDashboardIcon({ size = 24, animate, className, ...props }: LayoutDashboardIconProps) {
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
      className={`la-layout-dashboard${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-layout-dashboard__tile" width="7" height="9" x="3" y="3" rx="1" />
      <rect className="la-layout-dashboard__tile" width="7" height="5" x="14" y="3" rx="1" />
      <rect className="la-layout-dashboard__tile" width="7" height="9" x="14" y="12" rx="1" />
      <rect className="la-layout-dashboard__tile" width="7" height="5" x="3" y="16" rx="1" />
      <path className="la-layout-dashboard__fx-ink" d="M3 7V4a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1V7" />
      <path className="la-layout-dashboard__fx-ink" d="M3 17V20a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V17" />
      <path className="la-layout-dashboard__fx-ink" d="M14 7V4a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1V7" />
      <path className="la-layout-dashboard__fx-ink" d="M14 17V20a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V17" />
      <g className="la-layout-dashboard__up">
        <path className="la-layout-dashboard__fx-ink" d="M3 8V11a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V8" />
        <path className="la-layout-dashboard__fx-ink" d="M3 20V17a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1V20" />
      </g>
      <g className="la-layout-dashboard__up-half">
        <path className="la-layout-dashboard__fx-ink" d="M3 7v2M10 7v2M3 18v2M10 18v2" />
      </g>
      <g className="la-layout-dashboard__down">
        <path className="la-layout-dashboard__fx-ink" d="M14 4V7a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V4" />
        <path className="la-layout-dashboard__fx-ink" d="M14 16V13a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1V16" />
      </g>
      <g className="la-layout-dashboard__down-half">
        <path className="la-layout-dashboard__fx-ink" d="M14 4v2M21 4v2M14 15v2M21 15v2" />
      </g>
    </svg>
  )
}

export default LayoutDashboardIcon
