import { type SVGProps, useId } from 'react'

export interface MinimizeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out of the way: a video is on, full screen, with the corners white on it; the corners push in and squeeze it down
// to a little tile, which drops between them to the bottom of the screen and is put away there.
const css = `
.la-minimize .la-minimize__screen { transform: scale(0); }
.la-minimize .la-minimize__fx-video { opacity: 0; }
.la-minimize .la-minimize__fx-video { transform-box: view-box; transform-origin: 12px 12px; }
.la-minimize .la-minimize__screen { transform-box: view-box; transform-origin: 12px 12px; }
.la-minimize:hover .la-minimize__nw, .la-minimize.la-on .la-minimize__nw { animation: la-minimize-nw 1.1s both; }
.la-minimize:hover .la-minimize__ne, .la-minimize.la-on .la-minimize__ne { animation: la-minimize-ne 1.1s both; }
.la-minimize:hover .la-minimize__sw, .la-minimize.la-on .la-minimize__sw { animation: la-minimize-sw 1.1s both; }
.la-minimize:hover .la-minimize__se, .la-minimize.la-on .la-minimize__se { animation: la-minimize-se 1.1s both; }
.la-minimize:hover .la-minimize__fx-video, .la-minimize.la-on .la-minimize__fx-video { animation: la-minimize-video 1.1s both; }
.la-minimize:hover .la-minimize__screen, .la-minimize.la-on .la-minimize__screen { animation: la-minimize-screen 1.1s both; }
@keyframes la-minimize-nw {
  0%, 32.73% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  50.91%, 58.18% { transform: translate(1.5px, 1.5px); animation-timing-function: ease-in-out; }
  78.18%, 100% { transform: none; }
}
@keyframes la-minimize-ne {
  0%, 32.73% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  50.91%, 58.18% { transform: translate(-1.5px, 1.5px); animation-timing-function: ease-in-out; }
  78.18%, 100% { transform: none; }
}
@keyframes la-minimize-sw {
  0%, 32.73% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  50.91%, 58.18% { transform: translate(1.5px, -1.5px); animation-timing-function: ease-in-out; }
  78.18%, 100% { transform: none; }
}
@keyframes la-minimize-se {
  0%, 32.73% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  50.91%, 58.18% { transform: translate(-1.5px, -1.5px); animation-timing-function: ease-in-out; }
  78.18%, 100% { transform: none; }
}
@keyframes la-minimize-video {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  1.82% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.3, .7, .2, 1); }
  17.27%, 34.55% { opacity: 1; transform: scale(1.06); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  52.73%, 60% { opacity: 1; transform: scale(.22); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  77.27% { opacity: 1; transform: translateY(8px) scale(.2); animation-timing-function: cubic-bezier(.4, 0, 1, 1); }
  86.36% { opacity: 1; transform: translateY(9.500px) scale(.04); animation-timing-function: steps(1, end); }
  86.45%, 100% { opacity: 0; transform: none; }
}
@keyframes la-minimize-screen {
  0%, 1.82% { transform: scale(.1); animation-timing-function: cubic-bezier(.3, .7, .2, 1); }
  17.27%, 34.55% { transform: scale(1.06); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  52.73%, 60% { transform: scale(.22); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  77.27% { transform: translateY(8px) scale(.2); animation-timing-function: cubic-bezier(.4, 0, 1, 1); }
  86.36% { transform: translateY(9.500px) scale(.04); animation-timing-function: steps(1, end); }
  86.45%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-minimize .la-minimize__nw, .la-minimize .la-minimize__ne, .la-minimize .la-minimize__sw, .la-minimize .la-minimize__se, .la-minimize .la-minimize__fx-video, .la-minimize .la-minimize__screen { animation: none !important; } }
`

export function MinimizeIcon({ size = 24, animate, className, ...props }: MinimizeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const offId = `la-minimize-off-${uid}`
  const cornersId = `la-minimize-corners-${uid}`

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
      className={`la-minimize${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={offId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-minimize__screen" fill="#000" stroke="none" d="M4.5 2h15A2.5 2.5 0 0 1 22 4.500v15a2.5 2.5 0 0 1-2.5 2.500h-15A2.5 2.5 0 0 1 2 19.500v-15A2.5 2.5 0 0 1 4.5 2z" />
        </mask>
        <mask id={cornersId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-minimize__nw" stroke="#000" d="M8 3v3a2 2 0 0 1-2 2H3" />
          <path className="la-minimize__ne" stroke="#000" d="M21 8h-3a2 2 0 0 1-2-2V3" />
          <path className="la-minimize__sw" stroke="#000" d="M3 16h3a2 2 0 0 1 2 2v3" />
          <path className="la-minimize__se" stroke="#000" d="M16 21v-3a2 2 0 0 1 2-2h3" />
        </mask>
      </defs>
      <g mask={`url(#${offId})`}>
        <path className="la-minimize__nw" d="M8 3v3a2 2 0 0 1-2 2H3" />
        <path className="la-minimize__ne" d="M21 8h-3a2 2 0 0 1-2-2V3" />
        <path className="la-minimize__sw" d="M3 16h3a2 2 0 0 1 2 2v3" />
        <path className="la-minimize__se" d="M16 21v-3a2 2 0 0 1 2-2h3" />
      </g>
      <g mask={`url(#${cornersId})`}>
        <path className="la-minimize__fx-video" fill="currentColor" stroke="none" fillRule="evenodd" d="M4.5 2h15A2.5 2.5 0 0 1 22 4.500v15a2.5 2.5 0 0 1-2.5 2.500h-15A2.5 2.5 0 0 1 2 19.500v-15A2.5 2.5 0 0 1 4.5 2zM10.2 9.400v5.200a.5.5 0 0 0 .8.4l3.9-2.600a.5.5 0 0 0 0-.8l-3.9-2.600a.5.5 0 0 0-.8.4z" />
      </g>
    </svg>
  )
}

export default MinimizeIcon
