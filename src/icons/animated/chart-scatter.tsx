import type { SVGProps } from 'react'

export interface ChartScatterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Finding the trend: the scattered points fall into line and a trend line is struck through them from the lowest to the highest;
// then it runs off the top and the points scatter back to their own values.
const css = `
.la-chart-scatter .la-chart-scatter__fx-trend { opacity: 0; }
.la-chart-scatter .la-chart-scatter__a { transform-box: fill-box; transform-origin: center; }
.la-chart-scatter .la-chart-scatter__b { transform-box: fill-box; transform-origin: center; }
.la-chart-scatter .la-chart-scatter__c { transform-box: fill-box; transform-origin: center; }
.la-chart-scatter .la-chart-scatter__d { transform-box: fill-box; transform-origin: center; }
.la-chart-scatter .la-chart-scatter__e { transform-box: fill-box; transform-origin: center; }
.la-chart-scatter:hover .la-chart-scatter__a, .la-chart-scatter.la-on .la-chart-scatter__a { animation: la-chart-scatter-find-a 1.2s both; }
.la-chart-scatter:hover .la-chart-scatter__b, .la-chart-scatter.la-on .la-chart-scatter__b { animation: la-chart-scatter-find-b 1.2s both; }
.la-chart-scatter:hover .la-chart-scatter__c, .la-chart-scatter.la-on .la-chart-scatter__c { animation: la-chart-scatter-find-c 1.2s both; }
.la-chart-scatter:hover .la-chart-scatter__d, .la-chart-scatter.la-on .la-chart-scatter__d { animation: la-chart-scatter-find-d 1.2s both; }
.la-chart-scatter:hover .la-chart-scatter__e, .la-chart-scatter.la-on .la-chart-scatter__e { animation: la-chart-scatter-find-e 1.2s both; }
.la-chart-scatter:hover .la-chart-scatter__fx-trend, .la-chart-scatter.la-on .la-chart-scatter__fx-trend { animation: la-chart-scatter-trend-on 1.2s both, la-chart-scatter-fit 1.2s both; }
@keyframes la-chart-scatter-find-a {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  22%, 68% { transform: translate(-0.5px, -0.6px) scale(1.1); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-chart-scatter-find-b {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  24%, 69.6% { transform: translate(2.65px, 5.8px) scale(1.1); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-chart-scatter-find-c {
  0%, 7% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  26%, 71.2% { transform: translate(1.8px, -0.8px) scale(1.1); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-chart-scatter-find-d {
  0%, 9% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  28%, 72.8% { transform: translate(-1.05px, -6.4px) scale(1.1); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-chart-scatter-find-e {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  30%, 74.4% { transform: translate(1.1px, 0px) scale(1.1); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-chart-scatter-trend-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29% { opacity: 1; animation-timing-function: steps(1, end); }
  75% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-chart-scatter-fit {
  0%, 29% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42%, 62% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75% { stroke-dasharray: 1.05 3; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 1.05 3; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-scatter .la-chart-scatter__a, .la-chart-scatter .la-chart-scatter__b, .la-chart-scatter .la-chart-scatter__c, .la-chart-scatter .la-chart-scatter__d, .la-chart-scatter .la-chart-scatter__e, .la-chart-scatter .la-chart-scatter__fx-trend { animation: none !important; } }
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
      <path className="la-chart-scatter__fx-trend" pathLength={1} d="M7 15.9 19.6 5.5" />
      <circle className="la-chart-scatter__a" cx="7.5" cy="16.5" r=".5" fill="currentColor" />
      <circle className="la-chart-scatter__b" cx="7.5" cy="7.5" r=".5" fill="currentColor" />
      <circle className="la-chart-scatter__c" cx="11.5" cy="11.5" r=".5" fill="currentColor" />
      <circle className="la-chart-scatter__d" cx="17.5" cy="14.5" r=".5" fill="currentColor" />
      <circle className="la-chart-scatter__e" cx="18.5" cy="5.5" r=".5" fill="currentColor" />
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
    </svg>
  )
}

export default ChartScatterIcon
