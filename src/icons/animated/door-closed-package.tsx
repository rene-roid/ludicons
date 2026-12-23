import type { SVGProps } from 'react'
import { useId } from 'react'

export interface DoorClosedPackageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Delivery: the parcel is picked up and dropped on the doorstep with a thud; somebody hears it, swings the door
// open on its hinges to look, and slams it shut again.
const css = `
.la-door-closed-package .la-door-closed-package__fx-edge { transform-box: view-box; transform-origin: 10px 12px; opacity: 0; }
.la-door-closed-package .la-door-closed-package__fx-top { transform-box: view-box; transform-origin: 17.325px 3.026px; opacity: 0; }
.la-door-closed-package .la-door-closed-package__fx-bottom { transform-box: view-box; transform-origin: 19px 21px; opacity: 0; }
.la-door-closed-package .la-door-closed-package__fx-cut-top { transform-box: view-box; transform-origin: 17.3px 3px; opacity: 0; }
.la-door-closed-package .la-door-closed-package__fx-cut-floor { transform-box: view-box; transform-origin: 18px 21px; opacity: 0; }
.la-door-closed-package .la-door-closed-package__parcel { transform-box: view-box; transform-origin: 18px 17px; }
.la-door-closed-package:hover .la-door-closed-package__fx-edge, .la-door-closed-package.la-on .la-door-closed-package__fx-edge { animation: la-door-closed-package-edge 1.2s both; }
.la-door-closed-package:hover .la-door-closed-package__fx-top, .la-door-closed-package.la-on .la-door-closed-package__fx-top { animation: la-door-closed-package-top 1.2s both; }
.la-door-closed-package:hover .la-door-closed-package__fx-bottom, .la-door-closed-package.la-on .la-door-closed-package__fx-bottom { animation: la-door-closed-package-bottom 1.2s both; }
.la-door-closed-package:hover .la-door-closed-package__fx-cut-top, .la-door-closed-package.la-on .la-door-closed-package__fx-cut-top { animation: la-door-closed-package-cut-top 1.2s both; }
.la-door-closed-package:hover .la-door-closed-package__fx-cut-floor, .la-door-closed-package.la-on .la-door-closed-package__fx-cut-floor { animation: la-door-closed-package-cut-floor 1.2s both; }
.la-door-closed-package:hover .la-door-closed-package__knob, .la-door-closed-package.la-on .la-door-closed-package__knob { animation: la-door-closed-package-turn 1.2s both; }
.la-door-closed-package:hover .la-door-closed-package__frame, .la-door-closed-package.la-on .la-door-closed-package__frame { animation: la-door-closed-package-slam 1.2s both; }
.la-door-closed-package:hover .la-door-closed-package__parcel, .la-door-closed-package.la-on .la-door-closed-package__parcel { animation: la-door-closed-package-drop 1.2s both; }
@keyframes la-door-closed-package-edge {
  0%, 38% { opacity: 0; transform: translateX(-2px) scaleY(.96); animation-timing-function: steps(1, end); }
  38.01% { opacity: 1; transform: translateX(-2.5px) scaleY(.95); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  56%, 68% { opacity: 1; transform: translateX(-.4px) scaleY(.992); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: translateX(-2.5px) scaleY(.95); animation-timing-function: steps(1, end); }
  80.01%, 100% { opacity: 0; transform: translateX(-2px) scaleY(.96); }
}
@keyframes la-door-closed-package-top {
  0%, 38% { opacity: 0; transform: scaleX(1.325) skewY(-3.762deg); animation-timing-function: steps(1, end); }
  38.01% { opacity: 1; transform: scaleX(1.406) skewY(-4.699deg); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  56%, 68% { opacity: 1; transform: scaleX(1.065) skewY(-.754deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: scaleX(1.406) skewY(-4.699deg); animation-timing-function: steps(1, end); }
  80.01%, 100% { opacity: 0; transform: scaleX(1.325) skewY(-3.762deg); }
}
@keyframes la-door-closed-package-bottom {
  0%, 38% { opacity: 0; transform: scaleX(1.254) skewY(2.885deg); animation-timing-function: steps(1, end); }
  38.01% { opacity: 1; transform: scaleX(1.317) skewY(3.605deg); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  56%, 68% { opacity: 1; transform: scaleX(1.051) skewY(.578deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: scaleX(1.317) skewY(3.605deg); animation-timing-function: steps(1, end); }
  80.01%, 100% { opacity: 0; transform: scaleX(1.254) skewY(2.885deg); }
}
@keyframes la-door-closed-package-cut-top {
  0%, 38% { opacity: 0; transform: scaleX(1.274); animation-timing-function: steps(1, end); }
  38.01% { opacity: 1; transform: scaleX(1.342); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  56%, 68% { opacity: 1; transform: scaleX(1.055); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: scaleX(1.342); animation-timing-function: steps(1, end); }
  80.01%, 100% { opacity: 0; transform: scaleX(1.274); }
}
@keyframes la-door-closed-package-cut-floor {
  0%, 38% { opacity: 0; transform: scaleX(1.25); animation-timing-function: steps(1, end); }
  38.01% { opacity: 1; transform: scaleX(1.312); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  56%, 68% { opacity: 1; transform: scaleX(1.05); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: scaleX(1.312); animation-timing-function: steps(1, end); }
  80.01%, 100% { opacity: 0; transform: scaleX(1.25); }
}
@keyframes la-door-closed-package-turn {
  0%, 38% { transform: none; animation-timing-function: steps(1, end); }
  38.01% { transform: translateX(1.9px); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  56%, 68% { transform: translateX(3.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { transform: translateX(1.9px); animation-timing-function: steps(1, end); }
  80.01%, 100% { transform: none; }
}
@keyframes la-door-closed-package-slam {
  0%, 80% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83%, 86% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-door-closed-package-drop {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  19%, 22% { transform: translateY(-5px) rotate(-10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35%, 38% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  48%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-door-closed-package .la-door-closed-package__fx-edge, .la-door-closed-package .la-door-closed-package__fx-top, .la-door-closed-package .la-door-closed-package__fx-bottom, .la-door-closed-package .la-door-closed-package__fx-cut-top, .la-door-closed-package .la-door-closed-package__fx-cut-floor, .la-door-closed-package .la-door-closed-package__knob, .la-door-closed-package .la-door-closed-package__frame, .la-door-closed-package .la-door-closed-package__parcel { animation: none !important; } }
`

