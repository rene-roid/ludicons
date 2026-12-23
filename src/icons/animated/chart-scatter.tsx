import type { SVGProps } from 'react'

export interface ChartScatterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The points are plotted: they all drop off the plot onto the bottom axis, lie there in a row for a beat, then shoot up to their
// values one after another.
const css = `
.la-chart-scatter:hover .la-chart-scatter__a, .la-chart-scatter.la-on .la-chart-scatter__a { animation: la-chart-scatter-plot-a 1.05s both; }
.la-chart-scatter:hover .la-chart-scatter__b, .la-chart-scatter.la-on .la-chart-scatter__b { animation: la-chart-scatter-plot-b 1.05s both; }
.la-chart-scatter:hover .la-chart-scatter__c, .la-chart-scatter.la-on .la-chart-scatter__c { animation: la-chart-scatter-plot-c 1.05s both; }
.la-chart-scatter:hover .la-chart-scatter__d, .la-chart-scatter.la-on .la-chart-scatter__d { animation: la-chart-scatter-plot-d 1.05s both; }
.la-chart-scatter:hover .la-chart-scatter__e, .la-chart-scatter.la-on .la-chart-scatter__e { animation: la-chart-scatter-plot-e 1.05s both; }
@keyframes la-chart-scatter-plot-a {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22%, 44% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-chart-scatter-plot-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24%, 46% { transform: translate(0px, 9.9px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-chart-scatter-plot-c {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24%, 52% { transform: translate(0px, 5.9px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-chart-scatter-plot-d {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22%, 66% { transform: translate(-2.4px, 2.9px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-chart-scatter-plot-e {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25%, 58% { transform: translate(0px, 11.9px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-scatter .la-chart-scatter__a, .la-chart-scatter .la-chart-scatter__b, .la-chart-scatter .la-chart-scatter__c, .la-chart-scatter .la-chart-scatter__d, .la-chart-scatter .la-chart-scatter__e { animation: none !important; } }
`

export function ChartScatterIcon({ size = 24, animate, className, ...props }: ChartScatterIconProps) {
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
      className={`la-chart-scatter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <circle className="la-chart-scatter__a" cx="7.5" cy="16.5" r=".5" fill="currentColor" />
      <circle className="la-chart-scatter__b" cx="7.5" cy="7.5" r=".5" fill="currentColor" />
      <circle className="la-chart-scatter__c" cx="11.5" cy="11.5" r=".5" fill="currentColor" />
      <circle className="la-chart-scatter__d" cx="17.5" cy="14.5" r=".5" fill="currentColor" />
      <circle className="la-chart-scatter__e" cx="18.5" cy="5.5" r=".5" fill="currentColor" />
    </svg>
  )
}

export default ChartScatterIcon
