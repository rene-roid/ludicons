import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BoomBoxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Music on: the middle button is pushed down, both speakers beat out solid three times, and two notes rise from
// behind the box, one on the first beat and one on the second, before they sink back.
const css = `
.la-boom-box { overflow: visible; }
.la-boom-box .la-boom-box__fx-note-1, .la-boom-box .la-boom-box__fx-note-2, .la-boom-box .la-boom-box__fx-cone { opacity: 0; }
.la-boom-box .la-boom-box__fx-cone { transform-box: fill-box; transform-origin: center; }
.la-boom-box:hover .la-boom-box__play, .la-boom-box.la-on .la-boom-box__play { animation: la-boom-box-play 1.15s both; }
.la-boom-box:hover .la-boom-box__fx-cone, .la-boom-box.la-on .la-boom-box__fx-cone { animation: la-boom-box-cone 1.15s both; }
.la-boom-box:hover .la-boom-box__fx-note-1, .la-boom-box.la-on .la-boom-box__fx-note-1 { animation: la-boom-box-note-1 1.15s both; }
.la-boom-box:hover .la-boom-box__fx-note-2, .la-boom-box.la-on .la-boom-box__fx-note-2 { animation: la-boom-box-note-2 1.15s both; }
@keyframes la-boom-box-play {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  7.83%, 11.3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.85; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  26.09%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-boom-box-cone {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  10.43% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  11.3% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.13% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  34.78% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  36.52% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.35% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  60% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  61.74% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  85.22% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  85.65%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-boom-box-note-1 {
  0% { opacity: 0; transform: translate(7px, 9px); animation-timing-function: steps(1, end); }
  13.04% { opacity: 1; transform: translate(7px, 9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.17%, 72.17% { opacity: 1; transform: translate(7px, -.9px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  96.52% { opacity: 1; transform: translate(7px, 9px); animation-timing-function: steps(1, end); }
  96.96%, 100% { opacity: 0; transform: translate(7px, 9px); }
}
@keyframes la-boom-box-note-2 {
  0% { opacity: 0; transform: translate(16.8px, 9px); animation-timing-function: steps(1, end); }
  38.26% { opacity: 1; transform: translate(16.8px, 9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.39%, 72.17% { opacity: 1; transform: translate(16.8px, -.9px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  96.52% { opacity: 1; transform: translate(16.8px, 9px); animation-timing-function: steps(1, end); }
  96.96%, 100% { opacity: 0; transform: translate(16.8px, 9px); }
}
@media (prefers-reduced-motion: reduce) { .la-boom-box .la-boom-box__play, .la-boom-box .la-boom-box__fx-cone, .la-boom-box .la-boom-box__fx-note-1, .la-boom-box .la-boom-box__fx-note-2 { animation: none !important; } }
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
    </svg>
  )
}

export default BoomBoxIcon