export function DoorClosedPackageIcon({ size = 24, animate, className, ...props }: DoorClosedPackageIconProps) {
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
      className={`la-door-closed-package${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-door-closed-package-open`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-door-closed-package__fx-cut-top" x="10" y="1" width="7.3" height="4" fill="#000" stroke="none" />
          <rect className="la-door-closed-package__fx-cut-floor" x="10" y="19.5" width="8" height="3" fill="#000" stroke="none" />
          <rect className="la-door-closed-package__parcel" x="11.5" y="10.5" width="13" height="13" rx="3.5" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-door-closed-package-clear`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect x="12" y="11" width="14" height="14" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-door-closed-package__frame">
        <g mask={`url(#${id}-door-closed-package-open)`}>
          <path d="M19 9V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
          <path d="M2 21h8" />
        </g>
        <g mask={`url(#${id}-door-closed-package-clear)`}>
          <path className="la-door-closed-package__fx-top" d="M17.325 3.026l-6.163-1.013" />
          <path className="la-door-closed-package__fx-bottom" d="M19 21l-7.876.992" />
          <path className="la-door-closed-package__fx-edge" d="M11.162 2.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992" />
        </g>
        <path className="la-door-closed-package__knob" d="M9 12h.01" />
      </g>
      <g className="la-door-closed-package__parcel">
        <path d="M18 13v3" />
        <rect x="14" y="13" width="8" height="8" rx="1" />
      </g>
    </svg>
  )
}

export default DoorClosedPackageIcon
