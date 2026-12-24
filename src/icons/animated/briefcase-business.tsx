import { type SVGProps, useId } from 'react'

export interface BriefcaseBusinessIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The handle is pushed down into the case and something shoots up out of the top in its place (shared by the
// briefcases). Business is good: it is a chart, and its three bars climb one after another, each taller than the
// last; then it drops back in and the handle comes up again.
const css = `
.la-briefcase-business { overflow: visible; }
.la-briefcase-business .la-briefcase-business__fx-chart, .la-briefcase-business .la-briefcase-business__fx-handle { opacity: 0; }
.la-briefcase-business:hover .la-briefcase-business__case, .la-briefcase-business.la-on .la-briefcase-business__case { animation: la-briefcase-business-case 1.15s both; }
.la-briefcase-business:hover .la-briefcase-business__fx-handle, .la-briefcase-business.la-on .la-briefcase-business__fx-handle { animation: la-briefcase-business-fx-handle 1.15s both; }
.la-briefcase-business:hover .la-briefcase-business__handle, .la-briefcase-business.la-on .la-briefcase-business__handle { animation: la-briefcase-business-handle 1.15s both; }
.la-briefcase-business:hover .la-briefcase-business__fx-chart, .la-briefcase-business.la-on .la-briefcase-business__fx-chart { animation: la-briefcase-business-chart 1.15s both; }
.la-briefcase-business:hover .la-briefcase-business__fx-chart-a, .la-briefcase-business.la-on .la-briefcase-business__fx-chart-a { animation: la-briefcase-business-chart-a 1.15s both; }
.la-briefcase-business:hover .la-briefcase-business__fx-chart-b, .la-briefcase-business.la-on .la-briefcase-business__fx-chart-b { animation: la-briefcase-business-chart-b 1.15s both; }
.la-briefcase-business:hover .la-briefcase-business__fx-chart-c, .la-briefcase-business.la-on .la-briefcase-business__fx-chart-c { animation: la-briefcase-business-chart-c 1.15s both; }
@keyframes la-briefcase-business-case {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 62% { transform: translateY(2px); animation-timing-function: ease-out; }
  66.96% { transform: translateY(2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-briefcase-business-fx-handle {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 66% { opacity: 1; transform: translateY(6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; transform: none; }
}
@keyframes la-briefcase-business-handle {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4% { opacity: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; }
}
@keyframes la-briefcase-business-chart {
  0% { opacity: 0; transform: translateY(13px); animation-timing-function: steps(1, end); }
  13.04% { opacity: 1; transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 57.39% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.96% { opacity: 1; transform: translateY(13px); animation-timing-function: steps(1, end); }
  67.39%, 100% { opacity: 0; transform: translateY(13px); }
}
@keyframes la-briefcase-business-chart-a {
  0%, 25.22% { transform: translateY(4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.78%, 100% { transform: none; }
}
@keyframes la-briefcase-business-chart-b {
  0%, 30.43% { transform: translateY(6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-briefcase-business-chart-c {
  0%, 35.65% { transform: translateY(8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.22%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase-business .la-briefcase-business__case, .la-briefcase-business .la-briefcase-business__fx-handle, .la-briefcase-business .la-briefcase-business__handle, .la-briefcase-business .la-briefcase-business__fx-chart, .la-briefcase-business .la-briefcase-business__fx-chart-a, .la-briefcase-business .la-briefcase-business__fx-chart-b, .la-briefcase-business .la-briefcase-business__fx-chart-c { animation: none !important; } }
`

export function BriefcaseBusinessIcon({ size = 24, animate, className, ...props }: BriefcaseBusinessIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const topId = `la-briefcase-business-top-${uid}`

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
      className={`la-briefcase-business${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={topId}>
          <path d="M-2-16h28V6H-2z" />
        </clipPath>
      </defs>
      <g className="la-briefcase-business__case">
        <g clipPath={`url(#${topId})`}>
          <g className="la-briefcase-business__fx-chart">
            <path className="la-briefcase-business__fx-chart-sheet" d="M5 9V-4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1V9" />
            <path className="la-briefcase-business__fx-chart-a" d="M8.8 12V3.2" />
            <path className="la-briefcase-business__fx-chart-b" d="M12 14V1.2" />
            <path className="la-briefcase-business__fx-chart-c" d="M15.2 16V-1.2" />
          </g>
          <path className="la-briefcase-business__fx-handle" d="M16 9V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v5" />
        </g>
        <path className="la-briefcase-business__handle" d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <path d="M12 12h.01" />
        <path d="M22 13a18.15 18.15 0 0 1-20 0" />
        <rect width="20" height="14" x="2" y="6" rx="2" />
      </g>
    </svg>
  )
}

export default BriefcaseBusinessIcon
