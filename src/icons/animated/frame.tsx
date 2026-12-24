import { type SVGProps, useId } from 'react'

export interface FrameIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A new frame, drawn out: the right and bottom lines run up to the top left corner, then are dragged out
// diagonally to full size with the area between them solid; it holds for a beat, and the frame clears the same
// way.
const css = `
.la-frame .la-frame__fx-area { opacity: 0; }
.la-frame .la-frame__fx-area, .la-frame .la-frame__clear { transform-box: view-box; transform-origin: 6px 6px; }
.la-frame:hover .la-frame__bottom, .la-frame.la-on .la-frame__bottom { animation: la-frame-bottom 0.9s both; }
.la-frame:hover .la-frame__right, .la-frame.la-on .la-frame__right { animation: la-frame-right 0.9s both; }
.la-frame:hover .la-frame__fx-area, .la-frame.la-on .la-frame__fx-area { animation: la-frame-area 0.9s both; }
.la-frame:hover .la-frame__clear, .la-frame.la-on .la-frame__clear { animation: la-frame-clear 0.9s both; }
@keyframes la-frame-bottom {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.33%, 32.22% { transform: translate(0px, -8.2px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  57.78%, 100% { transform: none; }
}
@keyframes la-frame-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.33%, 32.22% { transform: translate(-8.2px, 0px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  57.78%, 100% { transform: none; }
}
@keyframes la-frame-area {
  0% { opacity: 0; transform: scale(0.317); animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; transform: scale(0.317); animation-timing-function: steps(1, end); }
  32.22% { opacity: 1; transform: scale(0.317); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  57.78% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 0; transform: none; }
}
@keyframes la-frame-clear {
  0% { transform: scale(0); animation-timing-function: linear; }
  68.89% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.44%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-frame .la-frame__bottom, .la-frame .la-frame__right, .la-frame .la-frame__fx-area, .la-frame .la-frame__clear { animation: none !important; } }
`

export function FrameIcon({ size = 24, animate, className, ...props }: FrameIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const areaId = `la-frame-area-${uid}`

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
      className={`la-frame${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={areaId}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-frame__clear" fill="#000" stroke="none" d="M6 6h12v12H6z" />
        </mask>
      </defs>
      <g mask={`url(#${areaId})`}>
        <path className="la-frame__fx-area" fill="currentColor" stroke="none" d="M6 6h12v12H6z" />
      </g>
      <line x1="22" x2="2" y1="6" y2="6" />
      <line className="la-frame__bottom" x1="22" x2="2" y1="18" y2="18" />
      <line x1="6" x2="6" y1="2" y2="22" />
      <line className="la-frame__right" x1="18" x2="18" y1="2" y2="22" />
    </svg>
  )
}

export default FrameIcon
