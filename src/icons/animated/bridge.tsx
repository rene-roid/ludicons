import type { SVGProps } from 'react'

export interface BridgeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A heavy load crosses: a dip runs along the road from one tower to the other, as if something heavy were rolling
// over it; the road bends down into a shallow V under the load (__fx halves hinged at the towers, stretched along
// their length, stand in for the one-path road) and each hanger stretches down with the road as the load passes
// under it, then the road lies flat again at the far tower.
const css = `
.la-bridge__fx-stub { opacity: 0; }
.la-bridge__fx-left { transform-box: view-box; transform-origin: 6px 16px; opacity: 0; }
.la-bridge__fx-right { transform-box: view-box; transform-origin: 18px 16px; opacity: 0; }
.la-bridge__h1, .la-bridge__h2 { transform-box: view-box; }
.la-bridge__h1 { transform-origin: 10px 9.728px; }
.la-bridge__h2 { transform-origin: 14px 9.728px; }
.la-bridge:hover .la-bridge__deck, .la-bridge.la-on .la-bridge__deck { animation: la-bridge-hide 1.15s steps(1, end) both; }
.la-bridge:hover .la-bridge__fx-stub, .la-bridge.la-on .la-bridge__fx-stub { animation: la-bridge-show 1.15s steps(1, end) both; }
.la-bridge:hover .la-bridge__fx-left, .la-bridge.la-on .la-bridge__fx-left { animation: la-bridge-show 1.15s steps(1, end) both, la-bridge-left 1.15s both; }
.la-bridge:hover .la-bridge__fx-right, .la-bridge.la-on .la-bridge__fx-right { animation: la-bridge-show 1.15s steps(1, end) both, la-bridge-right 1.15s both; }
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
  8% { transform: rotate(13.013deg) scaleX(0.082); animation-timing-function: linear; }
  12% { transform: rotate(18.934deg) scaleX(0.193); animation-timing-function: linear; }
  16% { transform: rotate(22.59deg) scaleX(0.308); animation-timing-function: linear; }
  20% { transform: rotate(24.92deg) scaleX(0.426); animation-timing-function: linear; }
  24% { transform: rotate(26.264deg) scaleX(0.545); animation-timing-function: linear; }
  28% { transform: rotate(26.797deg) scaleX(0.662); animation-timing-function: linear; }
  32% { transform: rotate(26.627deg) scaleX(0.776); animation-timing-function: linear; }
  36% { transform: rotate(25.831deg) scaleX(0.884); animation-timing-function: linear; }
  40% { transform: rotate(24.474deg) scaleX(0.986); animation-timing-function: linear; }
  44% { transform: rotate(22.62deg) scaleX(1.083); animation-timing-function: linear; }
  48% { transform: rotate(20.342deg) scaleX(1.176); animation-timing-function: linear; }
  52% { transform: rotate(17.732deg) scaleX(1.265); animation-timing-function: linear; }
  56% { transform: rotate(14.897deg) scaleX(1.352); animation-timing-function: linear; }
  60% { transform: rotate(11.964deg) scaleX(1.44); animation-timing-function: linear; }
  64% { transform: rotate(9.07deg) scaleX(1.53); animation-timing-function: linear; }
  68% { transform: rotate(6.354deg) scaleX(1.623); animation-timing-function: linear; }
  72% { transform: rotate(3.946deg) scaleX(1.72); animation-timing-function: linear; }
  76% { transform: rotate(1.97deg) scaleX(1.819); animation-timing-function: linear; }
  80% { transform: rotate(0.552deg) scaleX(1.92); animation-timing-function: linear; }
}
@keyframes la-bridge-right {
  8% { transform: rotate(-0.552deg) scaleX(1.92); animation-timing-function: linear; }
  12% { transform: rotate(-1.97deg) scaleX(1.819); animation-timing-function: linear; }
  16% { transform: rotate(-3.946deg) scaleX(1.72); animation-timing-function: linear; }
  20% { transform: rotate(-6.354deg) scaleX(1.623); animation-timing-function: linear; }
  24% { transform: rotate(-9.07deg) scaleX(1.53); animation-timing-function: linear; }
  28% { transform: rotate(-11.964deg) scaleX(1.44); animation-timing-function: linear; }
  32% { transform: rotate(-14.897deg) scaleX(1.352); animation-timing-function: linear; }
  36% { transform: rotate(-17.732deg) scaleX(1.265); animation-timing-function: linear; }
  40% { transform: rotate(-20.342deg) scaleX(1.176); animation-timing-function: linear; }
  44% { transform: rotate(-22.62deg) scaleX(1.083); animation-timing-function: linear; }
  48% { transform: rotate(-24.474deg) scaleX(0.986); animation-timing-function: linear; }
  52% { transform: rotate(-25.831deg) scaleX(0.884); animation-timing-function: linear; }
  56% { transform: rotate(-26.627deg) scaleX(0.776); animation-timing-function: linear; }
  60% { transform: rotate(-26.797deg) scaleX(0.662); animation-timing-function: linear; }
  64% { transform: rotate(-26.264deg) scaleX(0.545); animation-timing-function: linear; }
  68% { transform: rotate(-24.92deg) scaleX(0.426); animation-timing-function: linear; }
  72% { transform: rotate(-22.59deg) scaleX(0.308); animation-timing-function: linear; }
  76% { transform: rotate(-18.934deg) scaleX(0.193); animation-timing-function: linear; }
  80% { transform: rotate(-13.013deg) scaleX(0.082); animation-timing-function: linear; }
}
@keyframes la-bridge-h1 {
  8% { transform: scaleY(1.012); animation-timing-function: linear; }
  12% { transform: scaleY(1.044); animation-timing-function: linear; }
  16% { transform: scaleY(1.088); animation-timing-function: linear; }
  20% { transform: scaleY(1.142); animation-timing-function: linear; }
  24% { transform: scaleY(1.204); animation-timing-function: linear; }
  28% { transform: scaleY(1.27); animation-timing-function: linear; }
  32% { transform: scaleY(1.32); animation-timing-function: linear; }
  36% { transform: scaleY(1.309); animation-timing-function: linear; }
  40% { transform: scaleY(1.29); animation-timing-function: linear; }
  44% { transform: scaleY(1.266); animation-timing-function: linear; }
  48% { transform: scaleY(1.236); animation-timing-function: linear; }
  52% { transform: scaleY(1.204); animation-timing-function: linear; }
  56% { transform: scaleY(1.17); animation-timing-function: linear; }
  60% { transform: scaleY(1.135); animation-timing-function: linear; }
  64% { transform: scaleY(1.102); animation-timing-function: linear; }
  68% { transform: scaleY(1.071); animation-timing-function: linear; }
  72% { transform: scaleY(1.044); animation-timing-function: linear; }
  76% { transform: scaleY(1.022); animation-timing-function: linear; }
  80% { transform: scaleY(1.006); animation-timing-function: linear; }
}
@keyframes la-bridge-h2 {
  8% { transform: scaleY(1.006); animation-timing-function: linear; }
  12% { transform: scaleY(1.022); animation-timing-function: linear; }
  16% { transform: scaleY(1.044); animation-timing-function: linear; }
  20% { transform: scaleY(1.071); animation-timing-function: linear; }
  24% { transform: scaleY(1.102); animation-timing-function: linear; }
  28% { transform: scaleY(1.135); animation-timing-function: linear; }
  32% { transform: scaleY(1.17); animation-timing-function: linear; }
  36% { transform: scaleY(1.204); animation-timing-function: linear; }
  40% { transform: scaleY(1.236); animation-timing-function: linear; }
  44% { transform: scaleY(1.266); animation-timing-function: linear; }
  48% { transform: scaleY(1.29); animation-timing-function: linear; }
  52% { transform: scaleY(1.309); animation-timing-function: linear; }
  56% { transform: scaleY(1.32); animation-timing-function: linear; }
  60% { transform: scaleY(1.27); animation-timing-function: linear; }
  64% { transform: scaleY(1.204); animation-timing-function: linear; }
  68% { transform: scaleY(1.142); animation-timing-function: linear; }
  72% { transform: scaleY(1.088); animation-timing-function: linear; }
  76% { transform: scaleY(1.044); animation-timing-function: linear; }
  80% { transform: scaleY(1.012); animation-timing-function: linear; }
}
@media (prefers-reduced-motion: reduce) { .la-bridge .la-bridge__deck, .la-bridge .la-bridge__fx-stub, .la-bridge .la-bridge__fx-left, .la-bridge .la-bridge__fx-right, .la-bridge .la-bridge__h1, .la-bridge .la-bridge__h2 { animation: none !important; } }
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
    </svg>
  )
}

export default BridgeIcon
