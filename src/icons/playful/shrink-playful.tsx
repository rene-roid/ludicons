import { type SVGProps, useId } from 'react'

export interface ShrinkPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Too big: a fat little fellow swells up in the middle and shoves the four arrows out to the corners; he looks both
// ways, and in three pushes from all sides they shrink him to a crumb, which is gone with a blink.
const css = `
.la-shrink-playful .la-shrink-playful__fx-ball { opacity: 0; }
.la-shrink-playful .la-shrink-playful__fx-ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-shrink-playful:hover .la-shrink-playful__nw, .la-shrink-playful.la-on .la-shrink-playful__nw { animation: la-shrink-playful-nw 1.1s both; }
.la-shrink-playful:hover .la-shrink-playful__ne, .la-shrink-playful.la-on .la-shrink-playful__ne { animation: la-shrink-playful-ne 1.1s both; }
.la-shrink-playful:hover .la-shrink-playful__sw, .la-shrink-playful.la-on .la-shrink-playful__sw { animation: la-shrink-playful-sw 1.1s both; }
.la-shrink-playful:hover .la-shrink-playful__se, .la-shrink-playful.la-on .la-shrink-playful__se { animation: la-shrink-playful-se 1.1s both; }
.la-shrink-playful:hover .la-shrink-playful__fx-ball, .la-shrink-playful.la-on .la-shrink-playful__fx-ball { animation: la-shrink-playful-ball 1.1s both; }
.la-shrink-playful:hover .la-shrink-playful__gaze, .la-shrink-playful.la-on .la-shrink-playful__gaze { animation: la-shrink-playful-gaze 1.1s both; }
@keyframes la-shrink-playful-nw {
  0%, 3.64% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 33.64% { transform: translate(-1.7px, -1.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.09%, 45.45% { transform: translate(-0.75px, -0.75px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.91%, 57.27% { transform: translate(0.05px, 0.05px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.73%, 80.91% { transform: translate(0.8px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.27%, 100% { transform: none; }
}
@keyframes la-shrink-playful-ne {
  0%, 3.64% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 33.64% { transform: translate(1.7px, -1.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.09%, 45.45% { transform: translate(0.75px, -0.75px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.91%, 57.27% { transform: translate(-0.05px, 0.05px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.73%, 80.91% { transform: translate(-0.8px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.27%, 100% { transform: none; }
}
@keyframes la-shrink-playful-sw {
  0%, 3.64% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 33.64% { transform: translate(-1.7px, 1.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.09%, 45.45% { transform: translate(-0.75px, 0.75px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.91%, 57.27% { transform: translate(0.05px, -0.05px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.73%, 80.91% { transform: translate(0.8px, -0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.27%, 100% { transform: none; }
}
@keyframes la-shrink-playful-se {
  0%, 3.64% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 33.64% { transform: translate(1.7px, 1.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.09%, 45.45% { transform: translate(0.75px, 0.75px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.91%, 57.27% { transform: translate(-0.05px, -0.05px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.73%, 80.91% { transform: translate(-0.8px, -0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.27%, 100% { transform: none; }
}
@keyframes la-shrink-playful-ball {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1.82% { opacity: 1; transform: scale(.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 33.64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.09%, 45.45% { opacity: 1; transform: scale(0.72); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.91%, 57.27% { opacity: 1; transform: scale(0.49); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.73% { opacity: 1; transform: scale(0.28); animation-timing-function: linear; }
  76.36% { opacity: 1; transform: scale(.28); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.82% { opacity: 1; transform: scale(.05); animation-timing-function: steps(1, end); }
  81.91%, 100% { opacity: 0; transform: none; }
}
@keyframes la-shrink-playful-gaze {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  11.82%, 20% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.64%, 28.18% { opacity: 1; transform: translate(-1.100px, -.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.82%, 35.45% { opacity: 1; transform: translate(1.100px, -.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.09%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shrink-playful .la-shrink-playful__nw, .la-shrink-playful .la-shrink-playful__ne, .la-shrink-playful .la-shrink-playful__sw, .la-shrink-playful .la-shrink-playful__se, .la-shrink-playful .la-shrink-playful__fx-ball, .la-shrink-playful .la-shrink-playful__gaze { animation: none !important; } }
`

export function ShrinkPlayfulIcon({ size = 24, animate, className, ...props }: ShrinkPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const eyesId = `la-shrink-playful-eyes-${uid}`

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
      className={`la-shrink-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={eyesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-shrink-playful__gaze" fill="#000" stroke="none" d="M10.250 10.250a1.2 1.75 0 1 0 0 3.500 1.2 1.75 0 1 0 0-3.500zM13.750 10.250a1.2 1.75 0 1 0 0 3.500 1.2 1.75 0 1 0 0-3.500z" />
        </mask>
      </defs>
      <path className="la-shrink-playful__nw" d="M9 4.2V9m0 0H4.2M9 9 3 3" />
      <path className="la-shrink-playful__ne" d="M15 4.2V9m0 0h4.8M15 9l6-6" />
      <path className="la-shrink-playful__sw" d="M9 19.8V15m0 0H4.2M9 15l-6 6" />
      <path className="la-shrink-playful__se" d="m15 15 6 6m-6-6v4.8m0-4.8h4.8" />
      <g className="la-shrink-playful__fx-ball">
        <circle className="la-shrink-playful__fx-ball-in" cx="12" cy="12" r="4.7" fill="currentColor" stroke="none" mask={`url(#${eyesId})`} />
      </g>
    </svg>
  )
}

export default ShrinkPlayfulIcon
