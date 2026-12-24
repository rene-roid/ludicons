import { type SVGProps, useId } from 'react'

export interface GraphHubPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Everything goes through the hub: the left node calls in, and the hub wakes up and looks its way; the call climbs the line
// to it, it takes it, glances down at the other two and passes it on to both of them at once, and they light up.
// The eyes are cut out of the lit hub by a mask.
const css = `
.la-graph-hub-playful .la-graph-hub-playful__fx-in { offset-path: path('M4 19V11A4 4 0 0 1 8 7'); offset-rotate: 0deg; }
.la-graph-hub-playful .la-graph-hub-playful__fx-down { offset-path: path('M12 11V19'); offset-rotate: 0deg; }
.la-graph-hub-playful .la-graph-hub-playful__fx-right { offset-path: path('M16 7A4 4 0 0 1 20 11V19'); offset-rotate: 0deg; }
.la-graph-hub-playful .la-graph-hub-playful__fx-in, .la-graph-hub-playful .la-graph-hub-playful__fx-down, .la-graph-hub-playful .la-graph-hub-playful__fx-right, .la-graph-hub-playful .la-graph-hub-playful__fx-hub { opacity: 0; }
.la-graph-hub-playful:hover .la-graph-hub-playful__hub, .la-graph-hub-playful.la-on .la-graph-hub-playful__hub { animation: la-graph-hub-playful-gone 1.2s both; }
.la-graph-hub-playful:hover .la-graph-hub-playful__caller, .la-graph-hub-playful.la-on .la-graph-hub-playful__caller { animation: la-graph-hub-playful-call 1.2s both; }
.la-graph-hub-playful:hover .la-graph-hub-playful__node-b, .la-graph-hub-playful.la-on .la-graph-hub-playful__node-b { animation: la-graph-hub-playful-light-b 1.2s both; }
.la-graph-hub-playful:hover .la-graph-hub-playful__node-c, .la-graph-hub-playful.la-on .la-graph-hub-playful__node-c { animation: la-graph-hub-playful-light-c 1.2s both; }
.la-graph-hub-playful:hover .la-graph-hub-playful__fx-in, .la-graph-hub-playful.la-on .la-graph-hub-playful__fx-in { animation: la-graph-hub-playful-in 1.2s both; }
.la-graph-hub-playful:hover .la-graph-hub-playful__fx-down, .la-graph-hub-playful.la-on .la-graph-hub-playful__fx-down { animation: la-graph-hub-playful-down 1.2s both; }
.la-graph-hub-playful:hover .la-graph-hub-playful__fx-right, .la-graph-hub-playful.la-on .la-graph-hub-playful__fx-right { animation: la-graph-hub-playful-right 1.2s both; }
.la-graph-hub-playful:hover .la-graph-hub-playful__fx-hub, .la-graph-hub-playful.la-on .la-graph-hub-playful__fx-hub { animation: la-graph-hub-playful-hub 1.2s both; }
.la-graph-hub-playful:hover .la-graph-hub-playful__eyes, .la-graph-hub-playful.la-on .la-graph-hub-playful__eyes { animation: la-graph-hub-playful-look 1.2s both; }
@keyframes la-graph-hub-playful-gone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12.5% { opacity: 0; animation-timing-function: steps(1, end); }
  81.67%, 100% { opacity: 1; }
}
@keyframes la-graph-hub-playful-call {
  0% { fill: none; r: 2px; animation-timing-function: steps(1, end); }
  .83% { fill: currentColor; r: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.5% { fill: currentColor; r: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.83% { fill: currentColor; r: 2px; animation-timing-function: steps(1, end); }
  27.5%, 100% { fill: none; r: 2px; }
}
@keyframes la-graph-hub-playful-light-b {
  0% { fill: none; r: 2px; animation-timing-function: steps(1, end); }
  63.33% { fill: currentColor; r: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { fill: currentColor; r: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.33% { fill: currentColor; r: 2px; animation-timing-function: steps(1, end); }
  90.83%, 100% { fill: none; r: 2px; }
}
@keyframes la-graph-hub-playful-light-c {
  0% { fill: none; r: 2px; animation-timing-function: steps(1, end); }
  66.67% { fill: currentColor; r: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.33% { fill: currentColor; r: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.67% { fill: currentColor; r: 2px; animation-timing-function: steps(1, end); }
  94.17%, 100% { fill: none; r: 2px; }
}
@keyframes la-graph-hub-playful-in {
  0% { opacity: 0; offset-distance: 0%; animation-timing-function: steps(1, end); }
  15% { opacity: 1; offset-distance: 0%; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  35.83% { opacity: 1; offset-distance: 80%; animation-timing-function: steps(1, end); }
  37.5%, 100% { opacity: 0; offset-distance: 80%; }
}
@keyframes la-graph-hub-playful-down {
  0% { opacity: 0; offset-distance: 25%; animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; offset-distance: 25%; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  64.17% { opacity: 1; offset-distance: 100%; animation-timing-function: steps(1, end); }
  65.83%, 100% { opacity: 0; offset-distance: 100%; }
}
@keyframes la-graph-hub-playful-right {
  0% { opacity: 0; offset-distance: 18%; animation-timing-function: steps(1, end); }
  51.67% { opacity: 1; offset-distance: 18%; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  67.5% { opacity: 1; offset-distance: 100%; animation-timing-function: steps(1, end); }
  69.17%, 100% { opacity: 0; offset-distance: 100%; }
}
@keyframes la-graph-hub-playful-hub {
  0% { opacity: 0; r: 4.5px; animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; r: 4.5px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.83% { opacity: 1; r: 5px; animation-timing-function: linear; }
  35.83% { opacity: 1; r: 5px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.67% { opacity: 1; r: 5.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.67% { opacity: 1; r: 5px; animation-timing-function: steps(1, end); }
  81.67%, 100% { opacity: 0; r: 5px; }
}
@keyframes la-graph-hub-playful-look {
  0%, 9.17% { transform: translate(0, 0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.83%, 36.67% { transform: translate(-1px, .6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45%, 68.33% { transform: translate(1px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.5%, 100% { transform: translate(0, 0); }
}
@media (prefers-reduced-motion: reduce) { .la-graph-hub-playful .la-graph-hub-playful__hub, .la-graph-hub-playful .la-graph-hub-playful__caller, .la-graph-hub-playful .la-graph-hub-playful__node-b, .la-graph-hub-playful .la-graph-hub-playful__node-c, .la-graph-hub-playful .la-graph-hub-playful__fx-in, .la-graph-hub-playful .la-graph-hub-playful__fx-down, .la-graph-hub-playful .la-graph-hub-playful__fx-right, .la-graph-hub-playful .la-graph-hub-playful__fx-hub, .la-graph-hub-playful .la-graph-hub-playful__eyes { animation: none !important; } }
`

