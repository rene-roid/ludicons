import type { SVGProps } from 'react'

export interface ChartCandlestickIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Live trading: the newer candle's close sells off, its body shrinking down toward the open while the wick above
// stretches to keep touching the day's high; it sinks a hair more, then rips up past where it was, pushing the
// wick's tip to a new high, and eases back to its close.
// The body is a stand-in (fixed bottom, moving top, dash-length sides) and the upper wick a dashed stand-in whose
// two ends follow the high and the body top, all on the same stops and easings.
const css = `
.la-chart-candlestick__fx-body, .la-chart-candlestick__fx-wick { opacity: 0; }
.la-chart-candlestick:hover .la-chart-candlestick__real, .la-chart-candlestick.la-on .la-chart-candlestick__real { animation: la-chart-candlestick-off 1s both; }
.la-chart-candlestick:hover .la-chart-candlestick__fx-body, .la-chart-candlestick.la-on .la-chart-candlestick__fx-body { animation: la-chart-candlestick-on 1s both; }
.la-chart-candlestick:hover .la-chart-candlestick__fx-body-cap, .la-chart-candlestick.la-on .la-chart-candlestick__fx-body-cap { animation: la-chart-candlestick-cap 1s both; }
.la-chart-candlestick:hover .la-chart-candlestick__fx-body-side, .la-chart-candlestick.la-on .la-chart-candlestick__fx-body-side { animation: la-chart-candlestick-side 1s both; }
.la-chart-candlestick:hover .la-chart-candlestick__fx-wick, .la-chart-candlestick.la-on .la-chart-candlestick__fx-wick { animation: la-chart-candlestick-wick 1s both, la-chart-candlestick-on 1s both; }
@keyframes la-chart-candlestick-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-candlestick-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-candlestick-cap {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30% { transform: translateY(4px); animation-timing-function: ease-in-out; }
  38% { transform: translateY(4.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: translateY(-1.5px); }
  58% { transform: translateY(-1.5px); animation-timing-function: ease-in-out; }
  84% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chart-candlestick-side {
  0% { stroke-dasharray: .5455 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: .1818 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  38% { stroke-dasharray: .1455 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { stroke-dasharray: .6818 2; stroke-dashoffset: 0; }
  58% { stroke-dasharray: .6818 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  84% { stroke-dasharray: .5455 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: .5455 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-candlestick-wick {
  0% { stroke-dasharray: .1818 2; stroke-dashoffset: -.1818; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: .5455 2; stroke-dashoffset: -.1818; animation-timing-function: ease-in-out; }
  38% { stroke-dasharray: .5818 2; stroke-dashoffset: -.1818; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { stroke-dasharray: .1364 2; stroke-dashoffset: -.0909; }
  58% { stroke-dasharray: .1364 2; stroke-dashoffset: -.0909; animation-timing-function: ease-in-out; }
  84% { stroke-dasharray: .1818 2; stroke-dashoffset: -.1818; }
  100% { stroke-dasharray: .1818 2; stroke-dashoffset: -.1818; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-candlestick .la-chart-candlestick__real, .la-chart-candlestick .la-chart-candlestick__fx-body, .la-chart-candlestick .la-chart-candlestick__fx-body-cap, .la-chart-candlestick .la-chart-candlestick__fx-body-side, .la-chart-candlestick .la-chart-candlestick__fx-wick { animation: none !important; } }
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
      <path d="M9 5v4" />
      <rect width="4" height="6" x="7" y="9" rx="1" />
      <path d="M9 15v2" />
      <path d="M17 13v3" />
      <path className="la-chart-candlestick__real" d="M17 3v2" />
      <rect className="la-chart-candlestick__real" width="4" height="8" x="15" y="5" rx="1" />
      <path className="la-chart-candlestick__fx-wick" pathLength={1} d="M17 1V12" />
      <g className="la-chart-candlestick__fx-body">
        <path className="la-chart-candlestick__fx-body-base" d="M15 12a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1" />
        <path className="la-chart-candlestick__fx-body-cap" d="M15 6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1" />
        <path className="la-chart-candlestick__fx-body-side" pathLength={1} d="M15 12V1" />
        <path className="la-chart-candlestick__fx-body-side" pathLength={1} d="M19 12V1" />
      </g>
    </svg>
  )
}

export default ChartCandlestickIcon
