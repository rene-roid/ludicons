import { type SVGProps, useId } from 'react'

export interface MapIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Which way? The map folds up along its creases like an accordion, is snapped wide open again, and the route is
// drawn right across it, over the creases, from the start in one corner to the big dot at the other end: there! It
// stays for a beat, then the start catches up with the goal and it is just a map. Outline and creases move to the
// same poses, so they stay joined.
const css = `
.la-map .la-map__fx-goal { transform-box: view-box; transform-origin: 17.6px 8.2px; }
.la-map .la-map__fx-route, .la-map .la-map__fx-goal { opacity: 0; }
.la-map:hover .la-map__sheet, .la-map.la-on .la-map__sheet { animation: la-map-sheet 1.35s both; }
.la-map:hover .la-map__crease-a, .la-map.la-on .la-map__crease-a { animation: la-map-crease-a 1.35s both; }
.la-map:hover .la-map__crease-b, .la-map.la-on .la-map__crease-b { animation: la-map-crease-b 1.35s both; }
.la-map:hover .la-map__fx-route, .la-map.la-on .la-map__fx-route { animation: la-map-show-route 1.35s both; }
.la-map:hover .la-map__fx-goal, .la-map.la-on .la-map__fx-goal { animation: la-map-show-goal 1.35s both; }
@keyframes la-map-sheet {
  0% { d: path("M21 4.62L21 17.38A1 1 0 0 1 20.45 18.27L15.89 20.55A2 2 0 0 1 14.11 20.55L9.89 18.45A2 2 0 0 0 8.11 18.45L4.45 20.27A1 1 0 0 1 3 19.38L3 6.62A1 1 0 0 1 3.55 5.72L8.11 3.44A2 2 0 0 1 9.89 3.44L14.11 5.55A2 2 0 0 0 15.89 5.55L19.55 3.73A1 1 0 0 1 21 4.62"); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  20% { d: path("M16.8 3.72L16.8 16.48A1 1 0 0 1 16.51 17.54L14.07 21.19A2 2 0 0 1 13.13 21.19L10.87 17.81A2 2 0 0 0 9.93 17.81L7.97 20.74A1 1 0 0 1 7.2 20.28L7.2 7.52A1 1 0 0 1 7.49 6.46L9.93 2.81A2 2 0 0 1 10.87 2.81L13.13 6.19A2 2 0 0 0 14.07 6.19L16.03 3.26A1 1 0 0 1 16.8 3.72"); animation-timing-function: linear; }
  26.667% { d: path("M16.8 3.72L16.8 16.48A1 1 0 0 1 16.51 17.54L14.07 21.19A2 2 0 0 1 13.13 21.19L10.87 17.81A2 2 0 0 0 9.93 17.81L7.97 20.74A1 1 0 0 1 7.2 20.28L7.2 7.52A1 1 0 0 1 7.49 6.46L9.93 2.81A2 2 0 0 1 10.87 2.81L13.13 6.19A2 2 0 0 0 14.07 6.19L16.03 3.26A1 1 0 0 1 16.8 3.72"); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  34.815% { d: path("M21.45 4.82L21.45 17.58A1 1 0 0 1 20.87 18.43L16.08 20.33A2 2 0 0 1 14.22 20.33L9.78 18.57A2 2 0 0 0 7.92 18.57L4.07 20.1A1 1 0 0 1 2.55 19.08L2.55 6.32A1 1 0 0 1 3.13 5.47L7.92 3.57A2 2 0 0 1 9.78 3.57L14.22 5.33A2 2 0 0 0 16.08 5.33L19.93 3.8A1 1 0 0 1 21.45 4.82"); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  46.667%, 100% { d: path("M21 4.62L21 17.38A1 1 0 0 1 20.45 18.27L15.89 20.55A2 2 0 0 1 14.11 20.55L9.89 18.45A2 2 0 0 0 8.11 18.45L4.45 20.27A1 1 0 0 1 3 19.38L3 6.62A1 1 0 0 1 3.55 5.72L8.11 3.44A2 2 0 0 1 9.89 3.44L14.11 5.55A2 2 0 0 0 15.89 5.55L19.55 3.73A1 1 0 0 1 21 4.62"); }
}
@keyframes la-map-crease-a {
  0% { d: path("M9 3.24L9 18.24"); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  20% { d: path("M10.4 2.34L10.4 17.34"); animation-timing-function: linear; }
  26.667% { d: path("M10.4 2.34L10.4 17.34"); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  34.815% { d: path("M8.85 3.44L8.85 18.44"); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  46.667%, 100% { d: path("M9 3.24L9 18.24"); }
}
@keyframes la-map-crease-b {
  0% { d: path("M15 5.76L15 20.76"); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  20% { d: path("M13.6 6.66L13.6 21.66"); animation-timing-function: linear; }
  26.667% { d: path("M13.6 6.66L13.6 21.66"); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  34.815% { d: path("M15.15 5.46L15.15 20.46"); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  46.667%, 100% { d: path("M15 5.76L15 20.76"); }
}
@keyframes la-map-show-route {
  0% { opacity: 0; stroke-dasharray: 0.02 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  37.037% { opacity: 1; stroke-dasharray: 0.02 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  59.259% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  74.815% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  91.111% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  91.185%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; }
}
@keyframes la-map-show-goal {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  57.778% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.926% { opacity: 1; transform: none; animation-timing-function: linear; }
  88.889% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.556% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  95.63%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-map .la-map__sheet, .la-map .la-map__crease-a, .la-map .la-map__crease-b, .la-map .la-map__fx-route, .la-map .la-map__fx-goal { animation: none !important; } }
`

export function MapIcon({ size = 24, animate, className, ...props }: MapIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-map${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-map-over-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-map__fx-route" pathLength={1} stroke="#000" strokeWidth="5" d="M6 15.8C9.5 15.8 8.5 11 12 11S14.5 8.2 17.6 8.2" />
          <circle className="la-map__fx-goal" cx="17.6" cy="8.2" r="3.6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-map__sheet" d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
      <g mask={`url(#la-map-over-${uid})`}>
        <path className="la-map__crease-b" d="M15 5.764v15" />
        <path className="la-map__crease-a" d="M9 3.236v15" />
      </g>
      <path className="la-map__fx-route" pathLength={1} d="M6 15.8C9.5 15.8 8.5 11 12 11S14.5 8.2 17.6 8.2" />
      <circle className="la-map__fx-goal" cx="17.6" cy="8.2" r="2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default MapIcon
