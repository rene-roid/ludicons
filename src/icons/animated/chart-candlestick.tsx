import type { SVGProps } from 'react'

export interface ChartCandlestickIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Live trading: the two candles' closes run against each other. The right one sells off, its body shrinking toward the
// open while its wick stretches to keep touching the day's high, as the left one climbs to a new high; then the market
// turns: the right one rips up past where it was, pushing its high, the left one collapses, and both ease to their close.
// Each body is a stand-in (fixed bottom, moving top, dash-length sides) and each upper wick a dashed stand-in whose two
// ends follow the high and the body top, all on the same stops and easings. As on a real chart, a candle is solid
// while its price falls and hollow while it rises.
const css = `
.la-chart-candlestick__fx-body, .la-chart-candlestick__fx-body-ink-l, .la-chart-candlestick__fx-body-ink-r, .la-chart-candlestick__fx-wick-l, .la-chart-candlestick__fx-wick-r { opacity: 0; }
.la-chart-candlestick:hover .la-chart-candlestick__real, .la-chart-candlestick.la-on .la-chart-candlestick__real { animation: la-chart-candlestick-off 1s both; }
.la-chart-candlestick:hover .la-chart-candlestick__fx-body, .la-chart-candlestick.la-on .la-chart-candlestick__fx-body { animation: la-chart-candlestick-on 1s both; }
.la-chart-candlestick:hover .la-chart-candlestick__fx-body-cap-l, .la-chart-candlestick.la-on .la-chart-candlestick__fx-body-cap-l { animation: la-chart-candlestick-cap-l 1s both; }
.la-chart-candlestick:hover .la-chart-candlestick__fx-body-side-l, .la-chart-candlestick.la-on .la-chart-candlestick__fx-body-side-l { animation: la-chart-candlestick-side-l 1s both; }
.la-chart-candlestick:hover .la-chart-candlestick__fx-wick-l, .la-chart-candlestick.la-on .la-chart-candlestick__fx-wick-l { animation: la-chart-candlestick-wick-l 1s both, la-chart-candlestick-on 1s both; }
.la-chart-candlestick:hover .la-chart-candlestick__fx-body-cap-r, .la-chart-candlestick.la-on .la-chart-candlestick__fx-body-cap-r { animation: la-chart-candlestick-cap-r 1s both; }
.la-chart-candlestick:hover .la-chart-candlestick__fx-body-side-r, .la-chart-candlestick.la-on .la-chart-candlestick__fx-body-side-r { animation: la-chart-candlestick-side-r 1s both; }
.la-chart-candlestick:hover .la-chart-candlestick__fx-wick-r, .la-chart-candlestick.la-on .la-chart-candlestick__fx-wick-r { animation: la-chart-candlestick-wick-r 1s both, la-chart-candlestick-on 1s both; }
.la-chart-candlestick:hover .la-chart-candlestick__fx-body-ink-l, .la-chart-candlestick.la-on .la-chart-candlestick__fx-body-ink-l { animation: la-chart-candlestick-ink-l 1s steps(1, end) both; }
.la-chart-candlestick:hover .la-chart-candlestick__fx-body-ink-r, .la-chart-candlestick.la-on .la-chart-candlestick__fx-body-ink-r { animation: la-chart-candlestick-ink-r 1s steps(1, end) both; }
@keyframes la-chart-candlestick-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-candlestick-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-candlestick-cap-l {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30% { transform: translateY(-4px); animation-timing-function: ease-in-out; }
  38% { transform: translateY(-4.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: translateY(2.5px); }
  62% { transform: translateY(2.5px); animation-timing-function: ease-in-out; }
  88% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chart-candlestick-side-l {
  0% { stroke-dasharray: 0.3077 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: 0.6154 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  38% { stroke-dasharray: 0.6385 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { stroke-dasharray: 0.1154 2; stroke-dashoffset: 0; }
  62% { stroke-dasharray: 0.1154 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  88% { stroke-dasharray: 0.3077 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.3077 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-candlestick-wick-l {
  0% { stroke-dasharray: 0.3077 2; stroke-dashoffset: -0.3077; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: 0.1538 2; stroke-dashoffset: -0.1538; animation-timing-function: ease-in-out; }
  38% { stroke-dasharray: 0.1538 2; stroke-dashoffset: -0.1308; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { stroke-dasharray: 0.5 2; stroke-dashoffset: -0.3077; }
  62% { stroke-dasharray: 0.5 2; stroke-dashoffset: -0.3077; animation-timing-function: ease-in-out; }
  88% { stroke-dasharray: 0.3077 2; stroke-dashoffset: -0.3077; }
  100% { stroke-dasharray: 0.3077 2; stroke-dashoffset: -0.3077; }
}
@keyframes la-chart-candlestick-cap-r {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30% { transform: translateY(4px); animation-timing-function: ease-in-out; }
  38% { transform: translateY(4.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: translateY(-1.5px); }
  62% { transform: translateY(-1.5px); animation-timing-function: ease-in-out; }
  88% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chart-candlestick-side-r {
  0% { stroke-dasharray: 0.5455 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: 0.1818 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  38% { stroke-dasharray: 0.1455 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { stroke-dasharray: 0.6818 2; stroke-dashoffset: 0; }
  62% { stroke-dasharray: 0.6818 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  88% { stroke-dasharray: 0.5455 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.5455 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-candlestick-wick-r {
  0% { stroke-dasharray: 0.1818 2; stroke-dashoffset: -0.1818; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: 0.5455 2; stroke-dashoffset: -0.1818; animation-timing-function: ease-in-out; }
  38% { stroke-dasharray: 0.5818 2; stroke-dashoffset: -0.1818; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { stroke-dasharray: 0.1364 2; stroke-dashoffset: -0.0909; }
  62% { stroke-dasharray: 0.1364 2; stroke-dashoffset: -0.0909; animation-timing-function: ease-in-out; }
  88% { stroke-dasharray: 0.1818 2; stroke-dashoffset: -0.1818; }
  100% { stroke-dasharray: 0.1818 2; stroke-dashoffset: -0.1818; }
}
@keyframes la-chart-candlestick-ink-l { 0% { opacity: 0; } 39% { opacity: 1; } 64%, 100% { opacity: 0; } }
@keyframes la-chart-candlestick-ink-r { 0% { opacity: 0; } 3% { opacity: 1; } 39%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .la-chart-candlestick .la-chart-candlestick__fx-body-ink-l, .la-chart-candlestick .la-chart-candlestick__fx-body-ink-r, .la-chart-candlestick .la-chart-candlestick__real, .la-chart-candlestick .la-chart-candlestick__fx-body, .la-chart-candlestick .la-chart-candlestick__fx-body-cap-l, .la-chart-candlestick .la-chart-candlestick__fx-body-side-l, .la-chart-candlestick .la-chart-candlestick__fx-wick-l, .la-chart-candlestick .la-chart-candlestick__fx-body-cap-r, .la-chart-candlestick .la-chart-candlestick__fx-body-side-r, .la-chart-candlestick .la-chart-candlestick__fx-wick-r { animation: none !important; } }
`

