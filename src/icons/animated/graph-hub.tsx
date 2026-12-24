import { type SVGProps } from 'react'

export interface GraphHubIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The hub connects its nodes: the three lines are reeled up into it and it loads up solid, then they shoot down
// one after another and each node lights up solid as its line plugs in; they hold for a beat and all go out
// together.
const css = `
.la-graph-hub .la-graph-hub__fx-hub, .la-graph-hub .la-graph-hub__fx-n1, .la-graph-hub .la-graph-hub__fx-n2, .la-graph-hub .la-graph-hub__fx-n3 { opacity: 0; }
.la-graph-hub .la-graph-hub__fx-hub { transform-box: view-box; transform-origin: 12px 7px; }
.la-graph-hub .la-graph-hub__fx-n1, .la-graph-hub .la-graph-hub__fx-n2, .la-graph-hub .la-graph-hub__fx-n3 { transform-box: fill-box; transform-origin: center; }
.la-graph-hub:hover .la-graph-hub__l1, .la-graph-hub.la-on .la-graph-hub__l1 { animation: la-graph-hub-l1 0.96s both; }
.la-graph-hub:hover .la-graph-hub__l2, .la-graph-hub.la-on .la-graph-hub__l2 { animation: la-graph-hub-l2 0.96s both; }
.la-graph-hub:hover .la-graph-hub__l3, .la-graph-hub.la-on .la-graph-hub__l3 { animation: la-graph-hub-l3 0.96s both; }
.la-graph-hub:hover .la-graph-hub__fx-hub, .la-graph-hub.la-on .la-graph-hub__fx-hub { animation: la-graph-hub-hub 0.96s both; }
.la-graph-hub:hover .la-graph-hub__fx-n1, .la-graph-hub.la-on .la-graph-hub__fx-n1 { animation: la-graph-hub-n1 0.96s both; }
.la-graph-hub:hover .la-graph-hub__fx-n2, .la-graph-hub.la-on .la-graph-hub__fx-n2 { animation: la-graph-hub-n2 0.96s both; }
.la-graph-hub:hover .la-graph-hub__fx-n3, .la-graph-hub.la-on .la-graph-hub__fx-n3 { animation: la-graph-hub-n3 0.96s both; }
@keyframes la-graph-hub-l1 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83%, 27.08% { stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  41.67%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-graph-hub-l2 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83%, 34.38% { stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  46.88%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-graph-hub-l3 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83%, 41.67% { stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  56.25%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-graph-hub-hub {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  9.38% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.88%, 77.08% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.79% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  94.9%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-graph-hub-n1 {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  36.46% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.96%, 77.08% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.79% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  94.9%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-graph-hub-n2 {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  42.71% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.21%, 77.08% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.79% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  94.9%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-graph-hub-n3 {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  51.04% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.54%, 77.08% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.79% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  94.9%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-graph-hub .la-graph-hub__l1, .la-graph-hub .la-graph-hub__l2, .la-graph-hub .la-graph-hub__l3, .la-graph-hub .la-graph-hub__fx-hub, .la-graph-hub .la-graph-hub__fx-n1, .la-graph-hub .la-graph-hub__fx-n2, .la-graph-hub .la-graph-hub__fx-n3 { animation: none !important; } }
`

export function GraphHubIcon({ size = 24, animate, className, ...props }: GraphHubIconProps) {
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
      className={`la-graph-hub${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="7" r="4" />
      <circle cx="4" cy="19" r="2" />
      <circle cx="12" cy="19" r="2" />
      <circle cx="20" cy="19" r="2" />
      <path className="la-graph-hub__l1" pathLength={1} d="M8 7a4 4 0 0 0-4 4v6" />
      <path className="la-graph-hub__l2" pathLength={1} d="M12 11v6" />
      <path className="la-graph-hub__l3" pathLength={1} d="M16 7a4 4 0 0 1 4 4v6" />
      <circle className="la-graph-hub__fx-hub" cx="12" cy="7" r="4" fill="currentColor" stroke="none" />
      <circle className="la-graph-hub__fx-n1" cx="4" cy="19" r="2" fill="currentColor" stroke="none" />
      <circle className="la-graph-hub__fx-n2" cx="12" cy="19" r="2" fill="currentColor" stroke="none" />
      <circle className="la-graph-hub__fx-n3" cx="20" cy="19" r="2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default GraphHubIcon
