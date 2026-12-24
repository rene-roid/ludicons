import { type SVGProps, useId } from 'react'

export interface DoorClosedPackageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Delivery: the parcel is lifted and set down on the doorstep, the door swings open on its hinges to take a look, and
// is drawn shut again.
const css = `
.la-door-closed-package .la-door-closed-package__fx-edge { transform-box: view-box; transform-origin: 10px 12px; opacity: 0; }
.la-door-closed-package .la-door-closed-package__fx-top { transform-box: view-box; transform-origin: 17.325px 3.026px; opacity: 0; }
.la-door-closed-package .la-door-closed-package__fx-bottom { transform-box: view-box; transform-origin: 19px 21px; opacity: 0; }
.la-door-closed-package .la-door-closed-package__fx-cut-top { transform-box: view-box; transform-origin: 17.3px 3px; opacity: 0; }
.la-door-closed-package .la-door-closed-package__fx-cut-floor { transform-box: view-box; transform-origin: 18px 21px; opacity: 0; }
.la-door-closed-package:hover .la-door-closed-package__fx-edge, .la-door-closed-package.la-on .la-door-closed-package__fx-edge { animation: la-door-closed-package-fx-edge 1.2s both; }
.la-door-closed-package:hover .la-door-closed-package__fx-top, .la-door-closed-package.la-on .la-door-closed-package__fx-top { animation: la-door-closed-package-fx-top 1.2s both; }
.la-door-closed-package:hover .la-door-closed-package__fx-bottom, .la-door-closed-package.la-on .la-door-closed-package__fx-bottom { animation: la-door-closed-package-fx-bottom 1.2s both; }
.la-door-closed-package:hover .la-door-closed-package__fx-cut-top, .la-door-closed-package.la-on .la-door-closed-package__fx-cut-top { animation: la-door-closed-package-fx-cut-top 1.2s both; }
.la-door-closed-package:hover .la-door-closed-package__fx-cut-floor, .la-door-closed-package.la-on .la-door-closed-package__fx-cut-floor { animation: la-door-closed-package-fx-cut-floor 1.2s both; }
.la-door-closed-package:hover .la-door-closed-package__knob, .la-door-closed-package.la-on .la-door-closed-package__knob { animation: la-door-closed-package-knob 1.2s both; }
.la-door-closed-package:hover .la-door-closed-package__parcel, .la-door-closed-package.la-on .la-door-closed-package__parcel { animation: la-door-closed-package-parcel 1.2s both; }
@keyframes la-door-closed-package-fx-edge {
  0% { opacity: 0; transform: translateX(-5px) scaleY(0.9); animation-timing-function: steps(1, end); }
  27.5%, 30% { opacity: 1; transform: translateX(-5px) scaleY(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56.67%, 64.17% { opacity: 1; transform: translateX(0px) scaleY(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.17% { opacity: 1; transform: translateX(-5px) scaleY(0.9); animation-timing-function: steps(1, end); }
  94.25%, 100% { opacity: 0; transform: translateX(-5px) scaleY(0.9); }
}
@keyframes la-door-closed-package-fx-top {
  0% { opacity: 0; transform: scaleX(1.813) skewY(-9.336deg); animation-timing-function: steps(1, end); }
  27.5%, 30% { opacity: 1; transform: scaleX(1.813) skewY(-9.336deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56.67%, 64.17% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.17% { opacity: 1; transform: scaleX(1.813) skewY(-9.336deg); animation-timing-function: steps(1, end); }
  94.25%, 100% { opacity: 0; transform: scaleX(1.813) skewY(-9.336deg); }
}
@keyframes la-door-closed-package-fx-bottom {
  0% { opacity: 0; transform: scaleX(1.635) skewY(7.181deg); animation-timing-function: steps(1, end); }
  27.5%, 30% { opacity: 1; transform: scaleX(1.635) skewY(7.181deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56.67%, 64.17% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.17% { opacity: 1; transform: scaleX(1.635) skewY(7.181deg); animation-timing-function: steps(1, end); }
  94.25%, 100% { opacity: 0; transform: scaleX(1.635) skewY(7.181deg); }
}
@keyframes la-door-closed-package-fx-cut-top {
  0% { opacity: 0; transform: scaleX(1.685); animation-timing-function: steps(1, end); }
  27.5%, 30% { opacity: 1; transform: scaleX(1.685); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56.67%, 64.17% { opacity: 1; transform: scaleX(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.17% { opacity: 1; transform: scaleX(1.685); animation-timing-function: steps(1, end); }
  94.25%, 100% { opacity: 0; transform: scaleX(1.685); }
}
@keyframes la-door-closed-package-fx-cut-floor {
  0% { opacity: 0; transform: scaleX(1.625); animation-timing-function: steps(1, end); }
  27.5%, 30% { opacity: 1; transform: scaleX(1.625); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56.67%, 64.17% { opacity: 1; transform: scaleX(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.17% { opacity: 1; transform: scaleX(1.625); animation-timing-function: steps(1, end); }
  94.25%, 100% { opacity: 0; transform: scaleX(1.625); }
}
@keyframes la-door-closed-package-knob {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56.67%, 64.17% { transform: translate(5px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.17%, 100% { transform: none; }
}
@keyframes la-door-closed-package-parcel {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.17%, 15.83% { transform: translate(0px, -4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-door-closed-package .la-door-closed-package__fx-edge, .la-door-closed-package .la-door-closed-package__fx-top, .la-door-closed-package .la-door-closed-package__fx-bottom, .la-door-closed-package .la-door-closed-package__fx-cut-top, .la-door-closed-package .la-door-closed-package__fx-cut-floor, .la-door-closed-package .la-door-closed-package__knob, .la-door-closed-package .la-door-closed-package__parcel { animation: none !important; } }
`

export function DoorClosedPackageIcon({ size = 24, animate, className, ...props }: DoorClosedPackageIconProps) {
  const id = `la-door-closed-package-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <mask id={`${id}-open`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-door-closed-package__fx-cut-top" x="10" y="1" width="7.3" height="4" fill="#000" stroke="none" />
          <rect className="la-door-closed-package__fx-cut-floor" x="10" y="19.5" width="8" height="3" fill="#000" stroke="none" />
          <rect className="la-door-closed-package__parcel" x="11.5" y="10.5" width="13" height="13" rx="3.5" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-clear`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect x="12" y="11" width="14" height="14" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-open)`}>
        <path d="M19 9V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
        <path d="M2 21h8" />
      </g>
      <g mask={`url(#${id}-clear)`}>
        <path className="la-door-closed-package__fx-top" d="M17.325 3.026l-6.163-1.013" />
        <path className="la-door-closed-package__fx-bottom" d="M19 21l-7.876.992" />
        <path className="la-door-closed-package__fx-edge" d="M11.162 2.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992" />
      </g>
      <path className="la-door-closed-package__knob" d="M9 12h.01" />
      <g className="la-door-closed-package__parcel">
        <path d="M18 13v3" />
        <rect x="14" y="13" width="8" height="8" rx="1" />
      </g>
    </svg>
  )
}

export default DoorClosedPackageIcon
