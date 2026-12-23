import type { SVGProps } from 'react'
import { useId } from 'react'

export interface DoorClosedLockedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unlocked, used and locked again: the padlock's shackle springs open, the door swings open on its hinges, slams
// shut, and the shackle snaps closed behind it, knocking the padlock down.
const css = `
.la-door-closed-locked .la-door-closed-locked__fx-edge { transform-box: view-box; transform-origin: 10px 12px; opacity: 0; }
.la-door-closed-locked .la-door-closed-locked__fx-top { transform-box: view-box; transform-origin: 17.325px 3.026px; opacity: 0; }
.la-door-closed-locked .la-door-closed-locked__fx-bottom { transform-box: view-box; transform-origin: 19px 21px; opacity: 0; }
.la-door-closed-locked .la-door-closed-locked__fx-cut-top { transform-box: view-box; transform-origin: 17.3px 3px; opacity: 0; }
.la-door-closed-locked .la-door-closed-locked__fx-cut-floor { transform-box: view-box; transform-origin: 18px 21px; opacity: 0; }
.la-door-closed-locked .la-door-closed-locked__shackle { transform-box: view-box; transform-origin: 20px 16px; }
.la-door-closed-locked:hover .la-door-closed-locked__fx-edge, .la-door-closed-locked.la-on .la-door-closed-locked__fx-edge { animation: la-door-closed-locked-edge 1.2s both; }
.la-door-closed-locked:hover .la-door-closed-locked__fx-top, .la-door-closed-locked.la-on .la-door-closed-locked__fx-top { animation: la-door-closed-locked-top 1.2s both; }
.la-door-closed-locked:hover .la-door-closed-locked__fx-bottom, .la-door-closed-locked.la-on .la-door-closed-locked__fx-bottom { animation: la-door-closed-locked-bottom 1.2s both; }
.la-door-closed-locked:hover .la-door-closed-locked__fx-cut-top, .la-door-closed-locked.la-on .la-door-closed-locked__fx-cut-top { animation: la-door-closed-locked-cut-top 1.2s both; }
.la-door-closed-locked:hover .la-door-closed-locked__fx-cut-floor, .la-door-closed-locked.la-on .la-door-closed-locked__fx-cut-floor { animation: la-door-closed-locked-cut-floor 1.2s both; }
.la-door-closed-locked:hover .la-door-closed-locked__knob, .la-door-closed-locked.la-on .la-door-closed-locked__knob { animation: la-door-closed-locked-turn 1.2s both; }
.la-door-closed-locked:hover .la-door-closed-locked__frame, .la-door-closed-locked.la-on .la-door-closed-locked__frame { animation: la-door-closed-locked-slam 1.2s both; }
.la-door-closed-locked:hover .la-door-closed-locked__shackle, .la-door-closed-locked.la-on .la-door-closed-locked__shackle { animation: la-door-closed-locked-snap 1.2s both; }
.la-door-closed-locked:hover .la-door-closed-locked__lock, .la-door-closed-locked.la-on .la-door-closed-locked__lock { animation: la-door-closed-locked-jolt 1.2s both; }
@keyframes la-door-closed-locked-edge {
  0%, 20% { opacity: 0; transform: translateX(-2px) scaleY(.96); animation-timing-function: steps(1, end); }
  20.01% { opacity: 1; transform: translateX(-2.2px) scaleY(.956); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  40%, 50% { opacity: 1; transform: translateX(.6px) scaleY(1.012); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62% { opacity: 1; transform: translateX(-2.2px) scaleY(.956); animation-timing-function: steps(1, end); }
  62.01%, 100% { opacity: 0; transform: translateX(-2px) scaleY(.96); }
}
@keyframes la-door-closed-locked-top {
  0%, 20% { opacity: 0; transform: scaleX(1.325) skewY(-3.762deg); animation-timing-function: steps(1, end); }
  20.01% { opacity: 1; transform: scaleX(1.357) skewY(-4.137deg); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  40%, 50% { opacity: 1; transform: scaleX(.903) skewY(1.13deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62% { opacity: 1; transform: scaleX(1.357) skewY(-4.137deg); animation-timing-function: steps(1, end); }
  62.01%, 100% { opacity: 0; transform: scaleX(1.325) skewY(-3.762deg); }
}
@keyframes la-door-closed-locked-bottom {
  0%, 20% { opacity: 0; transform: scaleX(1.254) skewY(2.885deg); animation-timing-function: steps(1, end); }
  20.01% { opacity: 1; transform: scaleX(1.279) skewY(3.173deg); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  40%, 50% { opacity: 1; transform: scaleX(.924) skewY(-.866deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62% { opacity: 1; transform: scaleX(1.279) skewY(3.173deg); animation-timing-function: steps(1, end); }
  62.01%, 100% { opacity: 0; transform: scaleX(1.254) skewY(2.885deg); }
}
@keyframes la-door-closed-locked-cut-top {
  0%, 20% { opacity: 0; transform: scaleX(1.274); animation-timing-function: steps(1, end); }
  20.01% { opacity: 1; transform: scaleX(1.301); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  40%, 50% { opacity: 1; transform: scaleX(.918); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62% { opacity: 1; transform: scaleX(1.301); animation-timing-function: steps(1, end); }
  62.01%, 100% { opacity: 0; transform: scaleX(1.274); }
}
@keyframes la-door-closed-locked-cut-floor {
  0%, 20% { opacity: 0; transform: scaleX(1.25); animation-timing-function: steps(1, end); }
  20.01% { opacity: 1; transform: scaleX(1.275); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  40%, 50% { opacity: 1; transform: scaleX(.925); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62% { opacity: 1; transform: scaleX(1.275); animation-timing-function: steps(1, end); }
  62.01%, 100% { opacity: 0; transform: scaleX(1.25); }
}
@keyframes la-door-closed-locked-turn {
  0%, 20% { transform: none; animation-timing-function: steps(1, end); }
  20.01% { transform: translateX(2.2px); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  40%, 50% { transform: translateX(4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62% { transform: translateX(2.2px); animation-timing-function: steps(1, end); }
  62.01%, 100% { transform: none; }
}
@keyframes la-door-closed-locked-slam {
  0%, 62% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 70% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-door-closed-locked-snap {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18%, 64% { transform: translateY(-1.2px) rotate(34deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73%, 100% { transform: none; }
}
@keyframes la-door-closed-locked-jolt {
  0%, 72% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76%, 80% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-door-closed-locked .la-door-closed-locked__fx-edge, .la-door-closed-locked .la-door-closed-locked__fx-top, .la-door-closed-locked .la-door-closed-locked__fx-bottom, .la-door-closed-locked .la-door-closed-locked__fx-cut-top, .la-door-closed-locked .la-door-closed-locked__fx-cut-floor, .la-door-closed-locked .la-door-closed-locked__knob, .la-door-closed-locked .la-door-closed-locked__frame, .la-door-closed-locked .la-door-closed-locked__shackle, .la-door-closed-locked .la-door-closed-locked__lock { animation: none !important; } }
`

