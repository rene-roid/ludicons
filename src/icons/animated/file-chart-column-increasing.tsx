import { type SVGProps, useId } from 'react'

export interface FileChartColumnIncreasingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Built up storey by storey: the bars drop to nothing and a solid staircase is raised out of the foot of the page
// instead, wall to wall, one step at a time: all of it goes up, then the last two steps again, then the last one alone
// to the top. It stands there, sinks back, and the three bars shoot up in its place.
const css = `
.la-file-chart-column-increasing .la-file-chart-column-increasing__fx-step-1, .la-file-chart-column-increasing .la-file-chart-column-increasing__fx-step-2, .la-file-chart-column-increasing .la-file-chart-column-increasing__fx-step-3 { opacity: 0; }
.la-file-chart-column-increasing:hover .la-file-chart-column-increasing__bar-1, .la-file-chart-column-increasing.la-on .la-file-chart-column-increasing__bar-1 { animation: la-file-chart-column-increasing-bar-1 1.2s both; }
.la-file-chart-column-increasing:hover .la-file-chart-column-increasing__bar-2, .la-file-chart-column-increasing.la-on .la-file-chart-column-increasing__bar-2 { animation: la-file-chart-column-increasing-bar-2 1.2s both; }
.la-file-chart-column-increasing:hover .la-file-chart-column-increasing__bar-3, .la-file-chart-column-increasing.la-on .la-file-chart-column-increasing__bar-3 { animation: la-file-chart-column-increasing-bar-3 1.2s both; }
.la-file-chart-column-increasing:hover .la-file-chart-column-increasing__fx-step-1, .la-file-chart-column-increasing.la-on .la-file-chart-column-increasing__fx-step-1 { animation: la-file-chart-column-increasing-show-step-1 1.2s both; }
.la-file-chart-column-increasing:hover .la-file-chart-column-increasing__fx-step-2, .la-file-chart-column-increasing.la-on .la-file-chart-column-increasing__fx-step-2 { animation: la-file-chart-column-increasing-show-step-2 1.2s both; }
.la-file-chart-column-increasing:hover .la-file-chart-column-increasing__fx-step-3, .la-file-chart-column-increasing.la-on .la-file-chart-column-increasing__fx-step-3 { animation: la-file-chart-column-increasing-show-step-3 1.2s both; }
@keyframes la-file-chart-column-increasing-bar-1 {
  0% { stroke-dasharray: 2.1 30; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.17% { stroke-dasharray: .01 30; opacity: 1; animation-timing-function: steps(1, end); }
  14.25% { stroke-dasharray: .01 30; opacity: 0; animation-timing-function: steps(1, end); }
  84.33% { stroke-dasharray: .01 30; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.67%, 100% { stroke-dasharray: 2.1 30; opacity: 1; }
}
@keyframes la-file-chart-column-increasing-bar-2 {
  0% { stroke-dasharray: 4.1 30; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.17% { stroke-dasharray: .01 30; opacity: 1; animation-timing-function: steps(1, end); }
  14.25% { stroke-dasharray: .01 30; opacity: 0; animation-timing-function: steps(1, end); }
  84.33% { stroke-dasharray: .01 30; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.67%, 100% { stroke-dasharray: 4.1 30; opacity: 1; }
}
@keyframes la-file-chart-column-increasing-bar-3 {
  0% { stroke-dasharray: 6.1 30; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.17% { stroke-dasharray: .01 30; opacity: 1; animation-timing-function: steps(1, end); }
  14.25% { stroke-dasharray: .01 30; opacity: 0; animation-timing-function: steps(1, end); }
  84.33% { stroke-dasharray: .01 30; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.67%, 100% { stroke-dasharray: 6.1 30; opacity: 1; }
}
@keyframes la-file-chart-column-increasing-show-step-1 {
  0% { opacity: 0; transform: translateY(12.1px); animation-timing-function: steps(1, end); }
  13.33% { opacity: 1; transform: translateY(12.1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.83%, 30.83% { opacity: 1; transform: translateY(6.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.67% { opacity: 1; transform: translateY(6.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.17% { opacity: 1; transform: translateY(12.1px); animation-timing-function: steps(1, end); }
  84.25%, 100% { opacity: 0; transform: translateY(12.1px); }
}
@keyframes la-file-chart-column-increasing-show-step-2 {
  0% { opacity: 0; transform: translateY(12.1px); animation-timing-function: steps(1, end); }
  13.33% { opacity: 1; transform: translateY(12.1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.83%, 30.83% { opacity: 1; transform: translateY(6.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.5%, 47.5% { opacity: 1; transform: translateY(3.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.67% { opacity: 1; transform: translateY(3.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.17% { opacity: 1; transform: translateY(12.1px); animation-timing-function: steps(1, end); }
  84.25%, 100% { opacity: 0; transform: translateY(12.1px); }
}
@keyframes la-file-chart-column-increasing-show-step-3 {
  0% { opacity: 0; transform: translateY(12.1px); animation-timing-function: steps(1, end); }
  13.33% { opacity: 1; transform: translateY(12.1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.83%, 30.83% { opacity: 1; transform: translateY(6.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.5%, 47.5% { opacity: 1; transform: translateY(3.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.17%, 63.33% { opacity: 1; transform: translateY(0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.67% { opacity: 1; transform: translateY(0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.17% { opacity: 1; transform: translateY(12.1px); animation-timing-function: steps(1, end); }
  84.25%, 100% { opacity: 0; transform: translateY(12.1px); }
}
@media (prefers-reduced-motion: reduce) { .la-file-chart-column-increasing .la-file-chart-column-increasing__bar-1, .la-file-chart-column-increasing .la-file-chart-column-increasing__bar-2, .la-file-chart-column-increasing .la-file-chart-column-increasing__bar-3, .la-file-chart-column-increasing .la-file-chart-column-increasing__fx-step-1, .la-file-chart-column-increasing .la-file-chart-column-increasing__fx-step-2, .la-file-chart-column-increasing .la-file-chart-column-increasing__fx-step-3 { animation: none !important; } }
`

export function FileChartColumnIncreasingIcon({ size = 24, animate, className, ...props }: FileChartColumnIncreasingIconProps) {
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
      className={`la-file-chart-column-increasing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-file-chart-column-increasing-page-${uid}`}><path d="M4 4h16v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" /></clipPath>
      </defs>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-chart-column-increasing__bar-1" d="M8 18v-2" />
      <path className="la-file-chart-column-increasing__bar-2" d="M12 18v-4" />
      <path className="la-file-chart-column-increasing__bar-3" d="M16 18v-6" />
      <g clipPath={`url(#la-file-chart-column-increasing-page-${uid})`} fill="currentColor" stroke="none">
        <path className="la-file-chart-column-increasing__fx-step-1" d="M4 10.4h5.3V24H4z" />
        <path className="la-file-chart-column-increasing__fx-step-2" d="M9 10.4h5.3V24H9z" />
        <path className="la-file-chart-column-increasing__fx-step-3" d="M14 10.4h6V24h-6z" />
      </g>
    </svg>
  )
}

export default FileChartColumnIncreasingIcon
