import type { SVGProps } from 'react'

export interface PersonHeightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// How tall? He sinks into a squat and the scale runs down with him, mark by mark; then he stretches up to full height
// and the marks shoot out one above another beside him, the top one reaching right over to his head to take the reading.
// Lucide draws both arms (and both legs) as one path, so while it moves they are swapped for exact stand-ins split at the
// shoulder, elbows, hip and knees; the originals come back on the last frame. The feet stay planted.
const css = `
.la-person-height .la-person-height__fx-limb { opacity: 0; }
.la-person-height .la-person-height__body { transform-box: view-box; transform-origin: 8px 21px; }
.la-person-height .la-person-height__leg-r { transform-box: view-box; transform-origin: 8px 14px; }
.la-person-height .la-person-height__shin-r { transform-box: view-box; transform-origin: 9.706px 17.364px; }
.la-person-height .la-person-height__arm-r { transform-box: view-box; transform-origin: 8px 8px; }
.la-person-height .la-person-height__hand-r { transform-box: view-box; transform-origin: 11.469px 10.5px; }
.la-person-height .la-person-height__leg-l { transform-box: view-box; transform-origin: 8px 14px; }
.la-person-height .la-person-height__shin-l { transform-box: view-box; transform-origin: 6.294px 17.364px; }
.la-person-height .la-person-height__arm-l { transform-box: view-box; transform-origin: 8px 8px; }
.la-person-height .la-person-height__hand-l { transform-box: view-box; transform-origin: 4.531px 10.5px; }
.la-person-height:hover .la-person-height__fx-limb, .la-person-height.la-on .la-person-height__fx-limb { animation: la-person-height-show 1.2s both; }
.la-person-height:hover .la-person-height__joined, .la-person-height.la-on .la-person-height__joined { animation: la-person-height-hide 1.2s both; }
.la-person-height:hover .la-person-height__body, .la-person-height.la-on .la-person-height__body { animation: la-person-height-body 1.2s linear both; }
.la-person-height:hover .la-person-height__leg-r, .la-person-height.la-on .la-person-height__leg-r { animation: la-person-height-leg-r 1.2s linear both; }
.la-person-height:hover .la-person-height__shin-r, .la-person-height.la-on .la-person-height__shin-r { animation: la-person-height-shin-r 1.2s linear both; }
.la-person-height:hover .la-person-height__arm-r, .la-person-height.la-on .la-person-height__arm-r { animation: la-person-height-arm-r 1.2s linear both; }
.la-person-height:hover .la-person-height__hand-r, .la-person-height.la-on .la-person-height__hand-r { animation: la-person-height-hand-r 1.2s linear both; }
.la-person-height:hover .la-person-height__leg-l, .la-person-height.la-on .la-person-height__leg-l { animation: la-person-height-leg-l 1.2s linear both; }
.la-person-height:hover .la-person-height__shin-l, .la-person-height.la-on .la-person-height__shin-l { animation: la-person-height-shin-l 1.2s linear both; }
.la-person-height:hover .la-person-height__arm-l, .la-person-height.la-on .la-person-height__arm-l { animation: la-person-height-arm-l 1.2s linear both; }
.la-person-height:hover .la-person-height__hand-l, .la-person-height.la-on .la-person-height__hand-l { animation: la-person-height-hand-l 1.2s linear both; }
.la-person-height:hover .la-person-height__tick-1, .la-person-height.la-on .la-person-height__tick-1 { animation: la-person-height-tick-1 1.2s both; }
.la-person-height:hover .la-person-height__tick-2, .la-person-height.la-on .la-person-height__tick-2 { animation: la-person-height-tick-2 1.2s both; }
.la-person-height:hover .la-person-height__tick-3, .la-person-height.la-on .la-person-height__tick-3 { animation: la-person-height-tick-3 1.2s both; }
.la-person-height:hover .la-person-height__tick-4, .la-person-height.la-on .la-person-height__tick-4 { animation: la-person-height-tick-4 1.2s both; }
.la-person-height:hover .la-person-height__tick-5, .la-person-height.la-on .la-person-height__tick-5 { animation: la-person-height-tick-5 1.2s both; }
@keyframes la-person-height-show { 0% { opacity: 0; animation-timing-function: steps(1, end); } .5% { opacity: 1; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 0; } }
@keyframes la-person-height-hide { 0% { opacity: 1; animation-timing-function: steps(1, end); } .5% { opacity: 0; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 1; } }
@keyframes la-person-height-body {
  0% { transform: none; }
  2.5% { transform: translate(0px, .1px); }
  5% { transform: translate(0px, .39px); }
  7.5% { transform: translate(0px, .81px); }
  17.5% { transform: translate(0px, 3px); }
  20% { transform: translate(0px, 3.46px); }
  22.5% { transform: translate(0px, 3.8px); }
  25% { transform: translate(0px, 3.98px); }
  27.5% { transform: translate(0px, 4px); }
  37.5% { transform: translate(0px, 3.99px); }
  42.5% { transform: translate(0px, 3.74px); }
  50% { transform: translate(0px, 2.96px); }
  65% { transform: translate(0px, .91px); }
  72.5% { transform: translate(0px, .19px); }
  77.5% { transform: translate(0px, 0px); }
  100% { transform: none; }
}
@keyframes la-person-height-leg-r {
  0% { transform: none; }
  2.5% { transform: rotate(-6.5deg); }
  15% { transform: rotate(-51.7deg); }
  20% { transform: rotate(-66.8deg); }
  22.5% { transform: rotate(-72.2deg); }
  25% { transform: rotate(-75deg); }
  27.5% { transform: rotate(-75.3deg); }
  37.5% { transform: rotate(-75.1deg); }
  40% { transform: rotate(-73.7deg); }
  45% { transform: rotate(-67.9deg); }
  52.5% { transform: rotate(-54.3deg); }
  75% { transform: rotate(-4.3deg); }
  77.5% { transform: rotate(-.2deg); }
  100% { transform: none; }
}
@keyframes la-person-height-shin-r {
  0% { transform: none; }
  2.5% { transform: rotate(12.3deg); }
  7.5% { transform: rotate(43.9deg); }
  10% { transform: rotate(58.1deg); }
  12.5% { transform: rotate(70.7deg); }
  15% { transform: rotate(81.7deg); }
  17.5% { transform: rotate(90.8deg); }
  20% { transform: rotate(97.8deg); }
  22.5% { transform: rotate(102.6deg); }
  25% { transform: rotate(104.9deg); }
  27.5% { transform: rotate(105.2deg); }
  37.5% { transform: rotate(105deg); }
  40% { transform: rotate(103.8deg); }
  45% { transform: rotate(98.8deg); }
  50% { transform: rotate(90.3deg); }
  55% { transform: rotate(78.5deg); }
  60% { transform: rotate(64deg); }
  67.5% { transform: rotate(37.9deg); }
  75% { transform: rotate(8.1deg); }
  77.5% { transform: rotate(.4deg); }
  100% { transform: none; }
}
@keyframes la-person-height-arm-r {
  0% { transform: none; }
  2.5% { transform: rotate(-2.2deg); }
  5% { transform: rotate(-7.2deg); }
  15% { transform: rotate(-33.2deg); }
  20% { transform: rotate(-43.5deg); }
  22.5% { transform: rotate(-46.8deg); }
  25% { transform: rotate(-48.6deg); }
  27.5% { transform: rotate(-48.7deg); }
  37.5% { transform: rotate(-48.6deg); }
  45% { transform: rotate(-44.2deg); }
  52.5% { transform: rotate(-35.1deg); }
  70% { transform: rotate(-7.1deg); }
  75% { transform: rotate(-1.3deg); }
  77.5% { transform: rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-person-height-hand-r {
  0% { transform: none; }
  2.5% { transform: rotate(3.9deg); }
  10% { transform: rotate(30deg); }
  12.5% { transform: rotate(37.2deg); }
  15% { transform: rotate(42.7deg); }
  17.5% { transform: rotate(46.6deg); }
  20% { transform: rotate(49.1deg); }
  27.5% { transform: rotate(50.9deg); }
  42.5% { transform: rotate(50.2deg); }
  47.5% { transform: rotate(48.1deg); }
  52.5% { transform: rotate(44.1deg); }
  60% { transform: rotate(33.5deg); }
  72.5% { transform: rotate(6.7deg); }
  75% { transform: rotate(2.3deg); }
  77.5% { transform: rotate(.1deg); }
  100% { transform: none; }
}
@keyframes la-person-height-leg-l {
  0% { transform: none; }
  2.5% { transform: rotate(6.5deg); }
  15% { transform: rotate(51.7deg); }
  20% { transform: rotate(66.8deg); }
  22.5% { transform: rotate(72.2deg); }
  25% { transform: rotate(75deg); }
  27.5% { transform: rotate(75.3deg); }
  37.5% { transform: rotate(75.1deg); }
  40% { transform: rotate(73.7deg); }
  45% { transform: rotate(67.9deg); }
  52.5% { transform: rotate(54.3deg); }
  75% { transform: rotate(4.3deg); }
  77.5% { transform: rotate(.2deg); }
  100% { transform: none; }
}
@keyframes la-person-height-shin-l {
  0% { transform: none; }
  2.5% { transform: rotate(-12.3deg); }
  7.5% { transform: rotate(-43.9deg); }
  10% { transform: rotate(-58.1deg); }
  12.5% { transform: rotate(-70.7deg); }
  15% { transform: rotate(-81.7deg); }
  17.5% { transform: rotate(-90.8deg); }
  20% { transform: rotate(-97.8deg); }
  22.5% { transform: rotate(-102.6deg); }
  25% { transform: rotate(-104.9deg); }
  27.5% { transform: rotate(-105.2deg); }
  37.5% { transform: rotate(-105deg); }
  40% { transform: rotate(-103.8deg); }
  45% { transform: rotate(-98.8deg); }
  50% { transform: rotate(-90.3deg); }
  55% { transform: rotate(-78.5deg); }
  60% { transform: rotate(-64deg); }
  67.5% { transform: rotate(-37.9deg); }
  75% { transform: rotate(-8.1deg); }
  77.5% { transform: rotate(-.4deg); }
  100% { transform: none; }
}
@keyframes la-person-height-arm-l {
  0% { transform: none; }
  2.5% { transform: rotate(2.2deg); }
  5% { transform: rotate(7.2deg); }
  15% { transform: rotate(33.2deg); }
  20% { transform: rotate(43.5deg); }
  22.5% { transform: rotate(46.8deg); }
  25% { transform: rotate(48.6deg); }
  27.5% { transform: rotate(48.7deg); }
  37.5% { transform: rotate(48.6deg); }
  45% { transform: rotate(44.2deg); }
  52.5% { transform: rotate(35.1deg); }
  70% { transform: rotate(7.1deg); }
  75% { transform: rotate(1.3deg); }
  77.5% { transform: rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-person-height-hand-l {
  0% { transform: none; }
  2.5% { transform: rotate(-3.9deg); }
  10% { transform: rotate(-30deg); }
  12.5% { transform: rotate(-37.2deg); }
  15% { transform: rotate(-42.7deg); }
  17.5% { transform: rotate(-46.6deg); }
  20% { transform: rotate(-49.1deg); }
  27.5% { transform: rotate(-50.9deg); }
  42.5% { transform: rotate(-50.2deg); }
  47.5% { transform: rotate(-48.1deg); }
  52.5% { transform: rotate(-44.1deg); }
  60% { transform: rotate(-33.5deg); }
  72.5% { transform: rotate(-6.7deg); }
  75% { transform: rotate(-2.3deg); }
  77.5% { transform: rotate(-.1deg); }
  100% { transform: none; }
}
@keyframes la-person-height-tick-1 {
  0%, 19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  26% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; transform: none; animation-timing-function: steps(1, end); }
  26.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; transform: none; animation-timing-function: steps(1, end); }
  37% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-person-height-tick-2 {
  0%, 15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; transform: none; animation-timing-function: steps(1, end); }
  22.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; transform: none; animation-timing-function: steps(1, end); }
  45.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.5%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-person-height-tick-3 {
  0%, 11% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; transform: none; animation-timing-function: steps(1, end); }
  18.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; transform: none; animation-timing-function: steps(1, end); }
  54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-person-height-tick-4 {
  0%, 7% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; transform: none; animation-timing-function: steps(1, end); }
  14.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; transform: none; animation-timing-function: steps(1, end); }
  62.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.5%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-person-height-tick-5 {
  0%, 3% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  10% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; transform: none; animation-timing-function: steps(1, end); }
  10.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; transform: none; animation-timing-function: steps(1, end); }
  71% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78%, 84% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translateX(-3px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  96%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-height .la-person-height__fx-limb, .la-person-height .la-person-height__joined, .la-person-height .la-person-height__body, .la-person-height .la-person-height__leg-r, .la-person-height .la-person-height__shin-r, .la-person-height .la-person-height__arm-r, .la-person-height .la-person-height__hand-r, .la-person-height .la-person-height__leg-l, .la-person-height .la-person-height__shin-l, .la-person-height .la-person-height__arm-l, .la-person-height .la-person-height__hand-l, .la-person-height .la-person-height__tick-1, .la-person-height .la-person-height__tick-2, .la-person-height .la-person-height__tick-3, .la-person-height .la-person-height__tick-4, .la-person-height .la-person-height__tick-5 { animation: none !important; } }
`

