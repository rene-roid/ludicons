import type { SVGProps } from 'react'

export interface GraphStarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A star is born: the five nodes are reeled in along their spokes one after the other and drop into the hub, which swells up
// solid with them, holds its breath and bursts, and throws them all back out to their places at once.
// Every spoke is cut by dash to where its node is.
const css = `
.la-graph-star:hover .la-graph-star__node-a, .la-graph-star.la-on .la-graph-star__node-a { animation: la-graph-star-reel-a 1.1s both; }
.la-graph-star:hover .la-graph-star__spoke-a, .la-graph-star.la-on .la-graph-star__spoke-a { animation: la-graph-star-wind-a 1.1s both; }
.la-graph-star:hover .la-graph-star__node-b, .la-graph-star.la-on .la-graph-star__node-b { animation: la-graph-star-reel-b 1.1s both; }
.la-graph-star:hover .la-graph-star__spoke-b, .la-graph-star.la-on .la-graph-star__spoke-b { animation: la-graph-star-wind-b 1.1s both; }
.la-graph-star:hover .la-graph-star__node-c, .la-graph-star.la-on .la-graph-star__node-c { animation: la-graph-star-reel-c 1.1s both; }
.la-graph-star:hover .la-graph-star__spoke-c, .la-graph-star.la-on .la-graph-star__spoke-c { animation: la-graph-star-wind-c 1.1s both; }
.la-graph-star:hover .la-graph-star__node-d, .la-graph-star.la-on .la-graph-star__node-d { animation: la-graph-star-reel-d 1.1s both; }
.la-graph-star:hover .la-graph-star__spoke-d, .la-graph-star.la-on .la-graph-star__spoke-d { animation: la-graph-star-wind-d 1.1s both; }
.la-graph-star:hover .la-graph-star__node-e, .la-graph-star.la-on .la-graph-star__node-e { animation: la-graph-star-reel-e 1.1s both; }
.la-graph-star:hover .la-graph-star__spoke-e, .la-graph-star.la-on .la-graph-star__spoke-e { animation: la-graph-star-wind-e 1.1s both; }
.la-graph-star:hover .la-graph-star__hub, .la-graph-star.la-on .la-graph-star__hub { animation: la-graph-star-swell 1.1s both; }
@keyframes la-graph-star-reel-a {
  0%, 6.36% { fill: none; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  21.82% { fill: none; transform: translate(-1.76px, 3.53px); animation-timing-function: linear; }
  27.27% { fill: currentColor; transform: translate(-4px, 8px); animation-timing-function: steps(1, end); }
  50.91% { fill: currentColor; transform: translate(-4px, 8px); animation-timing-function: linear; }
  54.55% { fill: currentColor; transform: translate(-1.76px, 3.53px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.73% { fill: currentColor; transform: none; animation-timing-function: steps(1, end); }
  80.91%, 100% { fill: none; transform: none; }
}
@keyframes la-graph-star-wind-a {
  0%, 6.36% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  21.36% { opacity: 1; stroke-dasharray: .12 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  21.45% { opacity: 0; stroke-dasharray: .12 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  55% { opacity: 1; stroke-dasharray: .12 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.73%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-graph-star-reel-b {
  0%, 8.91% { fill: none; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  24.36% { fill: none; transform: translate(-4.03px, -.45px); animation-timing-function: linear; }
  29.82% { fill: currentColor; transform: translate(-9px, -1px); animation-timing-function: steps(1, end); }
  50.91% { fill: currentColor; transform: translate(-9px, -1px); animation-timing-function: linear; }
  54.55% { fill: currentColor; transform: translate(-4.03px, -.45px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.73% { fill: currentColor; transform: none; animation-timing-function: steps(1, end); }
  83.45%, 100% { fill: none; transform: none; }
}
@keyframes la-graph-star-wind-b {
  0%, 8.91% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  23.91% { opacity: 1; stroke-dasharray: .12 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  24% { opacity: 0; stroke-dasharray: .12 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  55% { opacity: 1; stroke-dasharray: .12 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.73%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-graph-star-reel-c {
  0%, 11.45% { fill: none; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  26.91% { fill: none; transform: translate(-2.35px, -3.76px); animation-timing-function: linear; }
  32.36% { fill: currentColor; transform: translate(-5px, -8px); animation-timing-function: steps(1, end); }
  50.91% { fill: currentColor; transform: translate(-5px, -8px); animation-timing-function: linear; }
  54.55% { fill: currentColor; transform: translate(-2.35px, -3.76px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.73% { fill: currentColor; transform: none; animation-timing-function: steps(1, end); }
  86%, 100% { fill: none; transform: none; }
}
@keyframes la-graph-star-wind-c {
  0%, 11.45% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  26.45% { opacity: 1; stroke-dasharray: .12 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  26.55% { opacity: 0; stroke-dasharray: .12 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  55% { opacity: 1; stroke-dasharray: .12 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.73%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-graph-star-reel-d {
  0%, 14% { fill: none; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  29.45% { fill: none; transform: translate(3.46px, -3.46px); animation-timing-function: linear; }
  34.91% { fill: currentColor; transform: translate(7px, -7px); animation-timing-function: steps(1, end); }
  50.91% { fill: currentColor; transform: translate(7px, -7px); animation-timing-function: linear; }
  54.55% { fill: currentColor; transform: translate(3.46px, -3.46px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.73% { fill: currentColor; transform: none; animation-timing-function: steps(1, end); }
  88.55%, 100% { fill: none; transform: none; }
}
@keyframes la-graph-star-wind-d {
  0%, 14% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  29% { opacity: 1; stroke-dasharray: .12 2; stroke-dashoffset: -.88; animation-timing-function: steps(1, end); }
  29.09% { opacity: 0; stroke-dasharray: .12 2; stroke-dashoffset: -.88; animation-timing-function: steps(1, end); }
  55% { opacity: 1; stroke-dasharray: .12 2; stroke-dashoffset: -.88; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.73%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-graph-star-reel-e {
  0%, 16.55% { fill: none; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  32% { fill: none; transform: translate(3.71px, 4.24px); animation-timing-function: linear; }
  37.45% { fill: currentColor; transform: translate(7px, 8px); animation-timing-function: steps(1, end); }
  50.91% { fill: currentColor; transform: translate(7px, 8px); animation-timing-function: linear; }
  54.55% { fill: currentColor; transform: translate(3.71px, 4.24px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.73% { fill: currentColor; transform: none; animation-timing-function: steps(1, end); }
  91.09%, 100% { fill: none; transform: none; }
}
@keyframes la-graph-star-wind-e {
  0%, 16.55% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  31.55% { opacity: 1; stroke-dasharray: .12 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  31.64% { opacity: 0; stroke-dasharray: .12 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  55% { opacity: 1; stroke-dasharray: .12 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.73%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-graph-star-swell {
  0%, 26.36% { fill: none; r: 3px; animation-timing-function: steps(1, end); }
  26.45% { fill: currentColor; r: 3px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.09% { fill: currentColor; r: 5.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.64% { fill: currentColor; r: 6px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.64% { fill: currentColor; r: 3px; animation-timing-function: steps(1, end); }
  76.36%, 100% { fill: none; r: 3px; }
}
@media (prefers-reduced-motion: reduce) { .la-graph-star .la-graph-star__node-a, .la-graph-star .la-graph-star__spoke-a, .la-graph-star .la-graph-star__node-b, .la-graph-star .la-graph-star__spoke-b, .la-graph-star .la-graph-star__node-c, .la-graph-star .la-graph-star__spoke-c, .la-graph-star .la-graph-star__node-d, .la-graph-star .la-graph-star__spoke-d, .la-graph-star .la-graph-star__node-e, .la-graph-star .la-graph-star__spoke-e, .la-graph-star .la-graph-star__hub { animation: none !important; } }
`

export function GraphStarIcon({ size = 24, animate, className, ...props }: GraphStarIconProps) {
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
      className={`la-graph-star${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-graph-star__spoke-a" pathLength={1} d="m12.342 9.316 1.764-3.527" />
      <path className="la-graph-star__spoke-b" pathLength={1} d="m13.982 12.332 4.03.447" />
      <path className="la-graph-star__spoke-c" pathLength={1} d="m12.59 14.545 2.35 3.759" />
      <path className="la-graph-star__spoke-d" pathLength={1} d="M5.414 17.586 8.88 14.12" />
      <path className="la-graph-star__spoke-e" pathLength={1} d="M9.025 9.742 5.317 5.505" />
      <circle className="la-graph-star__hub" cx="11" cy="12" r="3" />
      <circle className="la-graph-star__node-a" cx="15" cy="4" r="2" />
      <circle className="la-graph-star__node-b" cx="20" cy="13" r="2" />
      <circle className="la-graph-star__node-c" cx="16" cy="20" r="2" />
      <circle className="la-graph-star__node-d" cx="4" cy="19" r="2" />
      <circle className="la-graph-star__node-e" cx="4" cy="4" r="2" />
    </svg>
  )
}

export default GraphStarIcon