export function DoorClosedLockedIcon({ size = 24, animate, className, ...props }: DoorClosedLockedIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-door-closed-locked${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-door-closed-locked-open`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-door-closed-locked__fx-cut-top" x="10" y="1" width="7.3" height="4" fill="#000" stroke="none" />
          <rect className="la-door-closed-locked__fx-cut-floor" x="10" y="19.5" width="8" height="3" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-door-closed-locked-clear`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect x="12.2" y="9" width="14" height="16" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-door-closed-locked__frame">
        <g mask={`url(#${id}-door-closed-locked-open)`}>
          <path d="M19 8V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
          <path d="M2 21h8" />
        </g>
        <g mask={`url(#${id}-door-closed-locked-clear)`}>
          <path className="la-door-closed-locked__fx-top" d="M17.325 3.026l-6.163-1.013" />
          <path className="la-door-closed-locked__fx-bottom" d="M19 21l-7.876.992" />
          <path className="la-door-closed-locked__fx-edge" d="M11.162 2.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992" />
        </g>
        <path className="la-door-closed-locked__knob" d="M9 12h.01" />
      </g>
      <g className="la-door-closed-locked__lock">
        <path className="la-door-closed-locked__shackle" d="M20 16v-2a2 2 0 0 0-4 0v2" />
        <rect x="14" y="16" width="8" height="5" rx="1" />
      </g>
    </svg>
  )
}

export default DoorClosedLockedIcon
