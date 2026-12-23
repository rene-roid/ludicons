import { type SVGProps, useId } from 'react'

export interface BoomBoxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bass drop: the middle button is pushed down and the music hits: on every beat both speakers punch out solid and
// kick the box up off the floor, and notes jump up from behind it.
const css = `
.la-boom-box { overflow: visible; }
.la-boom-box .la-boom-box__fx-note-1, .la-boom-box .la-boom-box__fx-note-2, .la-boom-box .la-boom-box__fx-cone { opacity: 0; }
.la-boom-box .la-boom-box__box { transform-box: view-box; transform-origin: 12px 21px; }
.la-boom-box .la-boom-box__fx-cone { transform-box: fill-box; transform-origin: center; }
.la-boom-box:hover .la-boom-box__play, .la-boom-box.la-on .la-boom-box__play { animation: la-boom-box-play 1.2s both; }
.la-boom-box:hover .la-boom-box__box, .la-boom-box.la-on .la-boom-box__box { animation: la-boom-box-box 1.2s both; }
.la-boom-box:hover .la-boom-box__fx-cone, .la-boom-box.la-on .la-boom-box__fx-cone { animation: la-boom-box-cone 1.2s both; }
.la-boom-box:hover .la-boom-box__fx-note-1, .la-boom-box.la-on .la-boom-box__fx-note-1 { animation: la-boom-box-note-1 1.2s both; }
.la-boom-box:hover .la-boom-box__fx-note-2, .la-boom-box.la-on .la-boom-box__fx-note-2 { animation: la-boom-box-note-2 1.2s both; }
@keyframes la-boom-box-play {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  5%, 9.17% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.85; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.83%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-boom-box-box {
  0%, 10.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.33% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25%, 38.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.83% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.5%, 65.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.33% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80%, 100% { transform: none; }
}
@keyframes la-boom-box-cone {
  0% { opacity: 0; transform: scale(.7); animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.42% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.5% { opacity: 1; transform: scale(.7); animation-timing-function: steps(1, end); }
  27.67% { opacity: 0; transform: scale(.7); animation-timing-function: steps(1, end); }
  38.33% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.92% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55% { opacity: 1; transform: scale(.7); animation-timing-function: steps(1, end); }
  55.17% { opacity: 0; transform: scale(.7); animation-timing-function: steps(1, end); }
  65.83% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.42% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.5% { opacity: 1; transform: scale(.7); animation-timing-function: steps(1, end); }
  82.67%, 100% { opacity: 0; transform: scale(.7); }
}
@keyframes la-boom-box-note-1 {
  0% { opacity: 0; transform: translate(7px, 9px); animation-timing-function: steps(1, end); }
  11.67% { opacity: 1; transform: translate(7px, 9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.83%, 80.83% { opacity: 1; transform: translate(7px, -.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { opacity: 1; transform: translate(7px, 9px); animation-timing-function: steps(1, end); }
  90.17%, 100% { opacity: 0; transform: translate(7px, 9px); }
}
@keyframes la-boom-box-note-2 {
  0% { opacity: 0; transform: translate(16.8px, 9px); animation-timing-function: steps(1, end); }
  39.17% { opacity: 1; transform: translate(16.8px, 9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33%, 80.83% { opacity: 1; transform: translate(16.8px, -.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { opacity: 1; transform: translate(16.8px, 9px); animation-timing-function: steps(1, end); }
  90.17%, 100% { opacity: 0; transform: translate(16.8px, 9px); }
}
@media (prefers-reduced-motion: reduce) { .la-boom-box .la-boom-box__play, .la-boom-box .la-boom-box__box, .la-boom-box .la-boom-box__fx-cone, .la-boom-box .la-boom-box__fx-note-1, .la-boom-box .la-boom-box__fx-note-2 { animation: none !important; } }
`

export function BoomBoxIcon({ size = 24, animate, className, ...props }: BoomBoxIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-boom-box-behind-${uid}`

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
      className={`la-boom-box${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={behindId}>
          <path d="M-4-14h32V2H-4z" />
        </clipPath>
      </defs>
      <g className="la-boom-box__box">
        <g clipPath={`url(#${behindId})`}>
          <path className="la-boom-box__fx-note-1" d="M-2.4 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0M-.4 0V-5.6c.2 1.7 2.9 1.7 2.9 4" />
          <path className="la-boom-box__fx-note-2" d="M-3.2 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0M1.2-.8a1 1 0 1 0 2 0a1 1 0 1 0-2 0M-1.2 0V-5l4.4-.8v5" />
        </g>
        <path d="M4 9V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
        <path d="M8 8v1" />
        <path className="la-boom-box__play" pathLength={1} d="M12 8v1" />
        <path d="M16 8v1" />
        <rect width="20" height="12" x="2" y="9" rx="2" />
        <circle cx="8" cy="15" r="2" />
        <circle cx="16" cy="15" r="2" />
        <circle className="la-boom-box__fx-cone" cx="8" cy="15" r="3.6" fill="currentColor" stroke="none" />
        <circle className="la-boom-box__fx-cone" cx="16" cy="15" r="3.6" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default BoomBoxIcon
