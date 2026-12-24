import { type SVGProps, useId } from 'react'

export interface Minimize2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Squeezed small: a tile fills the whole screen, the two arrows white on it; they take a run-up and ram in from
// both corners, and the tile is crushed between their tips to a crumb and is gone.
const css = `
.la-minimize-2 .la-minimize-2__tile { transform: scale(0); }
.la-minimize-2 .la-minimize-2__fx-tile { opacity: 0; }
.la-minimize-2 .la-minimize-2__fx-tile { transform-box: view-box; transform-origin: 12px 12px; }
.la-minimize-2 .la-minimize-2__tile { transform-box: view-box; transform-origin: 12px 12px; }
.la-minimize-2:hover .la-minimize-2__ne, .la-minimize-2.la-on .la-minimize-2__ne { animation: la-minimize-2-ne 1.08s both; }
.la-minimize-2:hover .la-minimize-2__sw, .la-minimize-2.la-on .la-minimize-2__sw { animation: la-minimize-2-sw 1.08s both; }
.la-minimize-2:hover .la-minimize-2__fx-tile, .la-minimize-2.la-on .la-minimize-2__fx-tile { animation: la-minimize-2-fx-tile 1.08s both; }
.la-minimize-2:hover .la-minimize-2__tile, .la-minimize-2.la-on .la-minimize-2__tile { animation: la-minimize-2-tile 1.08s both; }
@keyframes la-minimize-2-ne {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18.52%, 40.74% { transform: translate(.6px, -.6px); animation-timing-function: cubic-bezier(.6, 0, .4, 1); }
  59.26%, 68.52% { transform: translate(.3px, -.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.85% { transform: translate(-.700px, .700px); animation-timing-function: ease-in-out; }
  92.59%, 100% { transform: none; }
}
@keyframes la-minimize-2-sw {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18.52%, 40.74% { transform: translate(-0.6px, 0.6px); animation-timing-function: cubic-bezier(.6, 0, .4, 1); }
  59.26%, 68.52% { transform: translate(-0.3px, 0.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.85% { transform: translate(0.7px, -0.7px); animation-timing-function: ease-in-out; }
  92.59%, 100% { transform: none; }
}
@keyframes la-minimize-2-fx-tile {
  0% { opacity: 0; transform: scale(.05); animation-timing-function: steps(1, end); }
  1.85% { opacity: 1; transform: scale(.05); animation-timing-function: cubic-bezier(.3, .7, .2, 1); }
  18.52%, 40.74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, .4, 1); }
  59.26%, 68.52% { opacity: 1; transform: scale(.16); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.85% { opacity: 1; transform: scale(.02); animation-timing-function: steps(1, end); }
  76.94%, 100% { opacity: 0; transform: none; }
}
@keyframes la-minimize-2-tile {
  0%, 1.85% { transform: scale(.05); animation-timing-function: cubic-bezier(.3, .7, .2, 1); }
  18.52%, 40.74% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .4, 1); }
  59.26%, 68.52% { transform: scale(.16); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.85% { transform: scale(.02); animation-timing-function: steps(1, end); }
  76.94%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-minimize-2 .la-minimize-2__ne, .la-minimize-2 .la-minimize-2__sw, .la-minimize-2 .la-minimize-2__fx-tile, .la-minimize-2 .la-minimize-2__tile { animation: none !important; } }
`

export function Minimize2Icon({ size = 24, animate, className, ...props }: Minimize2IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const offId = `la-minimize-2-off-${uid}`
  const arrowsId = `la-minimize-2-arrows-${uid}`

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
      className={`la-minimize-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={offId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-minimize-2__tile" fill="#000" stroke="none" d="M3 .8h18A2.2 2.2 0 0 1 23.2 3v18a2.2 2.2 0 0 1-2.2 2.200H3A2.2 2.2 0 0 1 .8 21V3A2.2 2.2 0 0 1 3 .8z" />
        </mask>
        <mask id={arrowsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-minimize-2__ne">
            <path stroke="#000" d="m14 10 7-7" />
            <path stroke="#000" d="M20 10h-6V4" />
          </g>
          <g className="la-minimize-2__sw">
            <path stroke="#000" d="m3 21 7-7" />
            <path stroke="#000" d="M4 14h6v6" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${offId})`}>
        <g className="la-minimize-2__ne">
          <path d="m14 10 7-7" />
          <path d="M20 10h-6V4" />
        </g>
        <g className="la-minimize-2__sw">
          <path d="m3 21 7-7" />
          <path d="M4 14h6v6" />
        </g>
      </g>
      <g mask={`url(#${arrowsId})`}>
        <path className="la-minimize-2__fx-tile" fill="currentColor" stroke="none" d="M3 .8h18A2.2 2.2 0 0 1 23.2 3v18a2.2 2.2 0 0 1-2.2 2.200H3A2.2 2.2 0 0 1 .8 21V3A2.2 2.2 0 0 1 3 .8z" />
      </g>
    </svg>
  )
}

export default Minimize2Icon
