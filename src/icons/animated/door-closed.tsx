import type { SVGProps } from 'react'
import { useId } from 'react'

export interface DoorClosedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Someone walks through: the handle is pressed down, the door swings wide open on its right-hand hinges toward
// you, stands open, then slams shut and knocks the frame aside. The leaf is a stand-in made of door-open's own
// leaf; masks open the frame and the floor where it stands.
const css = `
.la-door-closed .la-door-closed__fx-edge { transform-box: view-box; transform-origin: 10px 12px; opacity: 0; }
.la-door-closed .la-door-closed__fx-top { transform-box: view-box; transform-origin: 17.325px 3.026px; opacity: 0; }
.la-door-closed .la-door-closed__fx-bottom { transform-box: view-box; transform-origin: 19px 21px; opacity: 0; }
.la-door-closed .la-door-closed__fx-cut-top { transform-box: view-box; transform-origin: 17.3px 3px; opacity: 0; }
.la-door-closed .la-door-closed__fx-cut-floor { transform-box: view-box; transform-origin: 18px 21px; opacity: 0; }
.la-door-closed:hover .la-door-closed__fx-edge, .la-door-closed.la-on .la-door-closed__fx-edge { animation: la-door-closed-edge 1.1s both; }
.la-door-closed:hover .la-door-closed__fx-top, .la-door-closed.la-on .la-door-closed__fx-top { animation: la-door-closed-top 1.1s both; }
.la-door-closed:hover .la-door-closed__fx-bottom, .la-door-closed.la-on .la-door-closed__fx-bottom { animation: la-door-closed-bottom 1.1s both; }
.la-door-closed:hover .la-door-closed__fx-cut-top, .la-door-closed.la-on .la-door-closed__fx-cut-top { animation: la-door-closed-cut-top 1.1s both; }
.la-door-closed:hover .la-door-closed__fx-cut-floor, .la-door-closed.la-on .la-door-closed__fx-cut-floor { animation: la-door-closed-cut-floor 1.1s both; }
.la-door-closed:hover .la-door-closed__knob, .la-door-closed.la-on .la-door-closed__knob { animation: la-door-closed-turn 1.1s both; }
.la-door-closed:hover .la-door-closed__frame, .la-door-closed.la-on .la-door-closed__frame { animation: la-door-closed-slam 1.1s both; }
@keyframes la-door-closed-edge {
  0%, 17% { opacity: 0; transform: translateX(-2px) scaleY(.96); animation-timing-function: steps(1, end); }
  17.01% { opacity: 1; transform: translateX(-2px) scaleY(.96); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  40%, 54% { opacity: 1; transform: translateX(2px) scaleY(1.04); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68% { opacity: 1; transform: translateX(-2px) scaleY(.96); animation-timing-function: steps(1, end); }
  68.01%, 100% { opacity: 0; transform: translateX(-2px) scaleY(.96); }
}
@keyframes la-door-closed-top {
  0%, 17% { opacity: 0; transform: scaleX(1.325) skewY(-3.762deg); animation-timing-function: steps(1, end); }
  17.01% { opacity: 1; transform: scaleX(1.325) skewY(-3.762deg); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  40%, 54% { opacity: 1; transform: scaleX(.675) skewY(3.762deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68% { opacity: 1; transform: scaleX(1.325) skewY(-3.762deg); animation-timing-function: steps(1, end); }
  68.01%, 100% { opacity: 0; transform: scaleX(1.325) skewY(-3.762deg); }
}
@keyframes la-door-closed-bottom {
  0%, 17% { opacity: 0; transform: scaleX(1.254) skewY(2.885deg); animation-timing-function: steps(1, end); }
  17.01% { opacity: 1; transform: scaleX(1.254) skewY(2.885deg); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  40%, 54% { opacity: 1; transform: scaleX(.746) skewY(-2.885deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68% { opacity: 1; transform: scaleX(1.254) skewY(2.885deg); animation-timing-function: steps(1, end); }
  68.01%, 100% { opacity: 0; transform: scaleX(1.254) skewY(2.885deg); }
}
@keyframes la-door-closed-cut-top {
  0%, 17% { opacity: 0; transform: scaleX(1.274); animation-timing-function: steps(1, end); }
  17.01% { opacity: 1; transform: scaleX(1.274); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  40%, 54% { opacity: 1; transform: scaleX(.726); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68% { opacity: 1; transform: scaleX(1.274); animation-timing-function: steps(1, end); }
  68.01%, 100% { opacity: 0; transform: scaleX(1.274); }
}
@keyframes la-door-closed-cut-floor {
  0%, 17% { opacity: 0; transform: scaleX(1.25); animation-timing-function: steps(1, end); }
  17.01% { opacity: 1; transform: scaleX(1.25); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  40%, 54% { opacity: 1; transform: scaleX(.75); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68% { opacity: 1; transform: scaleX(1.25); animation-timing-function: steps(1, end); }
  68.01%, 100% { opacity: 0; transform: scaleX(1.25); }
}
@keyframes la-door-closed-turn {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  11%, 17% { transform: translateY(1.5px); animation-timing-function: steps(1, end); }
  17.01% { transform: translate(3px, 1.5px); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  40%, 54% { transform: translateX(7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68% { transform: translateX(3px); animation-timing-function: steps(1, end); }
  68.01%, 100% { transform: none; }
}
@keyframes la-door-closed-slam {
  0%, 68% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72%, 77% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-door-closed .la-door-closed__fx-edge, .la-door-closed .la-door-closed__fx-top, .la-door-closed .la-door-closed__fx-bottom, .la-door-closed .la-door-closed__fx-cut-top, .la-door-closed .la-door-closed__fx-cut-floor, .la-door-closed .la-door-closed__knob, .la-door-closed .la-door-closed__frame { animation: none !important; } }
`

export function DoorClosedIcon({ size = 24, animate, className, ...props }: DoorClosedIconProps) {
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
      className={`la-door-closed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-door-closed-open`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-door-closed__fx-cut-top" x="10" y="1" width="7.3" height="4" fill="#000" stroke="none" />
          <rect className="la-door-closed__fx-cut-floor" x="10" y="19.5" width="8" height="3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-door-closed__frame">
        <g mask={`url(#${id}-door-closed-open)`}>
          <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
          <path d="M2 21h20" />
        </g>
        <path className="la-door-closed__fx-top" d="M17.325 3.026l-6.163-1.013" />
        <path className="la-door-closed__fx-bottom" d="M19 21l-7.876.992" />
        <path className="la-door-closed__fx-edge" d="M11.162 2.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992" />
        <path className="la-door-closed__knob" d="M9 12h.01" />
      </g>
    </svg>
  )
}

export default DoorClosedIcon
