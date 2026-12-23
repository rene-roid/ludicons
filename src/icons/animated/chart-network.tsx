import type { SVGProps } from 'react'

export interface ChartNetworkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dragging a node: the right-hand node is nudged into the cluster, then grabbed and hauled far out of it, its two links
// stretching after it like elastic until the cluster is a big open triangle; it is let go and the links pull it home.
// The two links are stand-ins pinned to the fixed nodes: each turns about that end and its dash length follows the
// dragged node. All three are sampled every 2% from one path, so the links stay attached to it.
const css = `
.la-chart-network__fx-l12, .la-chart-network__fx-l23 { opacity: 0; }
.la-chart-network__fx-l12 { transform-box: view-box; transform-origin: 13.11px 7.664px; }
.la-chart-network__fx-l23 { transform-box: view-box; transform-origin: 10.838px 14.212px; }
.la-chart-network:hover .la-chart-network__real, .la-chart-network.la-on .la-chart-network__real { animation: la-chart-network-off .95s both; }
.la-chart-network:hover .la-chart-network__node, .la-chart-network.la-on .la-chart-network__node { animation: la-chart-network-drag .95s linear both; }
.la-chart-network:hover .la-chart-network__fx-l12, .la-chart-network.la-on .la-chart-network__fx-l12 { animation: la-chart-network-l12 .95s linear both, la-chart-network-on .95s both; }
.la-chart-network:hover .la-chart-network__fx-l23, .la-chart-network.la-on .la-chart-network__fx-l23 { animation: la-chart-network-l23 .95s linear both, la-chart-network-on .95s both; }
@keyframes la-chart-network-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-network-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-network-drag {
  0% { transform: none; }
  2% { transform: translate(-0.0469px, -0.0297px); }
  4% { transform: translate(-0.1905px, -0.1208px); }
  6% { transform: translate(-0.3835px, -0.2432px); }
  8% { transform: translate(-0.5271px, -0.3343px); }
  10% { transform: translate(-0.574px, -0.364px); }
  12% { transform: translate(-0.5413px, -0.3433px); }
  14% { transform: translate(-0.4336px, -0.275px); }
  16% { transform: translate(-0.2353px, -0.1492px); }
  18% { transform: translate(0.0688px, 0.0436px); }
  20% { transform: translate(0.4853px, 0.3078px); }
  22% { transform: translate(0.999px, 0.6335px); }
  24% { transform: translate(1.5636px, 0.9915px); }
  26% { transform: translate(2.1172px, 1.3426px); }
  28% { transform: translate(2.6114px, 1.656px); }
  30% { transform: translate(3.0251px, 1.9183px); }
  32% { transform: translate(3.3567px, 2.1286px); }
  34% { transform: translate(3.6138px, 2.2917px); }
  36% { transform: translate(3.8062px, 2.4137px); }
  38% { transform: translate(3.9436px, 2.5008px); }
  40% { transform: translate(4.034px, 2.5582px); }
  42% { transform: translate(4.0843px, 2.59px); }
  44% { transform: translate(4.1px, 2.6px); }
  55% { transform: translate(4.1px, 2.6px); }
  57% { transform: translate(4.0352px, 2.5589px); }
  59% { transform: translate(3.7841px, 2.3996px); }
  61% { transform: translate(3.2256px, 2.0455px); }
  63% { transform: translate(2.3708px, 1.5035px); }
  65% { transform: translate(1.5843px, 1.0047px); }
  67% { transform: translate(1.0287px, 0.6524px); }
  69% { transform: translate(0.6503px, 0.4124px); }
  71% { transform: translate(0.3913px, 0.2481px); }
  73% { transform: translate(0.2157px, 0.1368px); }
  75% { transform: translate(0.1014px, 0.0643px); }
  77% { transform: translate(0.0339px, 0.0215px); }
  79% { transform: translate(0.0035px, 0.0022px); }
  80%, 100% { transform: none; }
}
@keyframes la-chart-network-l12 {
  0% { transform: none; stroke-dasharray: 0.2919 2; }
  2% { transform: rotate(0.25deg); stroke-dasharray: 0.2873 2; }
  4% { transform: rotate(1.0476deg); stroke-dasharray: 0.2732 2; }
  6% { transform: rotate(2.2deg); stroke-dasharray: 0.2545 2; }
  8% { transform: rotate(3.1237deg); stroke-dasharray: 0.2406 2; }
  10% { transform: rotate(3.4383deg); stroke-dasharray: 0.2361 2; }
  12% { transform: rotate(3.218deg); stroke-dasharray: 0.2393 2; }
  14% { transform: rotate(2.5157deg); stroke-dasharray: 0.2496 2; }
  16% { transform: rotate(1.3067deg); stroke-dasharray: 0.2688 2; }
  18% { transform: rotate(-0.3583deg); stroke-dasharray: 0.2987 2; }
  20% { transform: rotate(-2.3277deg); stroke-dasharray: 0.3401 2; }
  22% { transform: rotate(-4.3616deg); stroke-dasharray: 0.3918 2; }
  24% { transform: rotate(-6.2101deg); stroke-dasharray: 0.4494 2; }
  26% { transform: rotate(-7.7206deg); stroke-dasharray: 0.5064 2; }
  28% { transform: rotate(-8.8719deg); stroke-dasharray: 0.5577 2; }
  30% { transform: rotate(-9.7192deg); stroke-dasharray: 0.6007 2; }
  32% { transform: rotate(-10.3337deg); stroke-dasharray: 0.6354 2; }
  34% { transform: rotate(-10.7755deg); stroke-dasharray: 0.6623 2; }
  36% { transform: rotate(-11.0882deg); stroke-dasharray: 0.6825 2; }
  38% { transform: rotate(-11.3026deg); stroke-dasharray: 0.6969 2; }
  40% { transform: rotate(-11.4399deg); stroke-dasharray: 0.7064 2; }
  42% { transform: rotate(-11.5149deg); stroke-dasharray: 0.7117 2; }
  44% { transform: rotate(-11.5382deg); stroke-dasharray: 0.7134 2; }
  55% { transform: rotate(-11.5382deg); stroke-dasharray: 0.7134 2; }
  57% { transform: rotate(-11.4417deg); stroke-dasharray: 0.7066 2; }
  59% { transform: rotate(-11.0529deg); stroke-dasharray: 0.6802 2; }
  61% { transform: rotate(-10.0971deg); stroke-dasharray: 0.6217 2; }
  63% { transform: rotate(-8.3321deg); stroke-dasharray: 0.5327 2; }
  65% { transform: rotate(-6.2714deg); stroke-dasharray: 0.4515 2; }
  67% { transform: rotate(-4.4683deg); stroke-dasharray: 0.3948 2; }
  69% { transform: rotate(-3.0235deg); stroke-dasharray: 0.3566 2; }
  71% { transform: rotate(-1.9109deg); stroke-dasharray: 0.3307 2; }
  73% { transform: rotate(-1.0906deg); stroke-dasharray: 0.3132 2; }
  75% { transform: rotate(-0.5246deg); stroke-dasharray: 0.3019 2; }
  77% { transform: rotate(-0.1779deg); stroke-dasharray: 0.2952 2; }
  79% { transform: rotate(-0.0186deg); stroke-dasharray: 0.2922 2; }
  80%, 100% { transform: none; stroke-dasharray: 0.2919 2; }
}
@keyframes la-chart-network-l23 {
  0% { transform: none; stroke-dasharray: 0.3287 2; }
  2% { transform: rotate(-0.4697deg); stroke-dasharray: 0.3259 2; }
  4% { transform: rotate(-1.9417deg); stroke-dasharray: 0.3174 2; }
  6% { transform: rotate(-3.9982deg); stroke-dasharray: 0.3066 2; }
  8% { transform: rotate(-5.5873deg); stroke-dasharray: 0.299 2; }
  10% { transform: rotate(-6.1168deg); stroke-dasharray: 0.2965 2; }
  12% { transform: rotate(-5.7467deg); stroke-dasharray: 0.2982 2; }
  14% { transform: rotate(-4.5473deg); stroke-dasharray: 0.3039 2; }
  16% { transform: rotate(-2.4113deg); stroke-dasharray: 0.3149 2; }
  18% { transform: rotate(0.6799deg); stroke-dasharray: 0.333 2; }
  20% { transform: rotate(4.5624deg); stroke-dasharray: 0.36 2; }
  22% { transform: rotate(8.8251deg); stroke-dasharray: 0.3964 2; }
  24% { transform: rotate(12.9106deg); stroke-dasharray: 0.4396 2; }
  26% { transform: rotate(16.3849deg); stroke-dasharray: 0.4846 2; }
  28% { transform: rotate(19.105deg); stroke-dasharray: 0.5267 2; }
  30% { transform: rotate(21.1417deg); stroke-dasharray: 0.563 2; }
  32% { transform: rotate(22.6352deg); stroke-dasharray: 0.5927 2; }
  34% { transform: rotate(23.7159deg); stroke-dasharray: 0.616 2; }
  36% { transform: rotate(24.4844deg); stroke-dasharray: 0.6337 2; }
  38% { transform: rotate(25.0127deg); stroke-dasharray: 0.6464 2; }
  40% { transform: rotate(25.3517deg); stroke-dasharray: 0.6548 2; }
  42% { transform: rotate(25.5372deg); stroke-dasharray: 0.6595 2; }
  44% { transform: rotate(25.5947deg); stroke-dasharray: 0.6609 2; }
  55% { transform: rotate(25.5947deg); stroke-dasharray: 0.6609 2; }
  57% { transform: rotate(25.3562deg); stroke-dasharray: 0.6549 2; }
  59% { transform: rotate(24.3975deg); stroke-dasharray: 0.6317 2; }
  61% { transform: rotate(22.0587deg); stroke-dasharray: 0.5809 2; }
  63% { transform: rotate(17.8224deg); stroke-dasharray: 0.506 2; }
  65% { transform: rotate(13.0494deg); stroke-dasharray: 0.4412 2; }
  67% { transform: rotate(9.0557deg); stroke-dasharray: 0.3986 2; }
  69% { transform: rotate(5.9922deg); stroke-dasharray: 0.3713 2; }
  71% { transform: rotate(3.7204deg); stroke-dasharray: 0.3537 2; }
  73% { transform: rotate(2.0951deg); stroke-dasharray: 0.3422 2; }
  75% { transform: rotate(0.9983deg); stroke-dasharray: 0.335 2; }
  77% { transform: rotate(0.3366deg); stroke-dasharray: 0.3308 2; }
  79% { transform: rotate(0.0351deg); stroke-dasharray: 0.329 2; }
  80%, 100% { transform: none; stroke-dasharray: 0.3287 2; }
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
      <path className="la-chart-network__fx-l12" pathLength={1} d="M13.11 7.664l6.0985 9.1547" />
      <path className="la-chart-network__fx-l23" pathLength={1} d="M10.838 14.212l10.1112 -4.3316" />
      <circle cx="12" cy="6" r="2" />
      <circle className="la-chart-network__node" cx="16" cy="12" r="2" />
      <circle cx="9" cy="15" r="2" />
    </svg>
  )
}

export default ChartNetworkIcon
