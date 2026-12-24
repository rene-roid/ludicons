import type { SVGProps } from 'react'

export interface GraphPathIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Walking the path: a ball rolls up in the first node, crouches and hops along from node to node in high arcs; every node
// gives under the landing and stays lit, and when it comes to rest in the last one the whole path has been walked.
// Its way across and its rise and fall run separately, so every hop is a true throw.
const css = `
.la-graph-path .la-graph-path__fx-ball { opacity: 0; }
.la-graph-path:hover .la-graph-path__node-a, .la-graph-path.la-on .la-graph-path__node-a { animation: la-graph-path-dip-a 1.15s both; }
.la-graph-path:hover .la-graph-path__node-b, .la-graph-path.la-on .la-graph-path__node-b { animation: la-graph-path-dip-b 1.15s both; }
.la-graph-path:hover .la-graph-path__node-c, .la-graph-path.la-on .la-graph-path__node-c { animation: la-graph-path-dip-c 1.15s both; }
.la-graph-path:hover .la-graph-path__node-d, .la-graph-path.la-on .la-graph-path__node-d { animation: la-graph-path-dip-d 1.15s both; }
.la-graph-path:hover .la-graph-path__across, .la-graph-path.la-on .la-graph-path__across { animation: la-graph-path-across 1.15s both; }
.la-graph-path:hover .la-graph-path__hop, .la-graph-path.la-on .la-graph-path__hop { animation: la-graph-path-hop 1.15s both; }
.la-graph-path:hover .la-graph-path__fx-ball, .la-graph-path.la-on .la-graph-path__fx-ball { animation: la-graph-path-ball 1.15s both; }
@keyframes la-graph-path-dip-a {
  0%, 9.57% { fill: none; transform: none; animation-timing-function: steps(1, end); }
  9.65% { fill: currentColor; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.52% { fill: currentColor; transform: translateY(1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { fill: currentColor; transform: none; animation-timing-function: steps(1, end); }
  86.09%, 100% { fill: none; transform: none; }
}
@keyframes la-graph-path-dip-b {
  0% { fill: none; transform: none; animation-timing-function: steps(1, end); }
  35.65% { fill: currentColor; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.83% { fill: currentColor; transform: translateY(1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.7% { fill: currentColor; transform: none; animation-timing-function: steps(1, end); }
  89.57%, 100% { fill: none; transform: none; }
}
@keyframes la-graph-path-dip-c {
  0% { fill: none; transform: none; animation-timing-function: steps(1, end); }
  57.39% { fill: currentColor; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.57% { fill: currentColor; transform: translateY(1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.43% { fill: currentColor; transform: none; animation-timing-function: steps(1, end); }
  93.04%, 100% { fill: none; transform: none; }
}
@keyframes la-graph-path-dip-d {
  0% { fill: none; transform: none; animation-timing-function: steps(1, end); }
  78.26% { fill: currentColor; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80.43% { fill: currentColor; transform: translateY(1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.3% { fill: currentColor; transform: none; animation-timing-function: steps(1, end); }
  96.52%, 100% { fill: none; transform: none; }
}
@keyframes la-graph-path-across {
  0%, 17.39% { transform: none; animation-timing-function: linear; }
  35.65%, 39.13% { transform: translateX(5px); animation-timing-function: linear; }
  57.39%, 60.87% { transform: translateX(12px); animation-timing-function: linear; }
  78.26% { transform: translateX(16px); animation-timing-function: steps(1, end); }
  99.13% { transform: translateX(16px); animation-timing-function: steps(1, end); }
  99.22%, 100% { transform: none; }
}
@keyframes la-graph-path-hop {
  0%, 11.3% { transform: translateY(0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.52% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.39% { transform: translateY(0px); animation-timing-function: cubic-bezier(.33, .67, .67, 1); }
  28.6% { transform: translateY(-11.6px); animation-timing-function: cubic-bezier(.33, 0, .67, .33); }
  35.65% { transform: translateY(-7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.83% { transform: translateY(-5.6px); animation-timing-function: linear; }
  39.13% { transform: translateY(-7px); animation-timing-function: cubic-bezier(.33, .67, .67, 1); }
  46.89% { transform: translateY(-13px); animation-timing-function: cubic-bezier(.33, 0, .67, .33); }
  57.39% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.57% { transform: translateY(-.6px); animation-timing-function: linear; }
  60.87% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.33, .67, .67, 1); }
  72.04% { transform: translateY(-13.6px); animation-timing-function: cubic-bezier(.33, 0, .67, .33); }
  78.26% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80.43% { transform: translateY(-8.6px); animation-timing-function: linear; }
  83.48% { transform: translateY(-10px); animation-timing-function: steps(1, end); }
  99.13% { transform: translateY(-10px); animation-timing-function: steps(1, end); }
  99.22%, 100% { transform: none; }
}
@keyframes la-graph-path-ball {
  0% { opacity: 0; r: .5px; animation-timing-function: steps(1, end); }
  .87% { opacity: 1; r: .5px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.57%, 78.26% { opacity: 1; r: 3.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.96% { opacity: 1; r: 3px; animation-timing-function: steps(1, end); }
  87.04%, 100% { opacity: 0; r: 3px; }
}
@media (prefers-reduced-motion: reduce) { .la-graph-path .la-graph-path__node-a, .la-graph-path .la-graph-path__node-b, .la-graph-path .la-graph-path__node-c, .la-graph-path .la-graph-path__node-d, .la-graph-path .la-graph-path__across, .la-graph-path .la-graph-path__hop, .la-graph-path .la-graph-path__fx-ball { animation: none !important; } }
`

export function GraphPathIcon({ size = 24, animate, className, ...props }: GraphPathIconProps) {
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
      className={`la-graph-path${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m10.628 11.163 3.744 2.674" />
      <path d="m16.895 13.21 2.21-4.42" />
      <path d="m5.163 15.372 2.674-3.744" />
      <circle className="la-graph-path__node-c" cx="16" cy="15" r="2" />
      <circle className="la-graph-path__node-d" cx="20" cy="7" r="2" />
      <circle className="la-graph-path__node-a" cx="4" cy="17" r="2" />
      <circle className="la-graph-path__node-b" cx="9" cy="10" r="2" />
      <g className="la-graph-path__across">
        <g className="la-graph-path__hop">
          <circle className="la-graph-path__fx-ball" cx="4" cy="17" r="3" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default GraphPathIcon