export function GraphHubPlayfulIcon({ size = 24, animate, className, ...props }: GraphHubPlayfulIconProps) {
  const id = `la-graph-hub-playful-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-graph-hub-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-eyes`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <g className="la-graph-hub-playful__eyes" stroke="#000" strokeWidth={1.5}>
            <path d="M10.8 5.9v1.2" />
            <path d="M13.2 5.9v1.2" />
          </g>
        </mask>
      </defs>
      <circle className="la-graph-hub-playful__hub" cx="12" cy="7" r="4" />
      <circle className="la-graph-hub-playful__caller" cx="4" cy="19" r="2" />
      <circle className="la-graph-hub-playful__node-b" cx="12" cy="19" r="2" />
      <circle className="la-graph-hub-playful__node-c" cx="20" cy="19" r="2" />
      <path d="M8 7a4 4 0 0 0-4 4v6" />
      <path d="M12 11v6" />
      <path d="M16 7a4 4 0 0 1 4 4v6" />
      <g fill="currentColor" stroke="none">
        <circle className="la-graph-hub-playful__fx-in" r="2.6" />
        <circle className="la-graph-hub-playful__fx-down" r="2.6" />
        <circle className="la-graph-hub-playful__fx-right" r="2.6" />
      </g>
      <g mask={`url(#${id}-eyes)`}>
        <circle className="la-graph-hub-playful__fx-hub" cx="12" cy="7" r="5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default GraphHubPlayfulIcon
