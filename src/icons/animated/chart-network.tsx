import type { SVGProps } from 'react'

export interface ChartNetworkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The word spreads: the first node lights up, big and solid, and passes it along its link to the next, and that one
// to the next, until it runs off the open end, where a whole new node pops up; then the network calms down again,
// one by one, and the newcomer goes.
const css = `
.la-chart-network .la-chart-network__fx-bead-a, .la-chart-network .la-chart-network__fx-bead-b, .la-chart-network .la-chart-network__fx-bead-c, .la-chart-network .la-chart-network__fx-new { opacity: 0; }
.la-chart-network .la-chart-network__node-a { transform-box: fill-box; transform-origin: center; }
.la-chart-network .la-chart-network__node-b { transform-box: fill-box; transform-origin: center; }
.la-chart-network .la-chart-network__node-c { transform-box: fill-box; transform-origin: center; }
.la-chart-network .la-chart-network__fx-new { transform-box: fill-box; transform-origin: center; }
.la-chart-network:hover .la-chart-network__node-a, .la-chart-network.la-on .la-chart-network__node-a { animation: la-chart-network-node-a 1.2s both; }
.la-chart-network:hover .la-chart-network__node-b, .la-chart-network.la-on .la-chart-network__node-b { animation: la-chart-network-node-b 1.2s both; }
.la-chart-network:hover .la-chart-network__node-c, .la-chart-network.la-on .la-chart-network__node-c { animation: la-chart-network-node-c 1.2s both; }
.la-chart-network:hover .la-chart-network__fx-bead-a, .la-chart-network.la-on .la-chart-network__fx-bead-a { animation: la-chart-network-bead-a 1.2s both; }
.la-chart-network:hover .la-chart-network__fx-bead-b, .la-chart-network.la-on .la-chart-network__fx-bead-b { animation: la-chart-network-bead-b 1.2s both; }
.la-chart-network:hover .la-chart-network__fx-bead-c, .la-chart-network.la-on .la-chart-network__fx-bead-c { animation: la-chart-network-bead-c 1.2s both; }
.la-chart-network:hover .la-chart-network__fx-new, .la-chart-network.la-on .la-chart-network__fx-new { animation: la-chart-network-new 1.2s both; }
@keyframes la-chart-network-node-a {
  0%, 5% { transform: none; fill: transparent; animation-timing-function: steps(1, end); }
  5.17% { transform: none; fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.5% { transform: scale(1.32); fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.33%, 75% { transform: scale(1.12); fill: currentColor; animation-timing-function: steps(1, end); }
  75.17% { transform: scale(1.12); fill: transparent; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85%, 100% { transform: none; fill: transparent; }
}
@keyframes la-chart-network-node-b {
  0%, 22.5% { transform: none; fill: transparent; animation-timing-function: steps(1, end); }
  22.67% { transform: none; fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { transform: scale(1.32); fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.83%, 78.33% { transform: scale(1.12); fill: currentColor; animation-timing-function: steps(1, end); }
  78.5% { transform: scale(1.12); fill: transparent; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.33%, 100% { transform: none; fill: transparent; }
}
@keyframes la-chart-network-node-c {
  0%, 40% { transform: none; fill: transparent; animation-timing-function: steps(1, end); }
  40.17% { transform: none; fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.5% { transform: scale(1.32); fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.33%, 81.67% { transform: scale(1.12); fill: currentColor; animation-timing-function: steps(1, end); }
  81.83% { transform: scale(1.12); fill: transparent; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.67%, 100% { transform: none; fill: transparent; }
}
@keyframes la-chart-network-bead-a {
  0% { opacity: 0; transform: translate(9px, 15px); animation-timing-function: steps(1, end); }
  13.33% { opacity: 1; transform: translate(9px, 15px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  22.5% { opacity: 1; transform: translate(16px, 12px); animation-timing-function: steps(1, end); }
  22.67% { opacity: 0; transform: translate(16px, 12px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-chart-network-bead-b {
  0% { opacity: 0; transform: translate(16px, 12px); animation-timing-function: steps(1, end); }
  30.83% { opacity: 1; transform: translate(16px, 12px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  40% { opacity: 1; transform: translate(12px, 6px); animation-timing-function: steps(1, end); }
  40.17% { opacity: 0; transform: translate(12px, 6px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-chart-network-bead-c {
  0% { opacity: 0; transform: translate(12px, 6px); animation-timing-function: steps(1, end); }
  48.33% { opacity: 1; transform: translate(12px, 6px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  57.5% { opacity: 1; transform: translate(20px, 4px); animation-timing-function: steps(1, end); }
  57.67% { opacity: 0; transform: translate(20px, 4px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-chart-network-new {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  57.08% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.83% { opacity: 1; transform: scale(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.33%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { opacity: 1; transform: scale(.25); animation-timing-function: steps(1, end); }
  90.17% { opacity: 0; transform: scale(.25); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-network .la-chart-network__node-a, .la-chart-network .la-chart-network__node-b, .la-chart-network .la-chart-network__node-c, .la-chart-network .la-chart-network__fx-bead-a, .la-chart-network .la-chart-network__fx-bead-b, .la-chart-network .la-chart-network__fx-bead-c, .la-chart-network .la-chart-network__fx-new { animation: none !important; } }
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
      <path d="m13.11 7.664 1.78 2.672" />
      <path d="m14.162 12.788-3.324 1.424" />
      <path d="m20 4-6.06 1.515" />
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <circle className="la-chart-network__node-c" cx="12" cy="6" r="2" />
      <circle className="la-chart-network__node-b" cx="16" cy="12" r="2" />
      <circle className="la-chart-network__node-a" cx="9" cy="15" r="2" />
      <circle className="la-chart-network__fx-bead-a" cx="0" cy="0" r="1.8" fill="currentColor" stroke="none" />
      <circle className="la-chart-network__fx-bead-b" cx="0" cy="0" r="1.8" fill="currentColor" stroke="none" />
      <circle className="la-chart-network__fx-bead-c" cx="0" cy="0" r="1.8" fill="currentColor" stroke="none" />
      <circle className="la-chart-network__fx-new" cx="20" cy="4" r="3" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default ChartNetworkIcon
