import type { SVGProps } from 'react'

export interface GraphRingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A chain reaction round the ring: the top node turns solid, sets off down the curve and knocks into the next one, which flies
// off with the blow and knocks the last one up into the top's place. Every node ends up one place further on, so the ring is whole again.
// The nodes ride their own arc of the ring with offset-path.
const css = `
.la-graph-ring .la-graph-ring__top { offset-path: path('M12 5A8 8 0 0 1 19 17'); offset-anchor: 12px 5px; }
.la-graph-ring .la-graph-ring__right { offset-path: path('M19 17A10.8 10.8 0 0 1 5 17'); offset-anchor: 19px 17px; }
.la-graph-ring .la-graph-ring__left { offset-path: path('M5 17A8 8 0 0 1 12 5'); offset-anchor: 5px 17px; }
.la-graph-ring .la-graph-ring__top, .la-graph-ring .la-graph-ring__right, .la-graph-ring .la-graph-ring__left { offset-rotate: 0deg; offset-distance: 0%; transform-box: view-box; }
.la-graph-ring:hover .la-graph-ring__top, .la-graph-ring.la-on .la-graph-ring__top { animation: la-graph-ring-go-top 1.05s both; }
.la-graph-ring:hover .la-graph-ring__right, .la-graph-ring.la-on .la-graph-ring__right { animation: la-graph-ring-go-right 1.05s both; }
.la-graph-ring:hover .la-graph-ring__left, .la-graph-ring.la-on .la-graph-ring__left { animation: la-graph-ring-go-left 1.05s both; }
@keyframes la-graph-ring-go-top {
  0% { fill: none; offset-distance: 0%; animation-timing-function: steps(1, end); }
  6.67% { fill: currentColor; offset-distance: 0%; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.38% { fill: currentColor; offset-distance: 0%; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  30.48% { fill: currentColor; offset-distance: 50%; animation-timing-function: cubic-bezier(.2, .55, .5, 1); }
  53.33% { fill: currentColor; offset-distance: 100%; animation-timing-function: steps(1, end); }
  59.05% { fill: none; offset-distance: 100%; animation-timing-function: steps(1, end); }
  99.05%, 100% { fill: none; offset-distance: 0%; }
}
@keyframes la-graph-ring-go-right {
  0% { fill: none; offset-distance: 0%; animation-timing-function: steps(1, end); }
  24.76% { fill: currentColor; offset-distance: 0%; animation-timing-function: steps(1, end); }
  30.48% { fill: currentColor; offset-distance: 0%; animation-timing-function: cubic-bezier(.3, .4, .7, .7); }
  42.86% { fill: currentColor; offset-distance: 50%; animation-timing-function: cubic-bezier(.2, .55, .5, 1); }
  66.67% { fill: currentColor; offset-distance: 100%; animation-timing-function: steps(1, end); }
  72.38% { fill: none; offset-distance: 100%; animation-timing-function: steps(1, end); }
  99.05%, 100% { fill: none; offset-distance: 0%; }
}
@keyframes la-graph-ring-go-left {
  0% { fill: none; offset-distance: 0%; animation-timing-function: steps(1, end); }
  37.14% { fill: currentColor; offset-distance: 0%; animation-timing-function: steps(1, end); }
  42.86% { fill: currentColor; offset-distance: 0%; animation-timing-function: cubic-bezier(.3, .4, .7, .7); }
  55.24% { fill: currentColor; offset-distance: 50%; animation-timing-function: cubic-bezier(.2, .55, .5, 1); }
  77.14% { fill: currentColor; offset-distance: 100%; animation-timing-function: steps(1, end); }
  85.71% { fill: none; offset-distance: 100%; animation-timing-function: steps(1, end); }
  99.05%, 100% { fill: none; offset-distance: 0%; }
}
@media (prefers-reduced-motion: reduce) { .la-graph-ring .la-graph-ring__top, .la-graph-ring .la-graph-ring__right, .la-graph-ring .la-graph-ring__left { animation: none !important; } }
`

export function GraphRingIcon({ size = 24, animate, className, ...props }: GraphRingIconProps) {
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
      className={`la-graph-ring${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M17.006 19.241a8 8 0 0 1-10.011 0" />
      <path d="M19.919 14.143a8 8 0 0 0-4.971-8.583" />
      <path d="M4.081 14.143A8 8 0 0 1 9.052 5.56" />
      <circle className="la-graph-ring__top" cx="12" cy="5.001" r="3" />
      <circle className="la-graph-ring__right" cx="19" cy="17" r="3" />
      <circle className="la-graph-ring__left" cx="5" cy="17" r="3" />
    </svg>
  )
}

export default GraphRingIcon
