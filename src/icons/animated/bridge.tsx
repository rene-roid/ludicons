import type { SVGProps } from 'react'

export interface BridgeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A heavy load crosses: a dip runs along the road from one tower to the other, as if something heavy were rolling
// over it; the road bends down into a V up to 3 units deep under the load (__fx halves hinged at the towers and
// stretched along their length stand in for the one-path road, butt-ended and joined by a round knot so the bend
// stays clean) and each hanger stretches down with the road as the load passes under it, then the road lies flat
// again at the far tower.
const css = `
.la-bridge__fx-stub, .la-bridge__fx-knot { opacity: 0; }
.la-bridge__fx-left, .la-bridge__fx-right { stroke-linecap: butt; }
.la-bridge__fx-left { transform-box: view-box; transform-origin: 6px 16px; opacity: 0; }
.la-bridge__fx-right { transform-box: view-box; transform-origin: 18px 16px; opacity: 0; }
.la-bridge__h1, .la-bridge__h2 { transform-box: view-box; }
.la-bridge__h1 { transform-origin: 10px 9.728px; }
.la-bridge__h2 { transform-origin: 14px 9.728px; }
.la-bridge:hover .la-bridge__deck, .la-bridge.la-on .la-bridge__deck { animation: la-bridge-hide 1.15s steps(1, end) both; }
.la-bridge:hover .la-bridge__fx-stub, .la-bridge.la-on .la-bridge__fx-stub { animation: la-bridge-show 1.15s steps(1, end) both; }
.la-bridge:hover .la-bridge__fx-left, .la-bridge.la-on .la-bridge__fx-left { animation: la-bridge-show 1.15s steps(1, end) both, la-bridge-left 1.15s both; }
.la-bridge:hover .la-bridge__fx-right, .la-bridge.la-on .la-bridge__fx-right { animation: la-bridge-show 1.15s steps(1, end) both, la-bridge-right 1.15s both; }
.la-bridge:hover .la-bridge__fx-knot, .la-bridge.la-on .la-bridge__fx-knot { animation: la-bridge-show 1.15s steps(1, end) both, la-bridge-knot 1.15s both; }
.la-bridge:hover .la-bridge__h1, .la-bridge.la-on .la-bridge__h1 { animation: la-bridge-h1 1.15s both; }
.la-bridge:hover .la-bridge__h2, .la-bridge.la-on .la-bridge__h2 { animation: la-bridge-h2 1.15s both; }
@keyframes la-bridge-hide {
  0%, 8% { opacity: 1; }
  8.5%, 80% { opacity: 0; }
  80.5%, 100% { opacity: 1; }
}
@keyframes la-bridge-show {
  0%, 8% { opacity: 0; }
  8.5%, 80% { opacity: 1; }
  80.5%, 100% { opacity: 0; }
}
@keyframes la-bridge-left {
  8% { transform: rotate(15.5deg) scaleX(0.083); animation-timing-function: linear; }
  12% { transform: rotate(22.375deg) scaleX(0.197); animation-timing-function: linear; }
  16% { transform: rotate(26.531deg) scaleX(0.318); animation-timing-function: linear; }
  20% { transform: rotate(29.141deg) scaleX(0.443); animation-timing-function: linear; }
  24% { transform: rotate(30.631deg) scaleX(0.568); animation-timing-function: linear; }
  28% { transform: rotate(31.219deg) scaleX(0.691); animation-timing-function: linear; }
  32% { transform: rotate(31.032deg) scaleX(0.809); animation-timing-function: linear; }
  36% { transform: rotate(30.153deg) scaleX(0.92); animation-timing-function: linear; }
  40% { transform: rotate(28.644deg) scaleX(1.023); animation-timing-function: linear; }
  44% { transform: rotate(26.565deg) scaleX(1.118); animation-timing-function: linear; }
  48% { transform: rotate(23.984deg) scaleX(1.206); animation-timing-function: linear; }
  52% { transform: rotate(20.992deg) scaleX(1.29); animation-timing-function: linear; }
  56% { transform: rotate(17.705deg) scaleX(1.372); animation-timing-function: linear; }
  60% { transform: rotate(14.267deg) scaleX(1.454); animation-timing-function: linear; }
  64% { transform: rotate(10.845deg) scaleX(1.539); animation-timing-function: linear; }
  68% { transform: rotate(7.611deg) scaleX(1.628); animation-timing-function: linear; }
  72% { transform: rotate(4.732deg) scaleX(1.721); animation-timing-function: linear; }
  76% { transform: rotate(2.363deg) scaleX(1.819); animation-timing-function: linear; }
  80% { transform: rotate(0.662deg) scaleX(1.92); animation-timing-function: linear; }
}
@keyframes la-bridge-right {
  8% { transform: rotate(-0.662deg) scaleX(1.92); animation-timing-function: linear; }
  12% { transform: rotate(-2.363deg) scaleX(1.819); animation-timing-function: linear; }
  16% { transform: rotate(-4.732deg) scaleX(1.721); animation-timing-function: linear; }
  20% { transform: rotate(-7.611deg) scaleX(1.628); animation-timing-function: linear; }
  24% { transform: rotate(-10.845deg) scaleX(1.539); animation-timing-function: linear; }
  28% { transform: rotate(-14.267deg) scaleX(1.454); animation-timing-function: linear; }
  32% { transform: rotate(-17.705deg) scaleX(1.372); animation-timing-function: linear; }
  36% { transform: rotate(-20.992deg) scaleX(1.29); animation-timing-function: linear; }
  40% { transform: rotate(-23.984deg) scaleX(1.206); animation-timing-function: linear; }
  44% { transform: rotate(-26.565deg) scaleX(1.118); animation-timing-function: linear; }
  48% { transform: rotate(-28.644deg) scaleX(1.023); animation-timing-function: linear; }
  52% { transform: rotate(-30.153deg) scaleX(0.92); animation-timing-function: linear; }
  56% { transform: rotate(-31.032deg) scaleX(0.809); animation-timing-function: linear; }
  60% { transform: rotate(-31.219deg) scaleX(0.691); animation-timing-function: linear; }
  64% { transform: rotate(-30.631deg) scaleX(0.568); animation-timing-function: linear; }
  68% { transform: rotate(-29.141deg) scaleX(0.443); animation-timing-function: linear; }
  72% { transform: rotate(-26.531deg) scaleX(0.318); animation-timing-function: linear; }
  76% { transform: rotate(-22.375deg) scaleX(0.197); animation-timing-function: linear; }
  80% { transform: rotate(-15.5deg) scaleX(0.083); animation-timing-function: linear; }
}
@keyframes la-bridge-h1 {
  8% { transform: scaleY(1.015); animation-timing-function: linear; }
  12% { transform: scaleY(1.053); animation-timing-function: linear; }
  16% { transform: scaleY(1.106); animation-timing-function: linear; }
  20% { transform: scaleY(1.17); animation-timing-function: linear; }
  24% { transform: scaleY(1.244); animation-timing-function: linear; }
  28% { transform: scaleY(1.324); animation-timing-function: linear; }
  32% { transform: scaleY(1.384); animation-timing-function: linear; }
  36% { transform: scaleY(1.37); animation-timing-function: linear; }
  40% { transform: scaleY(1.348); animation-timing-function: linear; }
  44% { transform: scaleY(1.319); animation-timing-function: linear; }
  48% { transform: scaleY(1.284); animation-timing-function: linear; }
  52% { transform: scaleY(1.245); animation-timing-function: linear; }
  56% { transform: scaleY(1.204); animation-timing-function: linear; }
  60% { transform: scaleY(1.162); animation-timing-function: linear; }
  64% { transform: scaleY(1.122); animation-timing-function: linear; }
  68% { transform: scaleY(1.085); animation-timing-function: linear; }
  72% { transform: scaleY(1.053); animation-timing-function: linear; }
  76% { transform: scaleY(1.026); animation-timing-function: linear; }
  80% { transform: scaleY(1.007); animation-timing-function: linear; }
}
@keyframes la-bridge-h2 {
  8% { transform: scaleY(1.007); animation-timing-function: linear; }
  12% { transform: scaleY(1.026); animation-timing-function: linear; }
  16% { transform: scaleY(1.053); animation-timing-function: linear; }
  20% { transform: scaleY(1.085); animation-timing-function: linear; }
  24% { transform: scaleY(1.122); animation-timing-function: linear; }
  28% { transform: scaleY(1.162); animation-timing-function: linear; }
  32% { transform: scaleY(1.204); animation-timing-function: linear; }
  36% { transform: scaleY(1.245); animation-timing-function: linear; }
  40% { transform: scaleY(1.284); animation-timing-function: linear; }
  44% { transform: scaleY(1.319); animation-timing-function: linear; }
  48% { transform: scaleY(1.348); animation-timing-function: linear; }
  52% { transform: scaleY(1.37); animation-timing-function: linear; }
  56% { transform: scaleY(1.384); animation-timing-function: linear; }
  60% { transform: scaleY(1.324); animation-timing-function: linear; }
  64% { transform: scaleY(1.244); animation-timing-function: linear; }
  68% { transform: scaleY(1.17); animation-timing-function: linear; }
  72% { transform: scaleY(1.106); animation-timing-function: linear; }
  76% { transform: scaleY(1.053); animation-timing-function: linear; }
  80% { transform: scaleY(1.015); animation-timing-function: linear; }
}
@keyframes la-bridge-knot {
  8% { transform: translate(-5.52px, 0.133px); animation-timing-function: linear; }
  12% { transform: translate(-4.907px, 0.45px); animation-timing-function: linear; }
  16% { transform: translate(-4.293px, 0.852px); animation-timing-function: linear; }
  20% { transform: translate(-3.68px, 1.293px); animation-timing-function: linear; }
  24% { transform: translate(-3.067px, 1.737px); animation-timing-function: linear; }
  28% { transform: translate(-2.453px, 2.15px); animation-timing-function: linear; }
  32% { transform: translate(-1.84px, 2.503px); animation-timing-function: linear; }
  36% { transform: translate(-1.227px, 2.773px); animation-timing-function: linear; }
  40% { transform: translate(-0.613px, 2.942px); animation-timing-function: linear; }
  44% { transform: translate(0px, 3px); animation-timing-function: linear; }
  48% { transform: translate(0.613px, 2.942px); animation-timing-function: linear; }
  52% { transform: translate(1.227px, 2.773px); animation-timing-function: linear; }
  56% { transform: translate(1.84px, 2.503px); animation-timing-function: linear; }
  60% { transform: translate(2.453px, 2.15px); animation-timing-function: linear; }
  64% { transform: translate(3.067px, 1.737px); animation-timing-function: linear; }
  68% { transform: translate(3.68px, 1.293px); animation-timing-function: linear; }
  72% { transform: translate(4.293px, 0.852px); animation-timing-function: linear; }
  76% { transform: translate(4.907px, 0.45px); animation-timing-function: linear; }
  80% { transform: translate(5.52px, 0.133px); animation-timing-function: linear; }
}
@media (prefers-reduced-motion: reduce) { .la-bridge .la-bridge__deck, .la-bridge .la-bridge__fx-stub, .la-bridge .la-bridge__fx-knot, .la-bridge .la-bridge__fx-left, .la-bridge .la-bridge__fx-right, .la-bridge .la-bridge__h1, .la-bridge .la-bridge__h2 { animation: none !important; } }
`

export function BridgeIcon({ size = 24, animate, className, ...props }: BridgeIconProps) {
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
      className={`la-bridge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-bridge__h1" d="M10 9.728V16" />
      <path className="la-bridge__h2" d="M14 9.728V16" />
      <path d="M18 20V4" />
      <path d="m22 11-4-4A7.5 7.5 0 0 1 6 7l-4 4" />
      <path className="la-bridge__deck" d="M22 16H2" />
      <path d="M6 20V4" />
      {/* the road in four pieces: the banks stay, the two halves between the towers meet under the load */}
      <path className="la-bridge__fx-stub" d="M2 16h4" />
      <path className="la-bridge__fx-stub" d="M22 16h-4" />
      <path className="la-bridge__fx-left" d="M6 16h6" />
      <path className="la-bridge__fx-right" d="M18 16h-6" />
      <circle className="la-bridge__fx-knot" cx="12" cy="16" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default BridgeIcon