export function PersonHeightIcon({ size = 24, animate, className, ...props }: PersonHeightIconProps) {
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
      className={`la-person-height${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-person-height__tick-1" pathLength={1} d="M21 20h-4" />
      <path className="la-person-height__tick-2" pathLength={1} d="M21 16h-2" />
      <path className="la-person-height__tick-3" pathLength={1} d="M21 12h-4" />
      <path className="la-person-height__tick-4" pathLength={1} d="M21 8h-2" />
      <path className="la-person-height__tick-5" pathLength={1} d="M21 4h-4" />
      <g className="la-person-height__body">
        <path d="M8 8v6" />
        <circle cx="8" cy="4" r="1" fill="currentColor" />
        <path className="la-person-height__joined" d="m11 21-.578-1.734A26.6 26.6 0 0 0 8 14a26.6 26.6 0 0 0-2.422 5.266L5 21" />
        <path className="la-person-height__joined" d="M3 13s2.415-5 5-5 5 5 5 5" />
        <g className="la-person-height__leg-r">
          <path className="la-person-height__fx-limb" d="M9.706 17.364A26.6 26.6 0 0 0 8 14" />
          <g className="la-person-height__shin-r"><path className="la-person-height__fx-limb" d="M11 21L10.422 19.266A26.6 26.6 0 0 0 9.706 17.364" /></g>
        </g>
        <g className="la-person-height__leg-l">
          <path className="la-person-height__fx-limb" d="M8 14A26.6 26.6 0 0 0 6.294 17.364" />
          <g className="la-person-height__shin-l"><path className="la-person-height__fx-limb" d="M6.294 17.364A26.6 26.6 0 0 0 5.578 19.266L5 21" /></g>
        </g>
        <g className="la-person-height__arm-r">
          <path className="la-person-height__fx-limb" d="M8 8C9.293 8 10.543 9.25 11.469 10.5" />
          <g className="la-person-height__hand-r"><path className="la-person-height__fx-limb" d="M11.469 10.5C12.396 11.75 13 13 13 13" /></g>
        </g>
        <g className="la-person-height__arm-l">
          <path className="la-person-height__fx-limb" d="M4.531 10.5C5.458 9.25 6.708 8 8 8" />
          <g className="la-person-height__hand-l"><path className="la-person-height__fx-limb" d="M3 13C3 13 3.604 11.75 4.531 10.5" /></g>
        </g>
      </g>
    </svg>
  )
}

export default PersonHeightIcon
