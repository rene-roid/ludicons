import type { SVGProps } from 'react'

export interface ChartAreaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A surge rolls through the data: the values drop and a peak rises at the left, travels across the area from point to point,
// and ends as the high on the right, leaving the original values behind it.
// The outline is swapped for stand-in edges (round caps = round joins), each pinned at one point, turned toward the next
// and as long as the distance between them, so the stroke never distorts.
const css = `
.la-chart-area .la-chart-area__fx-base, .la-chart-area .la-chart-area__fx-left, .la-chart-area .la-chart-area__fx-a, .la-chart-area .la-chart-area__fx-b, .la-chart-area .la-chart-area__fx-c, .la-chart-area .la-chart-area__fx-d, .la-chart-area .la-chart-area__fx-right { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-chart-area:hover .la-chart-area__real, .la-chart-area.la-on .la-chart-area__real { animation: la-chart-area-off 1.1s both; }
.la-chart-area:hover .la-chart-area__fx-base, .la-chart-area.la-on .la-chart-area__fx-base { animation: la-chart-area-on 1.1s both; }
.la-chart-area:hover .la-chart-area__fx-left, .la-chart-area.la-on .la-chart-area__fx-left { animation: la-chart-area-left 1.1s linear both, la-chart-area-on 1.1s both; }
.la-chart-area:hover .la-chart-area__fx-a, .la-chart-area.la-on .la-chart-area__fx-a { animation: la-chart-area-a 1.1s linear both, la-chart-area-on 1.1s both; }
.la-chart-area:hover .la-chart-area__fx-b, .la-chart-area.la-on .la-chart-area__fx-b { animation: la-chart-area-b 1.1s linear both, la-chart-area-on 1.1s both; }
.la-chart-area:hover .la-chart-area__fx-c, .la-chart-area.la-on .la-chart-area__fx-c { animation: la-chart-area-c 1.1s linear both, la-chart-area-on 1.1s both; }
.la-chart-area:hover .la-chart-area__fx-d, .la-chart-area.la-on .la-chart-area__fx-d { animation: la-chart-area-d 1.1s linear both, la-chart-area-on 1.1s both; }
.la-chart-area:hover .la-chart-area__fx-right, .la-chart-area.la-on .la-chart-area__fx-right { animation: la-chart-area-right 1.1s linear both, la-chart-area-on 1.1s both; }
@keyframes la-chart-area-off {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.5% { opacity: 0; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 1; }
}
@keyframes la-chart-area-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.5% { opacity: 1; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 0; }
}
@keyframes la-chart-area-left {
  0% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 4 40; }
  3.6% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 4.17 40; }
  7.1% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 4.7 40; }
  10.7% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 5.62 40; }
  14.3% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 6.57 40; }
  17.9% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 7.18 40; }
  21.4%, 28.6% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 7.4 40; }
  32.1% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 7.31 40; }
  35.7% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 6.7 40; }
  39.3% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 5.44 40; }
  42.9% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 3.87 40; }
  46.4% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 2.67 40; }
  50% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 2.08 40; }
  53.6%, 71.4% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 2 40; }
  75% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 2.89 40; }
  78.6% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 3.51 40; }
  82.1% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 3.78 40; }
  85.7% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 3.91 40; }
  89.3% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 3.97 40; }
  92.9% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 3.99 40; }
  96.4%, 100% { transform: translate(7px, 15px) rotate(-90deg); stroke-dasharray: 4 40; }
}
@keyframes la-chart-area-a {
  0% { transform: translate(7px, 11px) rotate(-43.8deg); stroke-dasharray: 3.47 40; }
  3.6% { transform: translate(7px, 10.83px) rotate(-40.5deg); stroke-dasharray: 3.29 40; }
  7.1% { transform: translate(7px, 10.3px) rotate(-27.2deg); stroke-dasharray: 2.81 40; }
  10.7% { transform: translate(7px, 9.38px) rotate(3.8deg); stroke-dasharray: 2.51 40; }
  14.3% { transform: translate(7px, 8.43px) rotate(33.8deg); stroke-dasharray: 3.01 40; }
  17.9% { transform: translate(7px, 7.82px) rotate(46.7deg); stroke-dasharray: 3.64 40; }
  21.4% { transform: translate(7px, 7.6px) rotate(50.1deg); stroke-dasharray: 3.9 40; }
  25% { transform: translate(7px, 7.6px) rotate(50.2deg); stroke-dasharray: 3.91 40; }
  28.6% { transform: translate(7px, 7.6px) rotate(50.1deg); stroke-dasharray: 3.9 40; }
  32.1% { transform: translate(7px, 7.69px) rotate(43.4deg); stroke-dasharray: 3.44 40; }
  35.7% { transform: translate(7px, 8.3px) rotate(5.1deg); stroke-dasharray: 2.51 40; }
  39.3% { transform: translate(7px, 9.56px) rotate(-50.1deg); stroke-dasharray: 3.9 40; }
  42.9% { transform: translate(7px, 11.13px) rotate(-66.8deg); stroke-dasharray: 6.34 40; }
  46.4% { transform: translate(7px, 12.33px) rotate(-71.2deg); stroke-dasharray: 7.74 40; }
  50% { transform: translate(7px, 12.92px) rotate(-72.5deg); stroke-dasharray: 8.31 40; }
  53.6% { transform: translate(7px, 13px) rotate(-72.4deg); stroke-dasharray: 8.29 40; }
  57.1% { transform: translate(7px, 13px) rotate(-70deg); stroke-dasharray: 7.31 40; }
  60.7% { transform: translate(7px, 13px) rotate(-61.6deg); stroke-dasharray: 5.25 40; }
  64.3% { transform: translate(7px, 13px) rotate(-41.7deg); stroke-dasharray: 3.35 40; }
  67.9% { transform: translate(7px, 13px) rotate(-21.3deg); stroke-dasharray: 2.68 40; }
  71.4% { transform: translate(7px, 13px) rotate(-32.8deg); stroke-dasharray: 2.97 40; }
  75% { transform: translate(7px, 12.11px) rotate(-41.8deg); stroke-dasharray: 3.35 40; }
  78.6% { transform: translate(7px, 11.49px) rotate(-43deg); stroke-dasharray: 3.42 40; }
  82.1% { transform: translate(7px, 11.22px) rotate(-43.5deg); stroke-dasharray: 3.45 40; }
  85.7% { transform: translate(7px, 11.09px) rotate(-43.8deg); stroke-dasharray: 3.46 40; }
  89.3% { transform: translate(7px, 11.03px) rotate(-43.9deg); stroke-dasharray: 3.47 40; }
  92.9% { transform: translate(7px, 11.01px) rotate(-43.9deg); stroke-dasharray: 3.47 40; }
  96.4%, 100% { transform: translate(7px, 11px) rotate(-43.8deg); stroke-dasharray: 3.47 40; }
}
@keyframes la-chart-area-b {
  0% { transform: translate(9.5px, 8.6px) rotate(43.5deg); stroke-dasharray: 5.52 40; }
  3.6% { transform: translate(9.5px, 8.7px) rotate(43.1deg); stroke-dasharray: 5.48 40; }
  7.1% { transform: translate(9.5px, 9.01px) rotate(41.8deg); stroke-dasharray: 5.36 40; }
  10.7% { transform: translate(9.5px, 9.55px) rotate(39.3deg); stroke-dasharray: 5.17 40; }
  14.3% { transform: translate(9.5px, 10.11px) rotate(36.6deg); stroke-dasharray: 4.98 40; }
  17.9% { transform: translate(9.5px, 10.47px) rotate(34.7deg); stroke-dasharray: 4.87 40; }
  21.4%, 25% { transform: translate(9.5px, 10.6px) rotate(34deg); stroke-dasharray: 4.83 40; }
  28.6% { transform: translate(9.5px, 10.59px) rotate(34.1deg); stroke-dasharray: 4.83 40; }
  32.1% { transform: translate(9.5px, 10.05px) rotate(39.1deg); stroke-dasharray: 5.16 40; }
  35.7% { transform: translate(9.5px, 8.52px) rotate(50.1deg); stroke-dasharray: 6.23 40; }
  39.3% { transform: translate(9.5px, 6.56px) rotate(59.3deg); stroke-dasharray: 7.83 40; }
  42.9% { transform: translate(9.5px, 5.31px) rotate(63.3deg); stroke-dasharray: 8.91 40; }
  46.4% { transform: translate(9.5px, 5px) rotate(62.1deg); stroke-dasharray: 8.54 40; }
  50% { transform: translate(9.5px, 5px) rotate(54.5deg); stroke-dasharray: 6.89 40; }
  53.6% { transform: translate(9.5px, 5.1px) rotate(35.6deg); stroke-dasharray: 4.92 40; }
  57.1% { transform: translate(9.5px, 6.13px) rotate(-2.5deg); stroke-dasharray: 4 40; }
  60.7% { transform: translate(9.5px, 8.38px) rotate(-39.7deg); stroke-dasharray: 5.2 40; }
  64.3% { transform: translate(9.5px, 10.77px) rotate(-55.3deg); stroke-dasharray: 7.02 40; }
  67.9% { transform: translate(9.5px, 12.03px) rotate(-60.3deg); stroke-dasharray: 8.07 40; }
  71.4% { transform: translate(9.5px, 11.39px) rotate(-56.2deg); stroke-dasharray: 7.18 40; }
  75% { transform: translate(9.5px, 9.87px) rotate(-40.1deg); stroke-dasharray: 5.23 40; }
  78.6% { transform: translate(9.5px, 9.16px) rotate(-13.3deg); stroke-dasharray: 4.11 40; }
  82.1% { transform: translate(9.5px, 8.85px) rotate(16.8deg); stroke-dasharray: 4.18 40; }
  85.7% { transform: translate(9.5px, 8.69px) rotate(35deg); stroke-dasharray: 4.88 40; }
  89.3% { transform: translate(9.5px, 8.62px) rotate(42.2deg); stroke-dasharray: 5.4 40; }
  92.9%, 100% { transform: translate(9.5px, 8.6px) rotate(43.5deg); stroke-dasharray: 5.52 40; }
}
@keyframes la-chart-area-c {
  0% { transform: translate(13.5px, 12.4px) rotate(-44.1deg); stroke-dasharray: 6.68 40; }
  3.6% { transform: translate(13.5px, 12.44px) rotate(-42.7deg); stroke-dasharray: 6.53 40; }
  7.1% { transform: translate(13.5px, 12.59px) rotate(-37.7deg); stroke-dasharray: 6.07 40; }
  10.7% { transform: translate(13.5px, 12.83px) rotate(-27.4deg); stroke-dasharray: 5.41 40; }
  14.3% { transform: translate(13.5px, 13.08px) rotate(-14.2deg); stroke-dasharray: 4.95 40; }
  17.9% { transform: translate(13.5px, 13.24px) rotate(-4.7deg); stroke-dasharray: 4.82 40; }
  21.4% { transform: translate(13.5px, 13.3px) rotate(-1.3deg); stroke-dasharray: 4.8 40; }
  25%, 39.3% { transform: translate(13.5px, 13.3px) rotate(-1.2deg); stroke-dasharray: 4.8 40; }
  42.9% { transform: translate(13.5px, 13.27px) rotate(-0.9deg); stroke-dasharray: 4.8 40; }
  46.4% { transform: translate(13.5px, 12.54px) rotate(7.8deg); stroke-dasharray: 4.85 40; }
  50% { transform: translate(13.5px, 10.61px) rotate(28.3deg); stroke-dasharray: 5.45 40; }
  53.6% { transform: translate(13.5px, 7.97px) rotate(47.5deg); stroke-dasharray: 7.1 40; }
  57.1% { transform: translate(13.5px, 5.96px) rotate(53.4deg); stroke-dasharray: 8.05 40; }
  60.7% { transform: translate(13.5px, 5.06px) rotate(47.5deg); stroke-dasharray: 7.11 40; }
  64.3% { transform: translate(13.5px, 5px) rotate(40.3deg); stroke-dasharray: 6.3 40; }
  67.9% { transform: translate(13.5px, 5.02px) rotate(35.5deg); stroke-dasharray: 5.89 40; }
  71.4% { transform: translate(13.5px, 5.42px) rotate(29.2deg); stroke-dasharray: 5.5 40; }
  75% { transform: translate(13.5px, 6.5px) rotate(16.4deg); stroke-dasharray: 5 40; }
  78.6% { transform: translate(13.5px, 8.22px) rotate(-4.8deg); stroke-dasharray: 4.82 40; }
  82.1% { transform: translate(13.5px, 10.05px) rotate(-25.5deg); stroke-dasharray: 5.32 40; }
  85.7% { transform: translate(13.5px, 11.5px) rotate(-38deg); stroke-dasharray: 6.09 40; }
  89.3% { transform: translate(13.5px, 12.25px) rotate(-43.1deg); stroke-dasharray: 6.58 40; }
  92.9%, 100% { transform: translate(13.5px, 12.4px) rotate(-44.1deg); stroke-dasharray: 6.68 40; }
}
@keyframes la-chart-area-d {
  0% { transform: translate(18.3px, 7.75px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
  3.6% { transform: translate(18.3px, 8.02px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
  7.1% { transform: translate(18.3px, 8.88px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
  10.7% { transform: translate(18.3px, 10.34px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
  14.3% { transform: translate(18.3px, 11.86px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
  17.9% { transform: translate(18.3px, 12.85px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
  21.4% { transform: translate(18.3px, 13.19px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
  25%, 53.6% { transform: translate(18.3px, 13.2px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
  57.1% { transform: translate(18.3px, 12.42px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
  60.7% { transform: translate(18.3px, 10.3px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
  64.3% { transform: translate(18.3px, 9.08px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
  67.9% { transform: translate(18.3px, 8.44px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
  71.4% { transform: translate(18.3px, 8.1px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
  75% { transform: translate(18.3px, 7.91px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
  78.6% { transform: translate(18.3px, 7.81px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
  82.1% { transform: translate(18.3px, 7.76px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
  85.7%, 100% { transform: translate(18.3px, 7.75px) rotate(32.7deg); stroke-dasharray: 0.83 40; }
}
@keyframes la-chart-area-right {
  0% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 6.8 40; }
  3.6% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 6.53 40; }
  7.1% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 5.67 40; }
  10.7% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 4.21 40; }
  14.3% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 2.69 40; }
  17.9% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 1.7 40; }
  21.4% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 1.36 40; }
  25%, 53.6% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 1.35 40; }
  57.1% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 2.13 40; }
  60.7% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 4.25 40; }
  64.3% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 5.47 40; }
  67.9% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 6.11 40; }
  71.4% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 6.45 40; }
  75% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 6.64 40; }
  78.6% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 6.74 40; }
  82.1% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 6.79 40; }
  85.7%, 100% { transform: translate(19px, 15px) rotate(-90deg); stroke-dasharray: 6.8 40; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-area .la-chart-area__real, .la-chart-area .la-chart-area__fx-base, .la-chart-area .la-chart-area__fx-left, .la-chart-area .la-chart-area__fx-a, .la-chart-area .la-chart-area__fx-b, .la-chart-area .la-chart-area__fx-c, .la-chart-area .la-chart-area__fx-d, .la-chart-area .la-chart-area__fx-right { animation: none !important; } }
`

export function ChartAreaIcon({ size = 24, animate, className, ...props }: ChartAreaIconProps) {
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
      className={`la-chart-area${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-chart-area__real" d="M7 11.207a.5.5 0 0 1 .146-.353l2-2a.5.5 0 0 1 .708 0l3.292 3.292a.5.5 0 0 0 .708 0l4.292-4.292a.5.5 0 0 1 .854.353V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z" />
      <path className="la-chart-area__fx-base" d="M19 15v1a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-1" />
      <path className="la-chart-area__fx-left" d="M0 0h20" />
      <path className="la-chart-area__fx-a" d="M0 0h20" />
      <path className="la-chart-area__fx-b" d="M0 0h20" />
      <path className="la-chart-area__fx-c" d="M0 0h20" />
      <path className="la-chart-area__fx-d" d="M0 0h20" />
      <path className="la-chart-area__fx-right" d="M0 0h20" />
    </svg>
  )
}

export default ChartAreaIcon
