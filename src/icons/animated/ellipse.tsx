import type { SVGProps } from 'react'

export interface EllipseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// How a gardener draws one: two pegs go in, a loop of string is stretched taut round them by a pencil, and the pencil
// winds the old line in and then runs all the way round on its string, drawing the ellipse behind it.
const css = `
.la-ellipse__fx-left, .la-ellipse__fx-right, .la-ellipse__fx-pencil, .la-ellipse__fx-pegs { opacity: 0; }
.la-ellipse__fx-left, .la-ellipse__fx-right, .la-ellipse__fx-pencil { transform-box: view-box; }
.la-ellipse__fx-left { transform-origin: 5.5px 12px; }
.la-ellipse__fx-right { transform-origin: 18.5px 12px; }
.la-ellipse:hover .la-ellipse__line, .la-ellipse.la-on .la-ellipse__line { animation: la-ellipse-draw 1.2s linear both; }
.la-ellipse:hover .la-ellipse__fx-pegs, .la-ellipse.la-on .la-ellipse__fx-pegs { animation: la-ellipse-tools 1.2s steps(1, end) both; }
.la-ellipse:hover .la-ellipse__fx-left, .la-ellipse.la-on .la-ellipse__fx-left { animation: la-ellipse-left 1.2s linear both, la-ellipse-tools 1.2s steps(1, end) both; }
.la-ellipse:hover .la-ellipse__fx-right, .la-ellipse.la-on .la-ellipse__fx-right { animation: la-ellipse-right 1.2s linear both, la-ellipse-tools 1.2s steps(1, end) both; }
.la-ellipse:hover .la-ellipse__fx-pencil, .la-ellipse.la-on .la-ellipse__fx-pencil { animation: la-ellipse-pencil 1.2s linear both, la-ellipse-tools 1.2s steps(1, end) both; }
@keyframes la-ellipse-tools {
0% { opacity: 0; }
4% { opacity: 1; }
90%, 100% { opacity: 0; }
}
@keyframes la-ellipse-draw {
0% { stroke-dasharray: 1.05 2; }
0% { stroke-dasharray: 1.05 2; }
8% { stroke-dasharray: 1.05 2; }
9.833% { stroke-dasharray: 0.9811 2; }
11.67% { stroke-dasharray: 0.9289 2; }
13.5% { stroke-dasharray: 0.85 2; }
15.33% { stroke-dasharray: 0.7511 2; }
17.17% { stroke-dasharray: 0.6389 2; }
19% { stroke-dasharray: 0.52 2; }
20.83% { stroke-dasharray: 0.4011 2; }
22.67% { stroke-dasharray: 0.2889 2; }
24.5% { stroke-dasharray: 0.19 2; }
26.33% { stroke-dasharray: 0.1111 2; }
28.17% { stroke-dasharray: 0.05889 2; }
30% { stroke-dasharray: 0.04 2; }
35% { stroke-dasharray: 0.04 2; }
36.63% { stroke-dasharray: 0.04313 2; }
38.27% { stroke-dasharray: 0.05223 2; }
39.9% { stroke-dasharray: 0.06688 2; }
41.53% { stroke-dasharray: 0.08665 2; }
43.17% { stroke-dasharray: 0.1111 2; }
44.8% { stroke-dasharray: 0.1398 2; }
46.43% { stroke-dasharray: 0.1724 2; }
48.07% { stroke-dasharray: 0.2084 2; }
49.7% { stroke-dasharray: 0.2474 2; }
51.33% { stroke-dasharray: 0.2889 2; }
52.97% { stroke-dasharray: 0.3326 2; }
54.6% { stroke-dasharray: 0.3779 2; }
56.23% { stroke-dasharray: 0.4246 2; }
57.87% { stroke-dasharray: 0.4721 2; }
59.5% { stroke-dasharray: 0.52 2; }
61.13% { stroke-dasharray: 0.5679 2; }
62.77% { stroke-dasharray: 0.6154 2; }
64.4% { stroke-dasharray: 0.6621 2; }
66.03% { stroke-dasharray: 0.7074 2; }
67.67% { stroke-dasharray: 0.7511 2; }
69.3% { stroke-dasharray: 0.7926 2; }
70.93% { stroke-dasharray: 0.8316 2; }
72.57% { stroke-dasharray: 0.8676 2; }
74.2% { stroke-dasharray: 0.9002 2; }
75.83% { stroke-dasharray: 0.9289 2; }
77.47% { stroke-dasharray: 0.9534 2; }
79.1% { stroke-dasharray: 0.9731 2; }
80.73% { stroke-dasharray: 0.9878 2; }
82.37% { stroke-dasharray: 0.9969 2; }
84% { stroke-dasharray: 1.05 2; }
100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-ellipse-left {
0% { transform: rotate(360.0deg) scaleX(1.650); }
8% { transform: rotate(360.0deg) scaleX(1.650); }
9.833% { transform: rotate(356.7deg) scaleX(1.640); }
11.67% { transform: rotate(348.0deg) scaleX(1.531); }
13.5% { transform: rotate(335.7deg) scaleX(1.263); }
15.33% { transform: rotate(317.5deg) scaleX(0.889); }
17.17% { transform: rotate(280.8deg) scaleX(0.508); }
19% { transform: rotate(196.7deg) scaleX(0.351); }
20.83% { transform: rotate(102.0deg) scaleX(0.415); }
22.67% { transform: rotate(52.5deg) scaleX(0.742); }
24.5% { transform: rotate(30.9deg) scaleX(1.113); }
26.33% { transform: rotate(18.2deg) scaleX(1.403); }
28.17% { transform: rotate(10.1deg) scaleX(1.564); }
30% { transform: rotate(6.9deg) scaleX(1.608); }
35% { transform: rotate(6.9deg) scaleX(1.608); }
36.63% { transform: rotate(7.5deg) scaleX(1.601); }
38.27% { transform: rotate(9.0deg) scaleX(1.581); }
39.9% { transform: rotate(11.3deg) scaleX(1.543); }
41.53% { transform: rotate(14.4deg) scaleX(1.484); }
43.17% { transform: rotate(18.2deg) scaleX(1.403); }
44.8% { transform: rotate(22.7deg) scaleX(1.301); }
46.43% { transform: rotate(27.9deg) scaleX(1.179); }
48.07% { transform: rotate(34.2deg) scaleX(1.042); }
49.7% { transform: rotate(42.1deg) scaleX(0.895); }
51.33% { transform: rotate(52.5deg) scaleX(0.742); }
52.97% { transform: rotate(66.8deg) scaleX(0.593); }
54.6% { transform: rotate(87.9deg) scaleX(0.465); }
56.23% { transform: rotate(118.5deg) scaleX(0.380); }
57.87% { transform: rotate(156.7deg) scaleX(0.351); }
59.5% { transform: rotate(196.7deg) scaleX(0.351); }
61.13% { transform: rotate(235.7deg) scaleX(0.372); }
62.77% { transform: rotate(268.3deg) scaleX(0.449); }
64.4% { transform: rotate(291.0deg) scaleX(0.576); }
66.03% { transform: rotate(306.5deg) scaleX(0.729); }
67.67% { transform: rotate(317.5deg) scaleX(0.889); }
69.3% { transform: rotate(326.0deg) scaleX(1.046); }
70.93% { transform: rotate(332.8deg) scaleX(1.194); }
72.57% { transform: rotate(338.5deg) scaleX(1.328); }
74.2% { transform: rotate(343.5deg) scaleX(1.441); }
75.83% { transform: rotate(348.0deg) scaleX(1.531); }
77.47% { transform: rotate(351.9deg) scaleX(1.594); }
79.1% { transform: rotate(355.3deg) scaleX(1.630); }
80.73% { transform: rotate(357.8deg) scaleX(1.646); }
82.37% { transform: rotate(359.4deg) scaleX(1.650); }
84% { transform: rotate(360.0deg) scaleX(1.650); }
100% { transform: rotate(360.0deg) scaleX(1.650); }
}
@keyframes la-ellipse-right {
0% { transform: rotate(360.0deg) scaleX(0.350); }
8% { transform: rotate(360.0deg) scaleX(0.350); }
9.833% { transform: rotate(344.2deg) scaleX(0.351); }
11.67% { transform: rotate(301.8deg) scaleX(0.375); }
13.5% { transform: rotate(254.1deg) scaleX(0.540); }
15.33% { transform: rotate(223.0deg) scaleX(0.880); }
17.17% { transform: rotate(202.5deg) scaleX(1.304); }
19% { transform: rotate(183.5deg) scaleX(1.639); }
20.83% { transform: rotate(163.7deg) scaleX(1.444); }
22.67% { transform: rotate(145.3deg) scaleX(1.032); }
24.5% { transform: rotate(121.2deg) scaleX(0.668); }
26.33% { transform: rotate(85.7deg) scaleX(0.440); }
28.17% { transform: rotate(48.7deg) scaleX(0.364); }
30% { transform: rotate(33.3deg) scaleX(0.354); }
35% { transform: rotate(33.3deg) scaleX(0.354); }
36.63% { transform: rotate(35.9deg) scaleX(0.355); }
38.27% { transform: rotate(43.3deg) scaleX(0.360); }
39.9% { transform: rotate(54.9deg) scaleX(0.371); }
41.53% { transform: rotate(69.6deg) scaleX(0.395); }
43.17% { transform: rotate(85.7deg) scaleX(0.440); }
44.8% { transform: rotate(101.3deg) scaleX(0.511); }
46.43% { transform: rotate(115.0deg) scaleX(0.609); }
48.07% { transform: rotate(126.8deg) scaleX(0.732); }
49.7% { transform: rotate(136.7deg) scaleX(0.875); }
51.33% { transform: rotate(145.3deg) scaleX(1.032); }
52.97% { transform: rotate(152.9deg) scaleX(1.198); }
54.6% { transform: rotate(160.1deg) scaleX(1.365); }
56.23% { transform: rotate(167.3deg) scaleX(1.518); }
57.87% { transform: rotate(175.1deg) scaleX(1.629); }
59.5% { transform: rotate(183.5deg) scaleX(1.639); }
61.13% { transform: rotate(191.5deg) scaleX(1.540); }
62.77% { transform: rotate(198.9deg) scaleX(1.388); }
64.4% { transform: rotate(206.2deg) scaleX(1.218); }
66.03% { transform: rotate(214.1deg) scaleX(1.046); }
67.67% { transform: rotate(223.0deg) scaleX(0.880); }
69.3% { transform: rotate(233.5deg) scaleX(0.728); }
70.93% { transform: rotate(246.5deg) scaleX(0.596); }
72.57% { transform: rotate(262.4deg) scaleX(0.491); }
74.2% { transform: rotate(281.4deg) scaleX(0.417); }
75.83% { transform: rotate(301.8deg) scaleX(0.375); }
77.47% { transform: rotate(321.2deg) scaleX(0.357); }
79.1% { transform: rotate(337.6deg) scaleX(0.351); }
80.73% { transform: rotate(349.8deg) scaleX(0.350); }
82.37% { transform: rotate(357.4deg) scaleX(0.350); }
84% { transform: rotate(360.0deg) scaleX(0.350); }
100% { transform: rotate(360.0deg) scaleX(0.350); }
}
@keyframes la-ellipse-pencil {
0% { transform: translate(10.00px, -0.00px); }
8% { transform: translate(10.00px, -0.00px); }
9.833% { transform: translate(9.87px, -0.95px); }
11.67% { transform: translate(8.48px, -3.18px); }
13.5% { transform: translate(5.02px, -5.19px); }
15.33% { transform: translate(0.06px, -6.00px); }
17.17% { transform: translate(-5.55px, -4.99px); }
19% { transform: translate(-9.86px, -1.01px); }
20.83% { transform: translate(-7.36px, 4.06px); }
22.67% { transform: translate(-1.98px, 5.88px); }
24.5% { transform: translate(3.05px, 5.72px); }
26.33% { transform: translate(6.83px, 4.38px); }
28.17% { transform: translate(8.90px, 2.73px); }
30% { transform: translate(9.46px, 1.95px); }
35% { transform: translate(9.46px, 1.95px); }
36.63% { transform: translate(9.38px, 2.08px); }
38.27% { transform: translate(9.12px, 2.47px); }
39.9% { transform: translate(8.63px, 3.03px); }
41.53% { transform: translate(7.87px, 3.70px); }
43.17% { transform: translate(6.83px, 4.38px); }
44.8% { transform: translate(5.50px, 5.01px); }
46.43% { transform: translate(3.92px, 5.52px); }
48.07% { transform: translate(2.12px, 5.86px); }
49.7% { transform: translate(0.13px, 6.00px); }
51.33% { transform: translate(-1.98px, 5.88px); }
52.97% { transform: translate(-4.17px, 5.45px); }
54.6% { transform: translate(-6.33px, 4.64px); }
56.23% { transform: translate(-8.31px, 3.33px); }
57.87% { transform: translate(-9.73px, 1.39px); }
59.5% { transform: translate(-9.86px, -1.01px); }
61.13% { transform: translate(-8.59px, -3.07px); }
62.77% { transform: translate(-6.63px, -4.49px); }
64.4% { transform: translate(-4.43px, -5.38px); }
66.03% { transform: translate(-2.17px, -5.86px); }
67.67% { transform: translate(0.06px, -6.00px); }
69.3% { transform: translate(2.17px, -5.86px); }
70.93% { transform: translate(4.12px, -5.47px); }
72.57% { transform: translate(5.85px, -4.86px); }
74.2% { transform: translate(7.32px, -4.09px); }
75.83% { transform: translate(8.48px, -3.18px); }
77.47% { transform: translate(9.28px, -2.23px); }
79.1% { transform: translate(9.75px, -1.34px); }
80.73% { transform: translate(9.95px, -0.62px); }
82.37% { transform: translate(10.00px, -0.16px); }
84% { transform: translate(10.00px, -0.00px); }
100% { transform: translate(10.00px, -0.00px); }
}
@media (prefers-reduced-motion: reduce) { .la-ellipse .la-ellipse__line, .la-ellipse .la-ellipse__fx-pegs, .la-ellipse .la-ellipse__fx-left, .la-ellipse .la-ellipse__fx-right, .la-ellipse .la-ellipse__fx-pencil { animation: none !important; } }
`

export function EllipseIcon({ size = 24, animate, className, ...props }: EllipseIconProps) {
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
      className={`la-ellipse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <ellipse className="la-ellipse__line" pathLength={1} cx="12" cy="12" rx="10" ry="6" />
      <g>
        <path className="la-ellipse__fx-left" strokeWidth="1.3" strokeLinecap="butt" d="M5.5 12h10" />
        <path className="la-ellipse__fx-right" strokeWidth="1.3" strokeLinecap="butt" d="M18.5 12h10" />
        <circle className="la-ellipse__fx-pegs" cx="5.5" cy="12" r="1.5" fill="currentColor" stroke="none" />
        <circle className="la-ellipse__fx-pegs" cx="18.5" cy="12" r="1.5" fill="currentColor" stroke="none" />
        <circle className="la-ellipse__fx-pencil" cx="12" cy="12" r="1.9" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default EllipseIcon
