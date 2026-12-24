import { type SVGProps, useId } from 'react'

export interface DoorOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Somebody closes the door behind them: it is drawn shut on its right-hand hinges, the handle is pressed down, and it
// swings open again to where it stood.
const css = `
.la-door-open .la-door-open__fx-edge { transform-box: view-box; transform-origin: 10px 12px; opacity: 0; }
.la-door-open .la-door-open__fx-top { transform-box: view-box; transform-origin: 17.325px 3.026px; opacity: 0; }
.la-door-open .la-door-open__fx-bottom { transform-box: view-box; transform-origin: 19px 21px; opacity: 0; }
.la-door-open .la-door-open__fx-cut-top { transform-box: view-box; transform-origin: 17.3px 3px; opacity: 0; }
.la-door-open .la-door-open__fx-cut-floor { transform-box: view-box; transform-origin: 18px 21px; opacity: 0; }
.la-door-open .la-door-open__fx-frame { opacity: 0; }
.la-door-open:hover .la-door-open__fx-edge, .la-door-open.la-on .la-door-open__fx-edge { animation: la-door-open-fx-edge 1.06s both; }
.la-door-open:hover .la-door-open__fx-top, .la-door-open.la-on .la-door-open__fx-top { animation: la-door-open-fx-top 1.06s both; }
.la-door-open:hover .la-door-open__fx-bottom, .la-door-open.la-on .la-door-open__fx-bottom { animation: la-door-open-fx-bottom 1.06s both; }
.la-door-open:hover .la-door-open__fx-cut-top, .la-door-open.la-on .la-door-open__fx-cut-top { animation: la-door-open-fx-cut-top 1.06s both; }
.la-door-open:hover .la-door-open__fx-cut-floor, .la-door-open.la-on .la-door-open__fx-cut-floor { animation: la-door-open-fx-cut-floor 1.06s both; }
.la-door-open:hover .la-door-open__knob, .la-door-open.la-on .la-door-open__knob { animation: la-door-open-knob 1.06s both; }
.la-door-open:hover .la-door-open__fx-frame, .la-door-open.la-on .la-door-open__fx-frame { animation: la-door-open-fx-frame 1.06s both; }
.la-door-open:hover .la-door-open__leaf, .la-door-open.la-on .la-door-open__leaf { animation: la-door-open-leaf 1.06s both; }
@keyframes la-door-open-fx-edge {
  0% { opacity: 0; transform: translateX(0px) scaleY(1); animation-timing-function: steps(1, end); }
  0.94%, 3.77% { opacity: 1; transform: translateX(0px) scaleY(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.74%, 44.34% { opacity: 1; transform: translateX(-5px) scaleY(0.9); animation-timing-function: steps(1, end); }
  52.83% { opacity: 1; transform: translateX(-5px) scaleY(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.34% { opacity: 1; transform: translateX(0px) scaleY(1); animation-timing-function: steps(1, end); }
  95.28%, 100% { opacity: 0; transform: translateX(0px) scaleY(1); }
}
@keyframes la-door-open-fx-top {
  0% { opacity: 0; transform: scaleX(1) skewY(0deg); animation-timing-function: steps(1, end); }
  0.94%, 3.77% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.74%, 44.34% { opacity: 1; transform: scaleX(1.813) skewY(-9.336deg); animation-timing-function: steps(1, end); }
  52.83% { opacity: 1; transform: scaleX(1.813) skewY(-9.336deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.34% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: steps(1, end); }
  95.28%, 100% { opacity: 0; transform: scaleX(1) skewY(0deg); }
}
@keyframes la-door-open-fx-bottom {
  0% { opacity: 0; transform: scaleX(1) skewY(0deg); animation-timing-function: steps(1, end); }
  0.94%, 3.77% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.74%, 44.34% { opacity: 1; transform: scaleX(1.635) skewY(7.181deg); animation-timing-function: steps(1, end); }
  52.83% { opacity: 1; transform: scaleX(1.635) skewY(7.181deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.34% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: steps(1, end); }
  95.28%, 100% { opacity: 0; transform: scaleX(1) skewY(0deg); }
}
@keyframes la-door-open-fx-cut-top {
  0% { opacity: 0; transform: scaleX(1); animation-timing-function: steps(1, end); }
  0.94%, 3.77% { opacity: 1; transform: scaleX(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.74%, 44.34% { opacity: 1; transform: scaleX(1.685); animation-timing-function: steps(1, end); }
  52.83% { opacity: 1; transform: scaleX(1.685); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.34% { opacity: 1; transform: scaleX(1); animation-timing-function: steps(1, end); }
  95.28%, 100% { opacity: 0; transform: scaleX(1); }
}
@keyframes la-door-open-fx-cut-floor {
  0% { opacity: 0; transform: scaleX(1); animation-timing-function: steps(1, end); }
  0.94%, 3.77% { opacity: 1; transform: scaleX(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.74%, 44.34% { opacity: 1; transform: scaleX(1.625); animation-timing-function: steps(1, end); }
  52.83% { opacity: 1; transform: scaleX(1.625); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.34% { opacity: 1; transform: scaleX(1); animation-timing-function: steps(1, end); }
  95.28%, 100% { opacity: 0; transform: scaleX(1); }
}
@keyframes la-door-open-knob {
  0%, 3.77% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.74%, 40.57% { transform: translate(-5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.06%, 52.83% { transform: translate(-5px, 1.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.34%, 100% { transform: none; }
}
@keyframes la-door-open-fx-frame {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.94% { opacity: 1; animation-timing-function: steps(1, end); }
  95.28%, 100% { opacity: 0; }
}
@keyframes la-door-open-leaf {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.94% { opacity: 0; animation-timing-function: steps(1, end); }
  95.28%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-door-open .la-door-open__fx-edge, .la-door-open .la-door-open__fx-top, .la-door-open .la-door-open__fx-bottom, .la-door-open .la-door-open__fx-cut-top, .la-door-open .la-door-open__fx-cut-floor, .la-door-open .la-door-open__knob, .la-door-open .la-door-open__fx-frame, .la-door-open .la-door-open__leaf { animation: none !important; } }
`

export function DoorOpenIcon({ size = 24, animate, className, ...props }: DoorOpenIconProps) {
  const id = `la-door-open-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-door-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-open`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-door-open__fx-cut-top" x="10" y="1" width="7.3" height="4" fill="#000" stroke="none" />
          <rect className="la-door-open__fx-cut-floor" x="10" y="19.5" width="8" height="3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M10 21H2" />
      <path d="M10 3H7a2 2 0 0 0-2 2v16" />
      <path d="M22 21h-3" />
      <path className="la-door-open__leaf" d="M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z" />
      <g mask={`url(#${id}-open)`}>
        <path className="la-door-open__fx-frame" d="M7 3h10a2 2 0 0 1 2 2v16M2 21h20" />
      </g>
      <path className="la-door-open__fx-top" d="M17.325 3.026l-6.163-1.013" />
      <path className="la-door-open__fx-bottom" d="M19 21l-7.876.992" />
      <path className="la-door-open__fx-edge" d="M11.162 2.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992" />
      <path className="la-door-open__knob" d="M14 12h.01" />
    </svg>
  )
}

export default DoorOpenIcon
