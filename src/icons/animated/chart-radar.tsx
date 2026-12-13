import type { SVGProps } from 'react'

export interface ChartRadarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scored again: the profile is pulled in along the spokes to half its size, holds a beat, then each corner shoots back
// out along its own spoke to its score, one after another round the web from the top, the outline stretching after it.
// The outline is five stand-in edges (round caps make the round joins): each is pinned at one corner, turned toward
// the next and its dash length set to the distance, sampled every 2% while a corner moves (the uniform pull-in is exact).
const css = `
.la-chart-radar .la-chart-radar__fx-br-r, .la-chart-radar .la-chart-radar__fx-r-t, .la-chart-radar .la-chart-radar__fx-t-l, .la-chart-radar .la-chart-radar__fx-l-bl, .la-chart-radar .la-chart-radar__fx-bl-br { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-chart-radar:hover .la-chart-radar__real, .la-chart-radar.la-on .la-chart-radar__real { animation: la-chart-radar-off 1s both; }
.la-chart-radar:hover .la-chart-radar__fx-br-r, .la-chart-radar.la-on .la-chart-radar__fx-br-r { animation: la-chart-radar-br-r 1s both, la-chart-radar-on 1s both; }
.la-chart-radar:hover .la-chart-radar__fx-r-t, .la-chart-radar.la-on .la-chart-radar__fx-r-t { animation: la-chart-radar-r-t 1s both, la-chart-radar-on 1s both; }
.la-chart-radar:hover .la-chart-radar__fx-t-l, .la-chart-radar.la-on .la-chart-radar__fx-t-l { animation: la-chart-radar-t-l 1s both, la-chart-radar-on 1s both; }
.la-chart-radar:hover .la-chart-radar__fx-l-bl, .la-chart-radar.la-on .la-chart-radar__fx-l-bl { animation: la-chart-radar-l-bl 1s both, la-chart-radar-on 1s both; }
.la-chart-radar:hover .la-chart-radar__fx-bl-br, .la-chart-radar.la-on .la-chart-radar__fx-bl-br { animation: la-chart-radar-bl-br 1s both, la-chart-radar-on 1s both; }
@keyframes la-chart-radar-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-radar-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-radar-br-r {
  0% { transform: translate(16px, 18px) rotate(-69.209deg); stroke-dasharray: 8.691 40; animation-timing-function: ease-in-out; }
  24%, 38% { transform: translate(14px, 15px) rotate(-69.209deg); stroke-dasharray: 4.345 40; animation-timing-function: linear; }
  40% { transform: translate(14px, 15px) rotate(-54.528deg); stroke-dasharray: 5.622 40; animation-timing-function: linear; }
  42% { transform: translate(14px, 15px) rotate(-48.971deg); stroke-dasharray: 6.457 40; animation-timing-function: linear; }
  44% { transform: translate(14px, 15px) rotate(-46.855deg); stroke-dasharray: 6.863 40; animation-timing-function: linear; }
  46% { transform: translate(14.971px, 16.456px) rotate(-58.909deg); stroke-dasharray: 7.623 40; animation-timing-function: linear; }
  48% { transform: translate(15.522px, 17.283px) rotate(-64.715deg); stroke-dasharray: 8.169 40; animation-timing-function: linear; }
  50% { transform: translate(15.779px, 17.668px) rotate(-67.148deg); stroke-dasharray: 8.449 40; animation-timing-function: linear; }
  52% { transform: translate(15.9px, 17.85px) rotate(-68.255deg); stroke-dasharray: 8.584 40; animation-timing-function: linear; }
  54% { transform: translate(15.958px, 17.938px) rotate(-68.804deg); stroke-dasharray: 8.648 40; animation-timing-function: linear; }
  56% { transform: translate(15.986px, 17.979px) rotate(-69.073deg); stroke-dasharray: 8.676 40; animation-timing-function: linear; }
  58% { transform: translate(15.997px, 17.996px) rotate(-69.182deg); stroke-dasharray: 8.688 40; animation-timing-function: linear; }
  60%, 100% { transform: translate(16px, 18px) rotate(-69.209deg); stroke-dasharray: 8.691 40 }
}
@keyframes la-chart-radar-r-t {
  0% { transform: translate(19.085px, 9.875px) rotate(-140.831deg); stroke-dasharray: 9.139 40; animation-timing-function: ease-in-out; }
  24%, 32% { transform: translate(15.543px, 10.938px) rotate(-140.831deg); stroke-dasharray: 4.569 40; animation-timing-function: linear; }
  34% { transform: translate(15.543px, 10.938px) rotate(-126.411deg); stroke-dasharray: 5.968 40; animation-timing-function: linear; }
  36% { transform: translate(15.543px, 10.938px) rotate(-121.019deg); stroke-dasharray: 6.874 40; animation-timing-function: linear; }
  38% { transform: translate(15.543px, 10.938px) rotate(-118.973deg); stroke-dasharray: 7.313 40; animation-timing-function: linear; }
  40% { transform: translate(17.262px, 10.422px) rotate(-130.686deg); stroke-dasharray: 8.072 40; animation-timing-function: linear; }
  42% { transform: translate(18.239px, 10.129px) rotate(-136.387deg); stroke-dasharray: 8.617 40; animation-timing-function: linear; }
  44% { transform: translate(18.693px, 9.992px) rotate(-138.79deg); stroke-dasharray: 8.897 40; animation-timing-function: linear; }
  46% { transform: translate(18.908px, 9.928px) rotate(-139.885deg); stroke-dasharray: 9.033 40; animation-timing-function: linear; }
  48% { transform: translate(19.011px, 9.897px) rotate(-140.43deg); stroke-dasharray: 9.096 40; animation-timing-function: linear; }
  50% { transform: translate(19.06px, 9.882px) rotate(-140.696deg); stroke-dasharray: 9.124 40; animation-timing-function: linear; }
  52% { transform: translate(19.08px, 9.876px) rotate(-140.805deg); stroke-dasharray: 9.136 40; animation-timing-function: linear; }
  54%, 100% { transform: translate(19.085px, 9.875px) rotate(-140.831deg); stroke-dasharray: 9.139 40 }
}
@keyframes la-chart-radar-t-l {
  0% { transform: translate(12px, 4.103px) rotate(147.948deg); stroke-dasharray: 10.061 40; animation-timing-function: ease-in-out; }
  24%, 32% { transform: translate(12px, 8.052px) rotate(147.948deg); stroke-dasharray: 5.03 40; animation-timing-function: linear; }
  34% { transform: translate(12px, 6.135px) rotate(132.91deg); stroke-dasharray: 6.262 40; animation-timing-function: linear; }
  36% { transform: translate(12px, 5.046px) rotate(126.918deg); stroke-dasharray: 7.098 40; animation-timing-function: linear; }
  38% { transform: translate(12px, 4.54px) rotate(124.595deg); stroke-dasharray: 7.509 40; animation-timing-function: linear; }
  40% { transform: translate(12px, 4.301px) rotate(123.587deg); stroke-dasharray: 7.707 40; animation-timing-function: linear; }
  42% { transform: translate(12px, 4.185px) rotate(123.117deg); stroke-dasharray: 7.804 40; animation-timing-function: linear; }
  44% { transform: translate(12px, 4.131px) rotate(122.9deg); stroke-dasharray: 7.849 40; animation-timing-function: linear; }
  46% { transform: translate(12px, 4.108px) rotate(122.812deg); stroke-dasharray: 7.868 40; animation-timing-function: linear; }
  48% { transform: translate(12px, 4.103px) rotate(122.791deg); stroke-dasharray: 7.872 40; animation-timing-function: linear; }
  50% { transform: translate(12px, 4.103px) rotate(122.791deg); stroke-dasharray: 7.872 40; animation-timing-function: linear; }
  52% { transform: translate(12px, 4.103px) rotate(122.791deg); stroke-dasharray: 7.872 40; animation-timing-function: linear; }
  54% { transform: translate(12px, 4.103px) rotate(122.791deg); stroke-dasharray: 7.872 40; animation-timing-function: linear; }
  56% { transform: translate(12px, 4.103px) rotate(122.791deg); stroke-dasharray: 7.872 40; animation-timing-function: linear; }
  58% { transform: translate(12px, 4.103px) rotate(136.563deg); stroke-dasharray: 8.722 40; animation-timing-function: linear; }
  60% { transform: translate(12px, 4.103px) rotate(143.066deg); stroke-dasharray: 9.394 40; animation-timing-function: linear; }
  62% { transform: translate(12px, 4.103px) rotate(145.772deg); stroke-dasharray: 9.743 40; animation-timing-function: linear; }
  64% { transform: translate(12px, 4.103px) rotate(146.98deg); stroke-dasharray: 9.915 40; animation-timing-function: linear; }
  66% { transform: translate(12px, 4.103px) rotate(147.55deg); stroke-dasharray: 10 40; animation-timing-function: linear; }
  68% { transform: translate(12px, 4.103px) rotate(147.814deg); stroke-dasharray: 10.04 40; animation-timing-function: linear; }
  70% { transform: translate(12px, 4.103px) rotate(147.922deg); stroke-dasharray: 10.057 40; animation-timing-function: linear; }
  72%, 100% { transform: translate(12px, 4.103px) rotate(147.948deg); stroke-dasharray: 10.061 40 }
}
@keyframes la-chart-radar-l-bl {
  0% { transform: translate(3.473px, 9.442px) rotate(73.152deg); stroke-dasharray: 11.027 40; animation-timing-function: ease-in-out; }
  24%, 50% { transform: translate(7.736px, 10.721px) rotate(73.152deg); stroke-dasharray: 5.514 40; animation-timing-function: linear; }
  52% { transform: translate(7.736px, 10.721px) rotate(87.589deg); stroke-dasharray: 7.224 40; animation-timing-function: linear; }
  54% { transform: translate(7.736px, 10.721px) rotate(92.964deg); stroke-dasharray: 8.331 40; animation-timing-function: linear; }
  56% { transform: translate(7.736px, 10.721px) rotate(95deg); stroke-dasharray: 8.867 40; animation-timing-function: linear; }
  58% { transform: translate(5.667px, 10.1px) rotate(83.318deg); stroke-dasharray: 9.762 40; animation-timing-function: linear; }
  60% { transform: translate(4.491px, 9.748px) rotate(77.611deg); stroke-dasharray: 10.408 40; animation-timing-function: linear; }
  62% { transform: translate(3.944px, 9.583px) rotate(75.202deg); stroke-dasharray: 10.741 40; animation-timing-function: linear; }
  64% { transform: translate(3.686px, 9.506px) rotate(74.102deg); stroke-dasharray: 10.902 40; animation-timing-function: linear; }
  66% { transform: translate(3.562px, 9.469px) rotate(73.555deg); stroke-dasharray: 10.976 40; animation-timing-function: linear; }
  68% { transform: translate(3.503px, 9.451px) rotate(73.288deg); stroke-dasharray: 11.01 40; animation-timing-function: linear; }
  70% { transform: translate(3.479px, 9.444px) rotate(73.179deg); stroke-dasharray: 11.024 40; animation-timing-function: linear; }
  72%, 100% { transform: translate(3.473px, 9.442px) rotate(73.152deg); stroke-dasharray: 11.027 40 }
}
@keyframes la-chart-radar-bl-br {
  0% { transform: translate(6.669px, 19.996px) rotate(-12.074deg); stroke-dasharray: 9.542 40; animation-timing-function: ease-in-out; }
  24%, 44% { transform: translate(9.335px, 15.998px) rotate(-12.074deg); stroke-dasharray: 4.771 40; animation-timing-function: linear; }
  46% { transform: translate(9.335px, 15.998px) rotate(4.65deg); stroke-dasharray: 5.655 40; animation-timing-function: linear; }
  48% { transform: translate(9.335px, 15.998px) rotate(11.735deg); stroke-dasharray: 6.32 40; animation-timing-function: linear; }
  50% { transform: translate(9.335px, 15.998px) rotate(14.531deg); stroke-dasharray: 6.657 40; animation-timing-function: linear; }
  52% { transform: translate(8.04px, 17.939px) rotate(-0.65deg); stroke-dasharray: 7.86 40; animation-timing-function: linear; }
  54% { transform: translate(7.306px, 19.041px) rotate(-7.267deg); stroke-dasharray: 8.723 40; animation-timing-function: linear; }
  56% { transform: translate(6.964px, 19.554px) rotate(-9.903deg); stroke-dasharray: 9.159 40; animation-timing-function: linear; }
  58% { transform: translate(6.802px, 19.796px) rotate(-11.076deg); stroke-dasharray: 9.369 40; animation-timing-function: linear; }
  60% { transform: translate(6.724px, 19.913px) rotate(-11.653deg); stroke-dasharray: 9.471 40; animation-timing-function: linear; }
  62% { transform: translate(6.688px, 19.968px) rotate(-11.933deg); stroke-dasharray: 9.518 40; animation-timing-function: linear; }
  64% { transform: translate(6.673px, 19.991px) rotate(-12.047deg); stroke-dasharray: 9.537 40; animation-timing-function: linear; }
  66%, 100% { transform: translate(6.669px, 19.996px) rotate(-12.074deg); stroke-dasharray: 9.542 40 }
}
@media (prefers-reduced-motion: reduce) { .la-chart-radar .la-chart-radar__real, .la-chart-radar .la-chart-radar__fx-br-r, .la-chart-radar .la-chart-radar__fx-r-t, .la-chart-radar .la-chart-radar__fx-t-l, .la-chart-radar .la-chart-radar__fx-l-bl, .la-chart-radar .la-chart-radar__fx-bl-br { animation: none !important; } }
`

export function ChartRadarIcon({ size = 24, animate, className, ...props }: ChartRadarIconProps) {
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
      className={`la-chart-radar${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 2v10" />
      <path className="la-chart-radar__real" d="m16 18 3.085-8.125L12 4.103 3.473 9.442l3.196 10.554z" />
      <path d="m2 9 10 3 6 9" />
      <path d="m6 21 6-9 10-3" />
      <path className="la-chart-radar__fx-br-r" d="M0 0h14" />
      <path className="la-chart-radar__fx-r-t" d="M0 0h14" />
      <path className="la-chart-radar__fx-t-l" d="M0 0h14" />
      <path className="la-chart-radar__fx-l-bl" d="M0 0h14" />
      <path className="la-chart-radar__fx-bl-br" d="M0 0h14" />
    </svg>
  )
}

export default ChartRadarIcon
