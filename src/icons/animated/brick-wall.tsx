import { type SVGProps, useId } from 'react'

export interface BrickWallIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bricklaying: solid bricks drop into the wall one at a time, course by course from the ground up, each landing where
// the drawing says it goes with a line of mortar round it, until the whole wall stands solid; then it turns back into
// the drawing from the top course down. A halo riding with each brick clears the lines around it, so the mortar
// shows.
const css = `
.la-brick-wall .la-brick-wall__fx-a { opacity: 0; }
.la-brick-wall .la-brick-wall__fx-b { opacity: 0; }
.la-brick-wall .la-brick-wall__fx-c { opacity: 0; }
.la-brick-wall .la-brick-wall__fx-e { opacity: 0; }
.la-brick-wall .la-brick-wall__fx-d { opacity: 0; }
.la-brick-wall .la-brick-wall__fx-f { opacity: 0; }
.la-brick-wall .la-brick-wall__fx-g { opacity: 0; }
.la-brick-wall .la-brick-wall__fx-h { opacity: 0; }
.la-brick-wall:hover .la-brick-wall__fx-a, .la-brick-wall.la-on .la-brick-wall__fx-a { animation: la-brick-wall-drop-a 1.3s both; }
.la-brick-wall:hover .la-brick-wall__fx-b, .la-brick-wall.la-on .la-brick-wall__fx-b { animation: la-brick-wall-drop-b 1.3s both; }
.la-brick-wall:hover .la-brick-wall__fx-c, .la-brick-wall.la-on .la-brick-wall__fx-c { animation: la-brick-wall-drop-c 1.3s both; }
.la-brick-wall:hover .la-brick-wall__fx-e, .la-brick-wall.la-on .la-brick-wall__fx-e { animation: la-brick-wall-drop-e 1.3s both; }
.la-brick-wall:hover .la-brick-wall__fx-d, .la-brick-wall.la-on .la-brick-wall__fx-d { animation: la-brick-wall-drop-d 1.3s both; }
.la-brick-wall:hover .la-brick-wall__fx-f, .la-brick-wall.la-on .la-brick-wall__fx-f { animation: la-brick-wall-drop-f 1.3s both; }
.la-brick-wall:hover .la-brick-wall__fx-g, .la-brick-wall.la-on .la-brick-wall__fx-g { animation: la-brick-wall-drop-g 1.3s both; }
.la-brick-wall:hover .la-brick-wall__fx-h, .la-brick-wall.la-on .la-brick-wall__fx-h { animation: la-brick-wall-drop-h 1.3s both; }
@keyframes la-brick-wall-drop-a {
  0% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  3.08% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  87.69%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brick-wall-drop-b {
  0% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  9.08% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  87.69%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brick-wall-drop-c {
  0% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  15.08% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  87.69%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brick-wall-drop-e {
  0% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  21.08% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  82.31%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brick-wall-drop-d {
  0% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  27.08% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  82.31%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brick-wall-drop-f {
  0% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  33.08% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  76.92%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brick-wall-drop-g {
  0% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  39.08% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46.77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  76.92%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brick-wall-drop-h {
  0% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  45.08% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  76.92%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-brick-wall .la-brick-wall__fx-a, .la-brick-wall .la-brick-wall__fx-b, .la-brick-wall .la-brick-wall__fx-c, .la-brick-wall .la-brick-wall__fx-e, .la-brick-wall .la-brick-wall__fx-d, .la-brick-wall .la-brick-wall__fx-f, .la-brick-wall .la-brick-wall__fx-g, .la-brick-wall .la-brick-wall__fx-h { animation: none !important; } }
`

export function BrickWallIcon({ size = 24, animate, className, ...props }: BrickWallIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const planId = `la-brick-wall-plan-${uid}`
  const wallId = `la-brick-wall-wall-${uid}`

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
      className={`la-brick-wall${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={planId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <rect className="la-brick-wall__fx-a" x="1" y="14" width="8" height="9" />
            <rect className="la-brick-wall__fx-b" x="7" y="14" width="10" height="9" />
            <rect className="la-brick-wall__fx-c" x="15" y="14" width="8" height="9" />
            <rect className="la-brick-wall__fx-e" x="11" y="8" width="12" height="8" />
            <rect className="la-brick-wall__fx-d" x="1" y="8" width="12" height="8" />
            <rect className="la-brick-wall__fx-f" x="1" y="1" width="8" height="9" />
            <rect className="la-brick-wall__fx-g" x="7" y="1" width="10" height="9" />
            <rect className="la-brick-wall__fx-h" x="15" y="1" width="8" height="9" />
          </g>
        </mask>
        <clipPath id={wallId}>
          <rect x="2" y="2" width="20" height="20" rx="3" />
        </clipPath>
      </defs>
      <g mask={`url(#${planId})`}>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M12 9v6" />
        <path d="M16 15v6" />
        <path d="M16 3v6" />
        <path d="M3 15h18" />
        <path d="M3 9h18" />
        <path d="M8 15v6" />
        <path d="M8 3v6" />
      </g>
      <g clipPath={`url(#${wallId})`} fill="currentColor" stroke="none">
        <rect className="la-brick-wall__fx-a" x="2" y="15.75" width="5.25" height="6.25" rx=".6" />
        <rect className="la-brick-wall__fx-b" x="8.75" y="15.75" width="6.5" height="6.25" rx=".6" />
        <rect className="la-brick-wall__fx-c" x="16.75" y="15.75" width="5.25" height="6.25" rx=".6" />
        <rect className="la-brick-wall__fx-e" x="12.75" y="9.75" width="9.25" height="4.5" rx=".6" />
        <rect className="la-brick-wall__fx-d" x="2" y="9.75" width="9.25" height="4.5" rx=".6" />
        <rect className="la-brick-wall__fx-f" x="2" y="2" width="5.25" height="6.25" rx=".6" />
        <rect className="la-brick-wall__fx-g" x="8.75" y="2" width="6.5" height="6.25" rx=".6" />
        <rect className="la-brick-wall__fx-h" x="16.75" y="2" width="5.25" height="6.25" rx=".6" />
      </g>
    </svg>
  )
}

export default BrickWallIcon
