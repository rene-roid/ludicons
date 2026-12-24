import { type SVGProps } from 'react'

export interface GraphStarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The hub connects its nodes: the five links are reeled in and it loads up solid, then they shoot out one after
// another around it and each node lights up as its link plugs in; they hold for a beat and all clear together.
const css = `
.la-graph-star .la-graph-star__fx-hub { transform-box: view-box; transform-origin: 11px 12px; transform: scale(0); }
.la-graph-star .la-graph-star__fx-n1, .la-graph-star .la-graph-star__fx-n2, .la-graph-star .la-graph-star__fx-n3, .la-graph-star .la-graph-star__fx-n4, .la-graph-star .la-graph-star__fx-n5 { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-graph-star:hover .la-graph-star__l1, .la-graph-star.la-on .la-graph-star__l1 { animation: la-graph-star-l1 1s both; }
.la-graph-star:hover .la-graph-star__fx-n1, .la-graph-star.la-on .la-graph-star__fx-n1 { animation: la-graph-star-n1 1s both; }
.la-graph-star:hover .la-graph-star__l2, .la-graph-star.la-on .la-graph-star__l2 { animation: la-graph-star-l2 1s both; }
.la-graph-star:hover .la-graph-star__fx-n2, .la-graph-star.la-on .la-graph-star__fx-n2 { animation: la-graph-star-n2 1s both; }
.la-graph-star:hover .la-graph-star__l3, .la-graph-star.la-on .la-graph-star__l3 { animation: la-graph-star-l3 1s both; }
.la-graph-star:hover .la-graph-star__fx-n3, .la-graph-star.la-on .la-graph-star__fx-n3 { animation: la-graph-star-n3 1s both; }
.la-graph-star:hover .la-graph-star__l4, .la-graph-star.la-on .la-graph-star__l4 { animation: la-graph-star-l4 1s both; }
.la-graph-star:hover .la-graph-star__fx-n4, .la-graph-star.la-on .la-graph-star__fx-n4 { animation: la-graph-star-n4 1s both; }
.la-graph-star:hover .la-graph-star__l5, .la-graph-star.la-on .la-graph-star__l5 { animation: la-graph-star-l5 1s both; }
.la-graph-star:hover .la-graph-star__fx-n5, .la-graph-star.la-on .la-graph-star__fx-n5 { animation: la-graph-star-n5 1s both; }
.la-graph-star:hover .la-graph-star__fx-hub, .la-graph-star.la-on .la-graph-star__fx-hub { animation: la-graph-star-hub 1s both; }
@keyframes la-graph-star-l1 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 25% { stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  39%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-graph-star-n1 {
  0%, 33% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  46%, 74% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: scale(0); }
}
@keyframes la-graph-star-l2 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 30.5% { stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  44.5%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-graph-star-n2 {
  0%, 38.5% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  51.5%, 74% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: scale(0); }
}
@keyframes la-graph-star-l3 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 36% { stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  50%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-graph-star-n3 {
  0%, 44% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  57%, 74% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: scale(0); }
}
@keyframes la-graph-star-l4 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 41.5% { stroke-dasharray: 1.05 2; stroke-dashoffset: -1.06; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  55.5%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-graph-star-n4 {
  0%, 49.5% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  62.5%, 74% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: scale(0); }
}
@keyframes la-graph-star-l5 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 47% { stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  61%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-graph-star-n5 {
  0%, 55% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  68%, 74% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: scale(0); }
}
@keyframes la-graph-star-hub {
  0%, 7% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  21%, 74% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-graph-star .la-graph-star__l1, .la-graph-star .la-graph-star__fx-n1, .la-graph-star .la-graph-star__l2, .la-graph-star .la-graph-star__fx-n2, .la-graph-star .la-graph-star__l3, .la-graph-star .la-graph-star__fx-n3, .la-graph-star .la-graph-star__l4, .la-graph-star .la-graph-star__fx-n4, .la-graph-star .la-graph-star__l5, .la-graph-star .la-graph-star__fx-n5, .la-graph-star .la-graph-star__fx-hub { animation: none !important; } }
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
      <path className="la-graph-star__l1" pathLength={1} d="m12.342 9.316 1.764-3.527" />
      <path className="la-graph-star__l2" pathLength={1} d="m13.982 12.332 4.03.447" />
      <path className="la-graph-star__l3" pathLength={1} d="m12.59 14.545 2.35 3.759" />
      <path className="la-graph-star__l4" pathLength={1} d="M5.414 17.586 8.88 14.12" />
      <path className="la-graph-star__l5" pathLength={1} d="M9.025 9.742 5.317 5.505" />
      <circle cx="11" cy="12" r="3" />
      <circle cx="15" cy="4" r="2" />
      <circle cx="16" cy="20" r="2" />
      <circle cx="20" cy="13" r="2" />
      <circle cx="4" cy="19" r="2" />
      <circle cx="4" cy="4" r="2" />
      <circle className="la-graph-star__fx-hub" cx="11" cy="12" r="3" fill="currentColor" stroke="none" />
      <circle className="la-graph-star__fx-n1" cx="15" cy="4" r="2" fill="currentColor" stroke="none" />
      <circle className="la-graph-star__fx-n2" cx="20" cy="13" r="2" fill="currentColor" stroke="none" />
      <circle className="la-graph-star__fx-n3" cx="16" cy="20" r="2" fill="currentColor" stroke="none" />
      <circle className="la-graph-star__fx-n4" cx="4" cy="19" r="2" fill="currentColor" stroke="none" />
      <circle className="la-graph-star__fx-n5" cx="4" cy="4" r="2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default GraphStarIcon
