import type { SVGProps } from 'react'

export interface ChartCandlestickIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Live trading: the newer candle's body is sold down its wick, holds, then is shoved up to the very top of it and
// eases back; the wicks above and below it shorten and lengthen so they always touch it, like a bead on a wire.
// The two wicks are dashed stand-ins pinned at their tips (the day's high and low), on the body's stops and easings.
const css = `
.la-chart-candlestick__fx-top, .la-chart-candlestick__fx-bottom { opacity: 0; }
.la-chart-candlestick:hover .la-chart-candlestick__real, .la-chart-candlestick.la-on .la-chart-candlestick__real { animation: la-chart-candlestick-off 1s both; }
.la-chart-candlestick:hover .la-chart-candlestick__body, .la-chart-candlestick.la-on .la-chart-candlestick__body { animation: la-chart-candlestick-trade 1s both; }
.la-chart-candlestick:hover .la-chart-candlestick__fx-top, .la-chart-candlestick.la-on .la-chart-candlestick__fx-top { animation: la-chart-candlestick-top 1s both, la-chart-candlestick-on 1s both; }
.la-chart-candlestick:hover .la-chart-candlestick__fx-bottom, .la-chart-candlestick.la-on .la-chart-candlestick__fx-bottom { animation: la-chart-candlestick-bottom 1s both, la-chart-candlestick-on 1s both; }
@keyframes la-chart-candlestick-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-candlestick-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-candlestick-trade {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26% { transform: translateY(2.5px); }
  34% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { transform: translateY(-2px); }
  58% { transform: translateY(-2px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-chart-candlestick-top {
  0% { stroke-dasharray: .2222 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  26% { stroke-dasharray: .5 2; stroke-dashoffset: 0; }
  34% { stroke-dasharray: .5 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { stroke-dasharray: 0 2; stroke-dashoffset: 0; }
  58% { stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  84%, 100% { stroke-dasharray: .2222 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-candlestick-bottom {
  0% { stroke-dasharray: .25 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  26% { stroke-dasharray: .0417 2; stroke-dashoffset: 0; }
  34% { stroke-dasharray: .0417 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { stroke-dasharray: .4167 2; stroke-dashoffset: 0; }
  58% { stroke-dasharray: .4167 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  84%, 100% { stroke-dasharray: .25 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-candlestick .la-chart-candlestick__real, .la-chart-candlestick .la-chart-candlestick__body, .la-chart-candlestick .la-chart-candlestick__fx-top, .la-chart-candlestick .la-chart-candlestick__fx-bottom { animation: none !important; } }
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
      <path className="la-chart-candlestick__real" d="M17 3v2" />
      <path className="la-chart-candlestick__real" d="M17 13v3" />
      <path className="la-chart-candlestick__fx-top" pathLength={1} d="M17 3V12" />
      <path className="la-chart-candlestick__fx-bottom" pathLength={1} d="M17 16V4" />
      <rect className="la-chart-candlestick__body" width="4" height="8" x="15" y="5" rx="1" />
    </svg>
  )
}

export default ChartCandlestickIcon
