import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BrickWallIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bricklaying: solid bricks are set into the wall one at a time, course by course from the ground up, each with a
// line of mortar round it, until the whole wall stands solid; then the ink runs down out of it and leaves the
// drawing. A halo that moves with each brick clears the lines around it, so the mortar shows.
const css = `
.la-brick-wall .la-brick-wall__fx-a, .la-brick-wall .la-brick-wall__fx-b, .la-brick-wall .la-brick-wall__fx-c, .la-brick-wall .la-brick-wall__fx-e, .la-brick-wall .la-brick-wall__fx-d, .la-brick-wall .la-brick-wall__fx-f, .la-brick-wall .la-brick-wall__fx-g, .la-brick-wall .la-brick-wall__fx-h { opacity: 0; }
.la-brick-wall:hover .la-brick-wall__fx-a, .la-brick-wall.la-on .la-brick-wall__fx-a { animation: la-brick-wall-a 1.2s both; }
.la-brick-wall:hover .la-brick-wall__fx-b, .la-brick-wall.la-on .la-brick-wall__fx-b { animation: la-brick-wall-b 1.2s both; }
.la-brick-wall:hover .la-brick-wall__fx-c, .la-brick-wall.la-on .la-brick-wall__fx-c { animation: la-brick-wall-c 1.2s both; }
.la-brick-wall:hover .la-brick-wall__fx-e, .la-brick-wall.la-on .la-brick-wall__fx-e { animation: la-brick-wall-e 1.2s both; }
.la-brick-wall:hover .la-brick-wall__fx-d, .la-brick-wall.la-on .la-brick-wall__fx-d { animation: la-brick-wall-d 1.2s both; }
.la-brick-wall:hover .la-brick-wall__fx-f, .la-brick-wall.la-on .la-brick-wall__fx-f { animation: la-brick-wall-f 1.2s both; }
.la-brick-wall:hover .la-brick-wall__fx-g, .la-brick-wall.la-on .la-brick-wall__fx-g { animation: la-brick-wall-g 1.2s both; }
.la-brick-wall:hover .la-brick-wall__fx-h, .la-brick-wall.la-on .la-brick-wall__fx-h { animation: la-brick-wall-h 1.2s both; }
.la-brick-wall:hover .la-brick-wall__level, .la-brick-wall.la-on .la-brick-wall__level { animation: la-brick-wall-level 1.2s both; }
@keyframes la-brick-wall-a {
  0% { opacity: 0; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  10.83% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  92.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brick-wall-b {
  0% { opacity: 0; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  6.83% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  16% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  92.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brick-wall-c {
  0% { opacity: 0; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  12% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  21.17% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  92.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brick-wall-e {
  0% { opacity: 0; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  17.17% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  26.33% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  92.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brick-wall-d {
  0% { opacity: 0; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  22.33% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  31.5% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  92.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brick-wall-f {
  0% { opacity: 0; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  27.5% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  36.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  92.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brick-wall-g {
  0% { opacity: 0; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  32.67% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  41.83% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  92.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brick-wall-h {
  0% { opacity: 0; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  37.83% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  47% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  92.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brick-wall-level {
  0%, 61.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  92.5% { transform: translateY(23px); animation-timing-function: steps(1, end); }
  92.92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-brick-wall .la-brick-wall__fx-a, .la-brick-wall .la-brick-wall__fx-b, .la-brick-wall .la-brick-wall__fx-c, .la-brick-wall .la-brick-wall__fx-e, .la-brick-wall .la-brick-wall__fx-d, .la-brick-wall .la-brick-wall__fx-f, .la-brick-wall .la-brick-wall__fx-g, .la-brick-wall .la-brick-wall__fx-h, .la-brick-wall .la-brick-wall__level { animation: none !important; } }
`

export function BrickWallIcon({ size = 24, animate, className, ...props }: BrickWallIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const planId = `la-brick-wall-plan-${uid}`
  const wallId = `la-brick-wall-wall-${uid}`
  const leftId = `la-brick-wall-left-${uid}`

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
        <clipPath id={leftId}>
          <path className="la-brick-wall__level" d="M0 0h24v24H0z" />
        </clipPath>
        <mask id={planId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g clipPath={`url(#${leftId})`} fill="#000" stroke="none">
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
      <g clipPath={`url(#${leftId})`}>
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
      </g>
    </svg>
  )
}

export default BrickWallIcon
