import type { SVGProps } from 'react'

export interface ChartNetworkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dragging a node: the right-hand node is nudged into the cluster, then grabbed and pulled out of it, its two links
// stretching after it like elastic; it is let go and snaps back, the links pulling it home.
// The two links are stand-ins pinned to the fixed nodes: each turns about that end and its dash length follows the
// dragged node, on the same stops and easings as the node, so they stay attached.
const css = `
.la-chart-network__fx-l12, .la-chart-network__fx-l23 { opacity: 0; }
.la-chart-network__fx-l12 { transform-box: view-box; transform-origin: 13.11px 7.664px; }
.la-chart-network__fx-l23 { transform-box: view-box; transform-origin: 10.838px 14.212px; }
.la-chart-network:hover .la-chart-network__real, .la-chart-network.la-on .la-chart-network__real { animation: la-chart-network-off 1s both; }
.la-chart-network:hover .la-chart-network__node, .la-chart-network.la-on .la-chart-network__node { animation: la-chart-network-drag 1s both; }
.la-chart-network:hover .la-chart-network__fx-l12, .la-chart-network.la-on .la-chart-network__fx-l12 { animation: la-chart-network-l12 1s both, la-chart-network-on 1s both; }
.la-chart-network:hover .la-chart-network__fx-l23, .la-chart-network.la-on .la-chart-network__fx-l23 { animation: la-chart-network-l23 1s both, la-chart-network-on 1s both; }
@keyframes la-chart-network-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-network-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-network-drag {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: translate(-.3456px, -.1026px); animation-timing-function: ease-in-out; }
  44% { transform: translate(2.88px, .855px); }
  54% { transform: translate(2.88px, .855px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-chart-network-l12 {
  0% { transform: none; stroke-dasharray: .4013 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  10% { transform: rotate(4.5deg); stroke-dasharray: .3678 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  44% { transform: rotate(-19.21deg); stroke-dasharray: .7305 2; stroke-dashoffset: 0; }
  54% { transform: rotate(-19.21deg); stroke-dasharray: .7305 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76%, 100% { transform: none; stroke-dasharray: .4013 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-network-l23 {
  0% { transform: none; stroke-dasharray: .452 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  10% { transform: rotate(-3.95deg); stroke-dasharray: .4184 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  44% { transform: rotate(17.95deg); stroke-dasharray: .7788 2; stroke-dashoffset: 0; }
  54% { transform: rotate(17.95deg); stroke-dasharray: .7788 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76%, 100% { transform: none; stroke-dasharray: .452 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-network .la-chart-network__real, .la-chart-network .la-chart-network__node, .la-chart-network .la-chart-network__fx-l12, .la-chart-network .la-chart-network__fx-l23 { animation: none !important; } }
`

export function ChartNetworkIcon({ size = 24, animate, className, ...props }: ChartNetworkIconProps) {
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
      className={`la-chart-network${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path d="m20 4-6.06 1.515" />
      <path className="la-chart-network__real" d="m13.11 7.664 1.78 2.672" />
      <path className="la-chart-network__real" d="m14.162 12.788-3.324 1.424" />
      <path className="la-chart-network__fx-l12" pathLength={1} d="M13.11 7.664l4.435 6.658" />
      <path className="la-chart-network__fx-l23" pathLength={1} d="M10.838 14.212l7.354-3.15" />
      <circle cx="12" cy="6" r="2" />
      <circle className="la-chart-network__node" cx="16" cy="12" r="2" />
      <circle cx="9" cy="15" r="2" />
    </svg>
  )
}

export default ChartNetworkIcon
