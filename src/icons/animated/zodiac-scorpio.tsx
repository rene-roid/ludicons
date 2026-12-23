import type { SVGProps } from 'react'

export interface ZodiacScorpioIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The scorpion stings: its tail rears up high with the stinger cocked, holds, and stabs down and forward; then it
// draws back to rest. The tail is an __fx stand-in cut from the body's last leg: its stem shortens as the stinger rises.
const css = `
.la-zodiac-scorpio .la-zodiac-scorpio__sting { transform-box: view-box; transform-origin: 15px 15px; }
.la-zodiac-scorpio .la-zodiac-scorpio__fx-body, .la-zodiac-scorpio .la-zodiac-scorpio__fx-stem, .la-zodiac-scorpio .la-zodiac-scorpio__fx-tail { opacity: 0; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__still, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__still { animation: la-zodiac-scorpio-hide 1000ms steps(1, end) both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-body, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-body { animation: la-zodiac-scorpio-show 1000ms steps(1, end) both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-tail, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-tail { animation: la-zodiac-scorpio-show 1000ms steps(1, end) both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__fx-stem, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__fx-stem { animation: la-zodiac-scorpio-stem 1000ms linear both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__rear, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__rear { animation: la-zodiac-scorpio-rear 1000ms linear both; }
.la-zodiac-scorpio:hover .la-zodiac-scorpio__sting, .la-zodiac-scorpio.la-on .la-zodiac-scorpio__sting { animation: la-zodiac-scorpio-sting 1000ms linear both; }
@keyframes la-zodiac-scorpio-hide {
  0% { opacity: 1; }
  0.5% { opacity: 0; }
  99%, 100% { opacity: 1; }
}
@keyframes la-zodiac-scorpio-show {
  0% { opacity: 0; }
  0.5% { opacity: 1; }
  99%, 100% { opacity: 0; }
}
@keyframes la-zodiac-scorpio-stem {
  0.5% { opacity: 1; stroke-dasharray: 9.5 40; animation-timing-function: cubic-bezier(.4,0,.3,1); }
  31% { opacity: 1; stroke-dasharray: 2.1 40; animation-timing-function: ease-in-out; }
  42% { opacity: 1; stroke-dasharray: 1.7 40; animation-timing-function: cubic-bezier(.6,0,1,.6); }
  52% { opacity: 1; stroke-dasharray: 10.1 40; animation-timing-function: linear; }
  64% { opacity: 1; stroke-dasharray: 10.1 40; animation-timing-function: cubic-bezier(.4,0,.2,1); }
  93%, 98.5% { opacity: 1; stroke-dasharray: 9.5 40; }
  100% { opacity: 0; stroke-dasharray: 9.5 40; }
}
@keyframes la-zodiac-scorpio-rear {
  0% { transform: none; animation-timing-function: cubic-bezier(.4,0,.3,1); }
  31% { transform: translateY(-7.4px); animation-timing-function: ease-in-out; }
  42% { transform: translateY(-7.8px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  52% { transform: translateY(0.6px); animation-timing-function: linear; }
  64% { transform: translateY(0.6px); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  93%, 100% { transform: none; }
}
@keyframes la-zodiac-scorpio-sting {
  0% { transform: none; animation-timing-function: cubic-bezier(.4,0,.3,1); }
  31% { transform: rotate(-52deg); animation-timing-function: ease-in-out; }
  42% { transform: rotate(-58deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  52% { transform: rotate(8deg); animation-timing-function: linear; }
  64% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  93%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-scorpio .la-zodiac-scorpio__still, .la-zodiac-scorpio .la-zodiac-scorpio__fx-body, .la-zodiac-scorpio .la-zodiac-scorpio__fx-tail, .la-zodiac-scorpio .la-zodiac-scorpio__fx-stem, .la-zodiac-scorpio .la-zodiac-scorpio__rear, .la-zodiac-scorpio .la-zodiac-scorpio__sting { animation: none !important; } }
`

export function ZodiacScorpioIcon({ size = 24, animate, className, ...props }: ZodiacScorpioIconProps) {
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
      className={`la-zodiac-scorpio${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-zodiac-scorpio__still" d="M10 19V5.5a1 1 0 0 1 5 0V17a2 2 0 0 0 2 2h5l-3-3" />
      <path className="la-zodiac-scorpio__fx-body" d="M10 19V5.5a1 1 0 0 1 5 0" />
      <path className="la-zodiac-scorpio__fx-stem" d="M15 5.5V17" />
      <g className="la-zodiac-scorpio__rear">
        <g className="la-zodiac-scorpio__sting">
          <path className="la-zodiac-scorpio__fx-tail" d="M15 15V17a2 2 0 0 0 2 2h5l-3-3" />
          <path d="m22 19-3 3" />
        </g>
      </g>
      <path d="M5 19V5.5a1 1 0 0 1 5 0" />
      <path d="M5 5.5A2.5 2.5 0 0 0 2.5 3" />
    </svg>
  )
}

export default ZodiacScorpioIcon
