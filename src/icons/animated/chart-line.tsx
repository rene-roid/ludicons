import { type SVGProps } from 'react'

export interface ChartLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plotted: a solid data point runs back down the line to the axis, taking it along, then plots it again in one
// bold run over the peak and through the dip, and swells on the final high.
const css = `
.la-chart-line .la-chart-line__fx-dot { opacity: 0; }
.la-chart-line .la-chart-line__fx-dot { transform-box: view-box; transform-origin: 0 0; }
.la-chart-line:hover .la-chart-line__line, .la-chart-line.la-on .la-chart-line__line { animation: la-chart-line-line 1.05s both; }
.la-chart-line:hover .la-chart-line__fx-dot, .la-chart-line.la-on .la-chart-line__fx-dot { animation: la-chart-line-dot 1.05s both; }
@keyframes la-chart-line-line {
  0% { stroke-dasharray: 17.09 99; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: steps(1, end); }
  0.95% { stroke-dasharray: 17.09 99; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.57% { stroke-dasharray: 17.09 99; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: linear; }
  10.1% { stroke-dasharray: 16.78 99; stroke-dashoffset: -0.31; stroke-width: 2px; animation-timing-function: linear; }
  13.33% { stroke-dasharray: 14.44 99; stroke-dashoffset: -2.65; stroke-width: 2px; animation-timing-function: linear; }
  17.05% { stroke-dasharray: 10.02 99; stroke-dashoffset: -7.07; stroke-width: 2px; animation-timing-function: linear; }
  21.43% { stroke-dasharray: 4.36 99; stroke-dashoffset: -12.73; stroke-width: 2px; animation-timing-function: linear; }
  22.86% { stroke-dasharray: 2.77 99; stroke-dashoffset: -14.32; stroke-width: 2px; animation-timing-function: linear; }
  26.1% { stroke-dasharray: 0.43 99; stroke-dashoffset: -16.66; stroke-width: 2px; animation-timing-function: linear; }
  27.62% { stroke-dasharray: 0.12 99; stroke-dashoffset: -16.97; stroke-width: 2px; animation-timing-function: linear; }
  31.43% { stroke-dasharray: 0.12 99; stroke-dashoffset: -16.97; stroke-width: 2.6px; animation-timing-function: linear; }
  34.1% { stroke-dasharray: 0.43 99; stroke-dashoffset: -16.66; stroke-width: 2.6px; animation-timing-function: linear; }
  39.81% { stroke-dasharray: 2.77 99; stroke-dashoffset: -14.32; stroke-width: 2.6px; animation-timing-function: linear; }
  42.29% { stroke-dasharray: 4.36 99; stroke-dashoffset: -12.73; stroke-width: 2.6px; animation-timing-function: linear; }
  50% { stroke-dasharray: 10.02 99; stroke-dashoffset: -7.07; stroke-width: 2.6px; animation-timing-function: linear; }
  56.48% { stroke-dasharray: 14.44 99; stroke-dashoffset: -2.65; stroke-width: 2.6px; animation-timing-function: linear; }
  62.1% { stroke-dasharray: 16.78 99; stroke-dashoffset: -0.31; stroke-width: 2.6px; animation-timing-function: linear; }
  64.76% { stroke-dasharray: 17.09 99; stroke-dashoffset: 0; stroke-width: 2.6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.33% { stroke-dasharray: 17.09 99; stroke-dashoffset: 0; stroke-width: 2.6px; animation-timing-function: linear; }
  81.9% { stroke-dasharray: 17.09 99; stroke-dashoffset: 0; stroke-width: 2.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14% { stroke-dasharray: 17.09 99; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 17.09 99; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: linear; }
}
@keyframes la-chart-line-dot {
  0% { opacity: 0; transform: translate(19px, 9px) scale(0.4); animation-timing-function: steps(1, end); }
  0.95% { opacity: 1; transform: translate(19px, 9px) scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.57% { opacity: 1; transform: translate(19px, 9px) scale(1); animation-timing-function: linear; }
  10.1% { opacity: 1; transform: translate(18.78px, 9.22px) scale(1); animation-timing-function: linear; }
  13.33% { opacity: 1; transform: translate(17.13px, 10.88px) scale(1); animation-timing-function: linear; }
  17.05% { opacity: 1; transform: translate(14px, 14px) scale(1); animation-timing-function: linear; }
  21.43% { opacity: 1; transform: translate(10px, 10px) scale(1); animation-timing-function: linear; }
  22.86% { opacity: 1; transform: translate(8.88px, 11.13px) scale(1); animation-timing-function: linear; }
  26.1% { opacity: 1; transform: translate(7.22px, 12.78px) scale(1); animation-timing-function: linear; }
  27.62% { opacity: 1; transform: translate(7px, 13px) scale(1); animation-timing-function: linear; }
  31.43% { opacity: 1; transform: translate(7px, 13px) scale(1); animation-timing-function: linear; }
  34.1% { opacity: 1; transform: translate(7.22px, 12.78px) scale(1); animation-timing-function: linear; }
  39.81% { opacity: 1; transform: translate(8.88px, 11.13px) scale(1); animation-timing-function: linear; }
  42.29% { opacity: 1; transform: translate(10px, 10px) scale(1); animation-timing-function: linear; }
  50% { opacity: 1; transform: translate(14px, 14px) scale(1); animation-timing-function: linear; }
  56.48% { opacity: 1; transform: translate(17.13px, 10.88px) scale(1); animation-timing-function: linear; }
  62.1% { opacity: 1; transform: translate(18.78px, 9.22px) scale(1); animation-timing-function: linear; }
  64.76% { opacity: 1; transform: translate(19px, 9px) scale(1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.33% { opacity: 1; transform: translate(19px, 9px) scale(1.5); animation-timing-function: linear; }
  81.9% { opacity: 1; transform: translate(19px, 9px) scale(1.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14% { opacity: 1; transform: translate(19px, 9px) scale(0.4); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(19px, 9px) scale(0.4); animation-timing-function: linear; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-line .la-chart-line__line, .la-chart-line .la-chart-line__fx-dot { animation: none !important; } }
`

export function ChartLineIcon({ size = 24, animate, className, ...props }: ChartLineIconProps) {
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
      className={`la-chart-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-chart-line__line" d="m19 9-5 5-4-4-3 3" />
      <circle className="la-chart-line__fx-dot" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default ChartLineIcon
