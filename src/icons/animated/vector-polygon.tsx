import type { SVGProps } from 'react'

export interface VectorPolygonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One corner of the polygon is picked (it turns solid) and dragged deep into the shape, its two edges following it; then
// it is dragged back out.
const css = `
.la-vector-polygon .la-vector-polygon__top, .la-vector-polygon .la-vector-polygon__side { transform-box: view-box; }
.la-vector-polygon .la-vector-polygon__top { transform-origin: 11px 4px; }
.la-vector-polygon .la-vector-polygon__side { transform-origin: 15px 20px; }
.la-vector-polygon:hover .la-vector-polygon__node, .la-vector-polygon.la-on .la-vector-polygon__node { animation: la-vector-polygon-node 1.1s both, la-vector-polygon-pick 1.1s both; }
.la-vector-polygon:hover .la-vector-polygon__top, .la-vector-polygon.la-on .la-vector-polygon__top { animation: la-vector-polygon-top 1.1s both; }
.la-vector-polygon:hover .la-vector-polygon__side, .la-vector-polygon.la-on .la-vector-polygon__side { animation: la-vector-polygon-side 1.1s both; }
@keyframes la-vector-polygon-node {
  0%, 8% { transform: translate(0, 0); animation-timing-function: linear; }
  13.3% { transform: translate(-.38px, .19px); animation-timing-function: linear; }
  18.7% { transform: translate(-2.15px, 1.1px); animation-timing-function: linear; }
  24% { transform: translate(-5.22px, 2.67px); animation-timing-function: linear; }
  29.3% { transform: translate(-6.93px, 3.56px); animation-timing-function: linear; }
  34.7% { transform: translate(-7.63px, 3.91px); animation-timing-function: linear; }
  40%, 54% { transform: translate(-7.8px, 4px); animation-timing-function: linear; }
  59.3% { transform: translate(-7.42px, 3.81px); animation-timing-function: linear; }
  64.7% { transform: translate(-5.65px, 2.9px); animation-timing-function: linear; }
  70% { transform: translate(-2.58px, 1.33px); animation-timing-function: linear; }
  75.3% { transform: translate(-.87px, .44px); animation-timing-function: linear; }
  80.7% { transform: translate(-.17px, .09px); animation-timing-function: linear; }
  86%, 99.9% { transform: translate(0, 0); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-vector-polygon-pick {
  0% { fill: none; animation-timing-function: steps(1, end); }
  5% { fill: currentColor; animation-timing-function: steps(1, end); }
  88%, 100% { fill: none; }
}
@keyframes la-vector-polygon-top {
  0%, 8% { transform: rotate(23.96deg) translateX(2px) scaleX(1) translateX(-2px) rotate(-23.96deg); animation-timing-function: linear; }
  13.3% { transform: rotate(25.95deg) translateX(2px) scaleX(.955) translateX(-2px) rotate(-23.96deg); animation-timing-function: linear; }
  18.7% { transform: rotate(36.66deg) translateX(2px) scaleX(.777) translateX(-2px) rotate(-23.96deg); animation-timing-function: linear; }
  24% { transform: rotate(60.45deg) translateX(2px) scaleX(.628) translateX(-2px) rotate(-23.96deg); animation-timing-function: linear; }
  29.3% { transform: rotate(74.71deg) translateX(2px) scaleX(.655) translateX(-2px) rotate(-23.96deg); animation-timing-function: linear; }
  34.7% { transform: rotate(80.14deg) translateX(2px) scaleX(.689) translateX(-2px) rotate(-23.96deg); animation-timing-function: linear; }
  40%, 54% { transform: rotate(81.47deg) translateX(2px) scaleX(.699) translateX(-2px) rotate(-23.96deg); animation-timing-function: linear; }
  59.3% { transform: rotate(78.56deg) translateX(2px) scaleX(.678) translateX(-2px) rotate(-23.96deg); animation-timing-function: linear; }
  64.7% { transform: rotate(64.13deg) translateX(2px) scaleX(.627) translateX(-2px) rotate(-23.96deg); animation-timing-function: linear; }
  70% { transform: rotate(39.69deg) translateX(2px) scaleX(.742) translateX(-2px) rotate(-23.96deg); animation-timing-function: linear; }
  75.3% { transform: rotate(28.65deg) translateX(2px) scaleX(.901) translateX(-2px) rotate(-23.96deg); animation-timing-function: linear; }
  80.7% { transform: rotate(24.86deg) translateX(2px) scaleX(.979) translateX(-2px) rotate(-23.96deg); animation-timing-function: linear; }
  86%, 99.9% { transform: rotate(23.96deg) translateX(2px) scaleX(1) translateX(-2px) rotate(-23.96deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-vector-polygon-side {
  0%, 8% { transform: rotate(-67.38deg) translateX(2px) scaleX(1) translateX(-2px) rotate(67.38deg); animation-timing-function: linear; }
  13.3% { transform: rotate(-68.63deg) translateX(2px) scaleX(.964) translateX(-2px) rotate(67.38deg); animation-timing-function: linear; }
  18.7% { transform: rotate(-75.33deg) translateX(2px) scaleX(.807) translateX(-2px) rotate(67.38deg); animation-timing-function: linear; }
  24% { transform: rotate(-91.33deg) translateX(2px) scaleX(.592) translateX(-2px) rotate(67.38deg); animation-timing-function: linear; }
  29.3% { transform: rotate(-102.91deg) translateX(2px) scaleX(.518) translateX(-2px) rotate(67.38deg); animation-timing-function: linear; }
  34.7% { transform: rotate(-107.98deg) translateX(2px) scaleX(.501) translateX(-2px) rotate(67.38deg); animation-timing-function: linear; }
  40%, 54% { transform: rotate(-109.29deg) translateX(2px) scaleX(.497) translateX(-2px) rotate(67.38deg); animation-timing-function: linear; }
  59.3% { transform: rotate(-106.45deg) translateX(2px) scaleX(.505) translateX(-2px) rotate(67.38deg); animation-timing-function: linear; }
  64.7% { transform: rotate(-94.11deg) translateX(2px) scaleX(.569) translateX(-2px) rotate(67.38deg); animation-timing-function: linear; }
  70% { transform: rotate(-77.25deg) translateX(2px) scaleX(.772) translateX(-2px) rotate(67.38deg); animation-timing-function: linear; }
  75.3% { transform: rotate(-70.31deg) translateX(2px) scaleX(.919) translateX(-2px) rotate(67.38deg); animation-timing-function: linear; }
  80.7% { transform: rotate(-67.94deg) translateX(2px) scaleX(.983) translateX(-2px) rotate(67.38deg); animation-timing-function: linear; }
  86%, 99.9% { transform: rotate(-67.38deg) translateX(2px) scaleX(1) translateX(-2px) rotate(67.38deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-vector-polygon .la-vector-polygon__node, .la-vector-polygon .la-vector-polygon__top, .la-vector-polygon .la-vector-polygon__side { animation: none !important; } }
`

export function VectorPolygonIcon({ size = 24, animate, className, ...props }: VectorPolygonIconProps) {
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
      className={`la-vector-polygon${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-vector-polygon__top" d="m12.828 4.813 5.344 2.375" />
      <path className="la-vector-polygon__side" d="m15.769 18.153 3.461-8.306" />
      <path d="m5.687 14.074 7.625 4.852" />
      <path d="M9.772 5.579 5.228 11.42" />
      <circle cx="11" cy="4" r="2" />
      <circle cx="15" cy="20" r="2" />
      <circle className="la-vector-polygon__node" cx="20" cy="8" r="2" />
      <circle cx="4" cy="13" r="2" />
    </svg>
  )
}

export default VectorPolygonIcon
