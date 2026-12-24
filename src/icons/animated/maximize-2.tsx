import { type SVGProps, useId } from 'react'

export interface Maximize2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pulled open by two corners: the arrows are drawn in and catch a small tile between them, then shoot out and
// stretch it corner to corner until it fills the screen, solid, the arrows white on it; it is held for a beat and
// shrinks back to nothing.
const css = `
.la-maximize-2 .la-maximize-2__tile { transform: scale(0); }
.la-maximize-2 .la-maximize-2__fx-tile { opacity: 0; }
.la-maximize-2 .la-maximize-2__fx-tile { transform-box: view-box; transform-origin: 12px 12px; }
.la-maximize-2 .la-maximize-2__tile { transform-box: view-box; transform-origin: 12px 12px; }
.la-maximize-2:hover .la-maximize-2__ne, .la-maximize-2.la-on .la-maximize-2__ne { animation: la-maximize-2-ne 1.08s both; }
.la-maximize-2:hover .la-maximize-2__sw, .la-maximize-2.la-on .la-maximize-2__sw { animation: la-maximize-2-sw 1.08s both; }
.la-maximize-2:hover .la-maximize-2__fx-tile, .la-maximize-2.la-on .la-maximize-2__fx-tile { animation: la-maximize-2-fx-tile 1.08s both; }
.la-maximize-2:hover .la-maximize-2__tile, .la-maximize-2.la-on .la-maximize-2__tile { animation: la-maximize-2-tile 1.08s both; }
.la-maximize-2:hover .la-maximize-2__shaft, .la-maximize-2.la-on .la-maximize-2__shaft { animation: la-maximize-2-shaft 1.08s both; }
@keyframes la-maximize-2-ne {
  0% { transform: none; animation-timing-function: ease-in-out; }
  21.3%, 30.56% { transform: translate(-3.500px, 3.500px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  48.15%, 100% { transform: none; }
}
@keyframes la-maximize-2-sw {
  0% { transform: none; animation-timing-function: ease-in-out; }
  21.3%, 30.56% { transform: translate(3.5px, -3.5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  48.15%, 100% { transform: none; }
}
@keyframes la-maximize-2-fx-tile {
  0% { opacity: 0; transform: scale(.05); animation-timing-function: steps(1, end); }
  1.85% { opacity: 1; transform: scale(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.3%, 30.56% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  48.15%, 72.22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  90.74% { opacity: 1; transform: scale(.05); animation-timing-function: steps(1, end); }
  90.83%, 100% { opacity: 0; transform: none; }
}
@keyframes la-maximize-2-tile {
  0%, 1.85% { transform: scale(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.3%, 30.56% { transform: scale(.3); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  48.15%, 72.22% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  90.74% { transform: scale(.05); animation-timing-function: steps(1, end); }
  90.83%, 100% { transform: scale(0); }
}
@keyframes la-maximize-2-shaft {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  21.3%, 30.56% { stroke-dasharray: .02 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  48.15%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-maximize-2 .la-maximize-2__ne, .la-maximize-2 .la-maximize-2__sw, .la-maximize-2 .la-maximize-2__fx-tile, .la-maximize-2 .la-maximize-2__tile, .la-maximize-2 .la-maximize-2__shaft { animation: none !important; } }
`

export function Maximize2Icon({ size = 24, animate, className, ...props }: Maximize2IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const offId = `la-maximize-2-off-${uid}`
  const arrowsId = `la-maximize-2-arrows-${uid}`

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
      className={`la-maximize-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={offId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-maximize-2__tile" fill="#000" stroke="none" d="M3 .8h18A2.2 2.2 0 0 1 23.2 3v18a2.2 2.2 0 0 1-2.2 2.200H3A2.2 2.2 0 0 1 .8 21V3A2.2 2.2 0 0 1 3 .8z" />
        </mask>
        <mask id={arrowsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-maximize-2__ne">
            <path stroke="#000" d="M15 3h6v6" />
            <path className="la-maximize-2__shaft" pathLength={1} stroke="#000" d="m21 3-7 7" />
          </g>
          <g className="la-maximize-2__sw">
            <path className="la-maximize-2__shaft" pathLength={1} stroke="#000" d="m3 21 7-7" />
            <path stroke="#000" d="M9 21H3v-6" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${offId})`}>
        <g className="la-maximize-2__ne">
          <path d="M15 3h6v6" />
          <path className="la-maximize-2__shaft" pathLength={1} d="m21 3-7 7" />
        </g>
        <g className="la-maximize-2__sw">
          <path className="la-maximize-2__shaft" pathLength={1} d="m3 21 7-7" />
          <path d="M9 21H3v-6" />
        </g>
      </g>
      <g mask={`url(#${arrowsId})`}>
        <path className="la-maximize-2__fx-tile" fill="currentColor" stroke="none" d="M3 .8h18A2.2 2.2 0 0 1 23.2 3v18a2.2 2.2 0 0 1-2.2 2.200H3A2.2 2.2 0 0 1 .8 21V3A2.2 2.2 0 0 1 3 .8z" />
      </g>
    </svg>
  )
}

export default Maximize2Icon
