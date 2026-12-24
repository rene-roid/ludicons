import { type SVGProps } from 'react'

export interface MopedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A ride into town: the moped lifts its front wheel a little as it pulls away, the dashes of the road run past
// under its wheels, and it comes down level again as it slows.
const css = `
.la-moped .la-moped__ride { transform-box: view-box; transform-origin: 5px 20px; }
.la-moped .la-moped__fx-road-1, .la-moped .la-moped__fx-road-2, .la-moped .la-moped__fx-road-3 { opacity: 0; }
.la-moped:hover .la-moped__ride, .la-moped.la-on .la-moped__ride { animation: la-moped-ride 1.04s both; }
.la-moped:hover .la-moped__fx-road-1, .la-moped.la-on .la-moped__fx-road-1 { animation: la-moped-road-1 1.04s both; }
.la-moped:hover .la-moped__fx-road-2, .la-moped.la-on .la-moped__fx-road-2 { animation: la-moped-road-2 1.04s both; }
.la-moped:hover .la-moped__fx-road-3, .la-moped.la-on .la-moped__fx-road-3 { animation: la-moped-road-3 1.04s both; }
@keyframes la-moped-ride {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.92% { transform: rotate(-7deg); animation-timing-function: linear; }
  46.15% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  96.15%, 100% { transform: none; }
}
@keyframes la-moped-road-1 {
  0% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: .2; animation-timing-function: steps(1, end); }
  5.77% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: .19; animation-timing-function: cubic-bezier(.35, .1, .55, 1); }
  46.15% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  46.25%, 100% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: -.99; }
}
@keyframes la-moped-road-2 {
  0% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: .2; animation-timing-function: steps(1, end); }
  23.08% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: .19; animation-timing-function: cubic-bezier(.35, .1, .55, 1); }
  65.38% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  65.48%, 100% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: -.99; }
}
@keyframes la-moped-road-3 {
  0% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: .2; animation-timing-function: steps(1, end); }
  41.35% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: .19; animation-timing-function: cubic-bezier(.35, .1, .55, 1); }
  86.54% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  86.63%, 100% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: -.99; }
}
@media (prefers-reduced-motion: reduce) { .la-moped .la-moped__ride, .la-moped .la-moped__fx-road-1, .la-moped .la-moped__fx-road-2, .la-moped .la-moped__fx-road-3 { animation: none !important; } }
`

export function MopedIcon({ size = 24, animate, className, ...props }: MopedIconProps) {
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
      className={`la-moped${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-moped__ride">
        <path d="m18.16 14.12-2.927-8.447A1 1 0 0 0 14.288 5H13" />
        <path d="M19 10a7 7 0 0 0-6.928 6" />
        <path d="M2 10h5.5a3 3 0 0 1 2.747 1.795l1.669 3.803A1 1 0 0 1 11.01 17H8" />
        <circle cx="19" cy="17" r="3" />
        <circle cx="5" cy="17" r="3" />
      </g>
      <path className="la-moped__fx-road-1" pathLength={1} d="M22 23H2" />
      <path className="la-moped__fx-road-2" pathLength={1} d="M22 23H2" />
      <path className="la-moped__fx-road-3" pathLength={1} d="M22 23H2" />
    </svg>
  )
}

export default MopedIcon
