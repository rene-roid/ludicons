import type { SVGProps } from 'react'

export interface ChartNoAxesCombinedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The columns carry the trend line: everything sinks to a low, flat start, then the columns shoot up one after another from left
// to right and each one lifts the stretch of line above it to its high.
// Line and columns are stand-ins while it plays: line edges pinned at one point and turned toward the next, columns dashed to
// length, and every column top keeps its distance to the line.
const css = `
.la-chart-no-axes-combined .la-chart-no-axes-combined__fx-l0, .la-chart-no-axes-combined .la-chart-no-axes-combined__fx-l1, .la-chart-no-axes-combined .la-chart-no-axes-combined__fx-l2, .la-chart-no-axes-combined .la-chart-no-axes-combined__fx-c0, .la-chart-no-axes-combined .la-chart-no-axes-combined__fx-c1, .la-chart-no-axes-combined .la-chart-no-axes-combined__fx-c2, .la-chart-no-axes-combined .la-chart-no-axes-combined__fx-c3, .la-chart-no-axes-combined .la-chart-no-axes-combined__fx-c4 { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-chart-no-axes-combined:hover .la-chart-no-axes-combined__real, .la-chart-no-axes-combined.la-on .la-chart-no-axes-combined__real { animation: la-chart-no-axes-combined-off 1.1s both; }
.la-chart-no-axes-combined:hover .la-chart-no-axes-combined__fx-l0, .la-chart-no-axes-combined.la-on .la-chart-no-axes-combined__fx-l0 { animation: la-chart-no-axes-combined-l0 1.1s linear both, la-chart-no-axes-combined-on 1.1s both; }
.la-chart-no-axes-combined:hover .la-chart-no-axes-combined__fx-l1, .la-chart-no-axes-combined.la-on .la-chart-no-axes-combined__fx-l1 { animation: la-chart-no-axes-combined-l1 1.1s linear both, la-chart-no-axes-combined-on 1.1s both; }
.la-chart-no-axes-combined:hover .la-chart-no-axes-combined__fx-l2, .la-chart-no-axes-combined.la-on .la-chart-no-axes-combined__fx-l2 { animation: la-chart-no-axes-combined-l2 1.1s linear both, la-chart-no-axes-combined-on 1.1s both; }
.la-chart-no-axes-combined:hover .la-chart-no-axes-combined__fx-c0, .la-chart-no-axes-combined.la-on .la-chart-no-axes-combined__fx-c0 { animation: la-chart-no-axes-combined-c0 1.1s linear both, la-chart-no-axes-combined-on 1.1s both; }
.la-chart-no-axes-combined:hover .la-chart-no-axes-combined__fx-c1, .la-chart-no-axes-combined.la-on .la-chart-no-axes-combined__fx-c1 { animation: la-chart-no-axes-combined-c1 1.1s linear both, la-chart-no-axes-combined-on 1.1s both; }
.la-chart-no-axes-combined:hover .la-chart-no-axes-combined__fx-c2, .la-chart-no-axes-combined.la-on .la-chart-no-axes-combined__fx-c2 { animation: la-chart-no-axes-combined-c2 1.1s linear both, la-chart-no-axes-combined-on 1.1s both; }
.la-chart-no-axes-combined:hover .la-chart-no-axes-combined__fx-c3, .la-chart-no-axes-combined.la-on .la-chart-no-axes-combined__fx-c3 { animation: la-chart-no-axes-combined-c3 1.1s linear both, la-chart-no-axes-combined-on 1.1s both; }
.la-chart-no-axes-combined:hover .la-chart-no-axes-combined__fx-c4, .la-chart-no-axes-combined.la-on .la-chart-no-axes-combined__fx-c4 { animation: la-chart-no-axes-combined-c4 1.1s linear both, la-chart-no-axes-combined-on 1.1s both; }
@keyframes la-chart-no-axes-combined-off {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.5% { opacity: 0; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 1; }
}
@keyframes la-chart-no-axes-combined-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.5% { opacity: 1; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 0; }
}
@keyframes la-chart-no-axes-combined-l0 {
  0% { transform: translate(2px, 15px) rotate(-44.8deg); stroke-dasharray: 9.86 40; }
  3.6% { transform: translate(2px, 14.97px) rotate(-43.7deg); stroke-dasharray: 9.68 40; }
  7.1% { transform: translate(2px, 14.86px) rotate(-39.8deg); stroke-dasharray: 9.11 40; }
  10.7% { transform: translate(2px, 14.68px) rotate(-31.6deg); stroke-dasharray: 8.22 40; }
  14.3% { transform: translate(2px, 14.46px) rotate(-20.1deg); stroke-dasharray: 7.46 40; }
  17.9% { transform: translate(2px, 14.3px) rotate(-9.8deg); stroke-dasharray: 7.1 40; }
  21.4% { transform: translate(2px, 14.22px) rotate(-4.4deg); stroke-dasharray: 7.02 40; }
  25%, 28.6% { transform: translate(2px, 14.2px) rotate(-3.3deg); stroke-dasharray: 7.01 40; }
  32.1% { transform: translate(2px, 14.46px) rotate(-5.4deg); stroke-dasharray: 7.03 40; }
  35.7% { transform: translate(2px, 14.76px) rotate(-7.8deg); stroke-dasharray: 7.07 40; }
  39.3% { transform: translate(2px, 14.89px) rotate(-28.9deg); stroke-dasharray: 7.99 40; }
  42.9% { transform: translate(2px, 14.96px) rotate(-38.6deg); stroke-dasharray: 8.96 40; }
  46.4% { transform: translate(2px, 14.98px) rotate(-42.2deg); stroke-dasharray: 9.45 40; }
  50% { transform: translate(2px, 15px) rotate(-43.8deg); stroke-dasharray: 9.69 40; }
  53.6% { transform: translate(2px, 15px) rotate(-44.5deg); stroke-dasharray: 9.81 40; }
  57.1% { transform: translate(2px, 15px) rotate(-44.7deg); stroke-dasharray: 9.85 40; }
  60.7%, 100% { transform: translate(2px, 15px) rotate(-44.8deg); stroke-dasharray: 9.86 40; }
}
@keyframes la-chart-no-axes-combined-l1 {
  0% { transform: translate(9px, 8.05px) rotate(44.3deg); stroke-dasharray: 5.59 40; }
  3.6% { transform: translate(9px, 8.28px) rotate(43.1deg); stroke-dasharray: 5.48 40; }
  7.1% { transform: translate(9px, 9.04px) rotate(38.9deg); stroke-dasharray: 5.14 40; }
  10.7% { transform: translate(9px, 10.36px) rotate(30.2deg); stroke-dasharray: 4.63 40; }
  14.3% { transform: translate(9px, 11.9px) rotate(17.9deg); stroke-dasharray: 4.2 40; }
  17.9% { transform: translate(9px, 13.08px) rotate(6.9deg); stroke-dasharray: 4.03 40; }
  21.4% { transform: translate(9px, 13.68px) rotate(1.2deg); stroke-dasharray: 4 40; }
  25%, 35.7% { transform: translate(9px, 13.8px) rotate(0deg); stroke-dasharray: 4 40; }
  39.3% { transform: translate(9px, 11.03px) rotate(34.7deg); stroke-dasharray: 4.86 40; }
  42.9% { transform: translate(9px, 9.37px) rotate(47.9deg); stroke-dasharray: 5.97 40; }
  46.4% { transform: translate(9px, 8.64px) rotate(52.2deg); stroke-dasharray: 6.53 40; }
  50% { transform: translate(9px, 8.29px) rotate(50.9deg); stroke-dasharray: 6.35 40; }
  53.6% { transform: translate(9px, 8.13px) rotate(47.7deg); stroke-dasharray: 5.94 40; }
  57.1% { transform: translate(9px, 8.06px) rotate(46deg); stroke-dasharray: 5.76 40; }
  60.7% { transform: translate(9px, 8.05px) rotate(45.1deg); stroke-dasharray: 5.66 40; }
  64.3% { transform: translate(9px, 8.05px) rotate(44.6deg); stroke-dasharray: 5.61 40; }
  67.9%, 100% { transform: translate(9px, 8.05px) rotate(44.3deg); stroke-dasharray: 5.59 40; }
}
@keyframes la-chart-no-axes-combined-l2 {
  0% { transform: translate(13px, 11.95px) rotate(-44.8deg); stroke-dasharray: 12.69 40; }
  3.6% { transform: translate(13px, 12.03px) rotate(-43.7deg); stroke-dasharray: 12.45 40; }
  7.1% { transform: translate(13px, 12.27px) rotate(-39.7deg); stroke-dasharray: 11.7 40; }
  10.7% { transform: translate(13px, 12.69px) rotate(-31.5deg); stroke-dasharray: 10.55 40; }
  14.3% { transform: translate(13px, 13.19px) rotate(-19.7deg); stroke-dasharray: 9.56 40; }
  17.9% { transform: translate(13px, 13.57px) rotate(-9.2deg); stroke-dasharray: 9.12 40; }
  21.4% { transform: translate(13px, 13.76px) rotate(-3.7deg); stroke-dasharray: 9.02 40; }
  25%, 46.4% { transform: translate(13px, 13.8px) rotate(-2.5deg); stroke-dasharray: 9.01 40; }
  50% { transform: translate(13px, 13.22px) rotate(1.1deg); stroke-dasharray: 9 40; }
  53.6% { transform: translate(13px, 12.52px) rotate(5.6deg); stroke-dasharray: 9.04 40; }
  57.1% { transform: translate(13px, 12.21px) rotate(7.6deg); stroke-dasharray: 9.08 40; }
  60.7% { transform: translate(13px, 12.06px) rotate(8.5deg); stroke-dasharray: 9.1 40; }
  64.3% { transform: translate(13px, 11.99px) rotate(5.7deg); stroke-dasharray: 9.04 40; }
  67.9% { transform: translate(13px, 11.96px) rotate(-25.2deg); stroke-dasharray: 9.95 40; }
  71.4% { transform: translate(13px, 11.95px) rotate(-37.2deg); stroke-dasharray: 11.29 40; }
  75% { transform: translate(13px, 11.95px) rotate(-41.7deg); stroke-dasharray: 12.06 40; }
  78.6% { transform: translate(13px, 11.95px) rotate(-43.6deg); stroke-dasharray: 12.44 40; }
  82.1% { transform: translate(13px, 11.95px) rotate(-44.5deg); stroke-dasharray: 12.61 40; }
  85.7% { transform: translate(13px, 11.95px) rotate(-44.8deg); stroke-dasharray: 12.68 40; }
  89.3%, 100% { transform: translate(13px, 11.95px) rotate(-44.8deg); stroke-dasharray: 12.69 40; }
}
@keyframes la-chart-no-axes-combined-c0 {
  0% { stroke-dasharray: 2.54 40; }
  3.6% { stroke-dasharray: 2.49 40; }
  7.1% { stroke-dasharray: 2.35 40; }
  10.7% { stroke-dasharray: 2.11 40; }
  14.3% { stroke-dasharray: 1.82 40; }
  17.9% { stroke-dasharray: 1.6 40; }
  21.4% { stroke-dasharray: 1.49 40; }
  25%, 28.6% { stroke-dasharray: 1.47 40; }
  32.1% { stroke-dasharray: 1.28 40; }
  35.7% { stroke-dasharray: 1.07 40; }
  39.3% { stroke-dasharray: 1.76 40; }
  42.9% { stroke-dasharray: 2.19 40; }
  46.4% { stroke-dasharray: 2.38 40; }
  50% { stroke-dasharray: 2.47 40; }
  53.6% { stroke-dasharray: 2.51 40; }
  57.1% { stroke-dasharray: 2.53 40; }
  60.7%, 100% { stroke-dasharray: 2.54 40; }
}
@keyframes la-chart-no-axes-combined-c1 {
  0% { stroke-dasharray: 6.34 40; }
  3.6% { stroke-dasharray: 6.15 40; }
  7.1% { stroke-dasharray: 5.52 40; }
  10.7% { stroke-dasharray: 4.41 40; }
  14.3% { stroke-dasharray: 3.12 40; }
  17.9% { stroke-dasharray: 2.13 40; }
  21.4% { stroke-dasharray: 1.63 40; }
  25%, 28.6% { stroke-dasharray: 1.53 40; }
  32.1% { stroke-dasharray: 1.49 40; }
  35.7% { stroke-dasharray: 1.45 40; }
  39.3% { stroke-dasharray: 3.8 40; }
  42.9% { stroke-dasharray: 5.22 40; }
  46.4% { stroke-dasharray: 5.84 40; }
  50% { stroke-dasharray: 6.14 40; }
  53.6% { stroke-dasharray: 6.28 40; }
  57.1% { stroke-dasharray: 6.33 40; }
  60.7%, 100% { stroke-dasharray: 6.34 40; }
}
@keyframes la-chart-no-axes-combined-c2 {
  0% { stroke-dasharray: 5 40; }
  3.6% { stroke-dasharray: 4.88 40; }
  7.1% { stroke-dasharray: 4.51 40; }
  10.7% { stroke-dasharray: 3.86 40; }
  14.3% { stroke-dasharray: 3.11 40; }
  17.9% { stroke-dasharray: 2.53 40; }
  21.4% { stroke-dasharray: 2.23 40; }
  25%, 35.7% { stroke-dasharray: 2.17 40; }
  39.3% { stroke-dasharray: 2.87 40; }
  42.9% { stroke-dasharray: 3.28 40; }
  46.4% { stroke-dasharray: 3.46 40; }
  50% { stroke-dasharray: 3.99 40; }
  53.6% { stroke-dasharray: 4.55 40; }
  57.1% { stroke-dasharray: 4.8 40; }
  60.7% { stroke-dasharray: 4.92 40; }
  64.3% { stroke-dasharray: 4.97 40; }
  67.9% { stroke-dasharray: 4.99 40; }
  71.4%, 100% { stroke-dasharray: 5 40; }
}
@keyframes la-chart-no-axes-combined-c3 {
  0% { stroke-dasharray: 6.36 40; }
  3.6% { stroke-dasharray: 6.17 40; }
  7.1% { stroke-dasharray: 5.55 40; }
  10.7% { stroke-dasharray: 4.47 40; }
  14.3% { stroke-dasharray: 3.22 40; }
  17.9% { stroke-dasharray: 2.25 40; }
  21.4% { stroke-dasharray: 1.76 40; }
  25%, 46.4% { stroke-dasharray: 1.66 40; }
  50% { stroke-dasharray: 2.05 40; }
  53.6% { stroke-dasharray: 2.51 40; }
  57.1% { stroke-dasharray: 2.72 40; }
  60.7% { stroke-dasharray: 2.82 40; }
  64.3% { stroke-dasharray: 3.04 40; }
  67.9% { stroke-dasharray: 4.78 40; }
  71.4% { stroke-dasharray: 5.65 40; }
  75% { stroke-dasharray: 6.05 40; }
  78.6% { stroke-dasharray: 6.24 40; }
  82.1% { stroke-dasharray: 6.32 40; }
  85.7%, 100% { stroke-dasharray: 6.36 40; }
}
@keyframes la-chart-no-axes-combined-c4 {
  0% { stroke-dasharray: 10.34 40; }
  3.6% { stroke-dasharray: 10 40; }
  7.1% { stroke-dasharray: 8.88 40; }
  10.7% { stroke-dasharray: 6.92 40; }
  14.3% { stroke-dasharray: 4.66 40; }
  17.9% { stroke-dasharray: 2.9 40; }
  21.4% { stroke-dasharray: 2.02 40; }
  25%, 46.4% { stroke-dasharray: 1.84 40; }
  50% { stroke-dasharray: 1.97 40; }
  53.6% { stroke-dasharray: 2.13 40; }
  57.1% { stroke-dasharray: 2.2 40; }
  60.7% { stroke-dasharray: 2.23 40; }
  64.3% { stroke-dasharray: 2.65 40; }
  67.9% { stroke-dasharray: 6.67 40; }
  71.4% { stroke-dasharray: 8.69 40; }
  75% { stroke-dasharray: 9.62 40; }
  78.6% { stroke-dasharray: 10.06 40; }
  82.1% { stroke-dasharray: 10.25 40; }
  85.7% { stroke-dasharray: 10.33 40; }
  89.3%, 100% { stroke-dasharray: 10.34 40; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-no-axes-combined .la-chart-no-axes-combined__real, .la-chart-no-axes-combined .la-chart-no-axes-combined__fx-l0, .la-chart-no-axes-combined .la-chart-no-axes-combined__fx-l1, .la-chart-no-axes-combined .la-chart-no-axes-combined__fx-l2, .la-chart-no-axes-combined .la-chart-no-axes-combined__fx-c0, .la-chart-no-axes-combined .la-chart-no-axes-combined__fx-c1, .la-chart-no-axes-combined .la-chart-no-axes-combined__fx-c2, .la-chart-no-axes-combined .la-chart-no-axes-combined__fx-c3, .la-chart-no-axes-combined .la-chart-no-axes-combined__fx-c4 { animation: none !important; } }
`

export function ChartNoAxesCombinedIcon({ size = 24, animate, className, ...props }: ChartNoAxesCombinedIconProps) {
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
      className={`la-chart-no-axes-combined${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-chart-no-axes-combined__real">
      <path d="M4 18.463V21" />
      <path d="M8 14.656V21" />
      <path d="M12 16v5" />
      <path d="M16 14.639V21" />
      <path d="M20 10.656V21" />
      <path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" />
      </g>
      <path className="la-chart-no-axes-combined__fx-l0" d="M0 0h20" />
      <path className="la-chart-no-axes-combined__fx-l1" d="M0 0h20" />
      <path className="la-chart-no-axes-combined__fx-l2" d="M0 0h20" />
      <path className="la-chart-no-axes-combined__fx-c0" d="M4 21V1" />
      <path className="la-chart-no-axes-combined__fx-c1" d="M8 21V1" />
      <path className="la-chart-no-axes-combined__fx-c2" d="M12 21V1" />
      <path className="la-chart-no-axes-combined__fx-c3" d="M16 21V1" />
      <path className="la-chart-no-axes-combined__fx-c4" d="M20 21V1" />
    </svg>
  )
}

export default ChartNoAxesCombinedIcon
