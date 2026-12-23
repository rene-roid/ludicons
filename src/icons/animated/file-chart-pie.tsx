import type { SVGProps } from 'react'

export interface FileChartPieIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Served: the slice is pressed into the pie, inked in solid, and shot out along its middle, the pie kicking back the other way;
// it hangs out a beat and slides home.
const css = `
.la-file-chart-pie:hover .la-file-chart-pie__slice, .la-file-chart-pie.la-on .la-file-chart-pie__slice { animation: la-file-chart-pie-slice 1.1s both, la-file-chart-pie-ink 1.1s both; }
.la-file-chart-pie:hover .la-file-chart-pie__rest, .la-file-chart-pie.la-on .la-file-chart-pie__rest { animation: la-file-chart-pie-rest 1.1s both; }
@keyframes la-file-chart-pie-slice {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 22% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 66% { transform: translate(2.2px, -1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-file-chart-pie-ink {
  0%, 20% { fill: transparent; animation-timing-function: steps(1, end); }
  20.1%, 72% { fill: currentColor; animation-timing-function: linear; }
  78%, 100% { fill: transparent; }
}
@keyframes la-file-chart-pie-rest {
  0%, 22% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 66% { transform: translate(-1px, .7px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-chart-pie .la-file-chart-pie__slice, .la-file-chart-pie .la-file-chart-pie__rest { animation: none !important; } }
`

export function FileChartPieIcon({ size = 24, animate, className, ...props }: FileChartPieIconProps) {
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
      className={`la-file-chart-pie${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M15.941 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.704l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.512" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-chart-pie__rest" d="M4.017 11.512a6 6 0 1 0 8.466 8.475" />
      <path className="la-file-chart-pie__slice" d="M9 16a1 1 0 0 1-1-1v-4c0-.552.45-1.008.995-.917a6 6 0 0 1 4.922 4.922c.091.544-.365.995-.917.995z" />
    </svg>
  )
}

export default FileChartPieIcon