export function ChartCandlestickIcon({ size = 24, animate, className, ...props }: ChartCandlestickIconProps) {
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
      className={`la-chart-candlestick${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-chart-candlestick__real" d="M9 5v4" />
      <rect className="la-chart-candlestick__real" width="4" height="6" x="7" y="9" rx="1" />
      <path d="M9 15v2" />
      <path d="M17 13v3" />
      <path className="la-chart-candlestick__real" d="M17 3v2" />
      <rect className="la-chart-candlestick__real" width="4" height="8" x="15" y="5" rx="1" />
      <path className="la-chart-candlestick__fx-wick-l" pathLength={1} d="M9 1V14" />
      <g className="la-chart-candlestick__fx-body">
        <path d="M7 14a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1" className="la-chart-candlestick__fx-body-base" />
        <path className="la-chart-candlestick__fx-body-cap-l" d="M7 10a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1" />
        <path className="la-chart-candlestick__fx-body-side-l" pathLength={1} d="M7 14V1" />
        <path className="la-chart-candlestick__fx-body-side-l" pathLength={1} d="M11 14V1" />
        <g className="la-chart-candlestick__fx-body-ink-l">
          <path className="la-chart-candlestick__fx-body-side-l" pathLength={1} strokeWidth={3} d="M9 14V1" />
        </g>
      </g>
      <path className="la-chart-candlestick__fx-wick-r" pathLength={1} d="M17 1V12" />
      <g className="la-chart-candlestick__fx-body">
        <path d="M15 12a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1" className="la-chart-candlestick__fx-body-base" />
        <path className="la-chart-candlestick__fx-body-cap-r" d="M15 6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1" />
        <path className="la-chart-candlestick__fx-body-side-r" pathLength={1} d="M15 12V1" />
        <path className="la-chart-candlestick__fx-body-side-r" pathLength={1} d="M19 12V1" />
        <g className="la-chart-candlestick__fx-body-ink-r">
          <path className="la-chart-candlestick__fx-body-side-r" pathLength={1} strokeWidth={3} d="M17 12V1" />
        </g>
      </g>
    </svg>
  )
}

export default ChartCandlestickIcon
