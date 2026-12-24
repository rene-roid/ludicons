import { type SVGProps, useId } from 'react'

export interface DoorClosedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Somebody opens the door: the handle is pressed down, the door swings open on its right-hand hinges toward you,
// stands open for a moment and is drawn shut again.
const css = `
.la-door-closed .la-door-closed__fx-edge { transform-box: view-box; transform-origin: 10px 12px; opacity: 0; }
.la-door-closed .la-door-closed__fx-top { transform-box: view-box; transform-origin: 17.325px 3.026px; opacity: 0; }
.la-door-closed .la-door-closed__fx-bottom { transform-box: view-box; transform-origin: 19px 21px; opacity: 0; }
.la-door-closed .la-door-closed__fx-cut-top { transform-box: view-box; transform-origin: 17.3px 3px; opacity: 0; }
.la-door-closed .la-door-closed__fx-cut-floor { transform-box: view-box; transform-origin: 18px 21px; opacity: 0; }
.la-door-closed:hover .la-door-closed__fx-edge, .la-door-closed.la-on .la-door-closed__fx-edge { animation: la-door-closed-fx-edge 1.1s both; }
.la-door-closed:hover .la-door-closed__fx-top, .la-door-closed.la-on .la-door-closed__fx-top { animation: la-door-closed-fx-top 1.1s both; }
.la-door-closed:hover .la-door-closed__fx-bottom, .la-door-closed.la-on .la-door-closed__fx-bottom { animation: la-door-closed-fx-bottom 1.1s both; }
.la-door-closed:hover .la-door-closed__fx-cut-top, .la-door-closed.la-on .la-door-closed__fx-cut-top { animation: la-door-closed-fx-cut-top 1.1s both; }
.la-door-closed:hover .la-door-closed__fx-cut-floor, .la-door-closed.la-on .la-door-closed__fx-cut-floor { animation: la-door-closed-fx-cut-floor 1.1s both; }
.la-door-closed:hover .la-door-closed__knob, .la-door-closed.la-on .la-door-closed__knob { animation: la-door-closed-knob 1.1s both; }
@keyframes la-door-closed-fx-edge {
  0% { opacity: 0; transform: translateX(-5px) scaleY(0.9); animation-timing-function: steps(1, end); }
  6.36%, 9.09% { opacity: 1; transform: translateX(-5px) scaleY(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 52.73% { opacity: 1; transform: translateX(2px) scaleY(1.04); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.55% { opacity: 1; transform: translateX(-5px) scaleY(0.9); animation-timing-function: steps(1, end); }
  94.64%, 100% { opacity: 0; transform: translateX(-5px) scaleY(0.9); }
}
@keyframes la-door-closed-fx-top {
  0% { opacity: 0; transform: scaleX(1.813) skewY(-9.336deg); animation-timing-function: steps(1, end); }
  6.36%, 9.09% { opacity: 1; transform: scaleX(1.813) skewY(-9.336deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 52.73% { opacity: 1; transform: scaleX(0.675) skewY(3.762deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.55% { opacity: 1; transform: scaleX(1.813) skewY(-9.336deg); animation-timing-function: steps(1, end); }
  94.64%, 100% { opacity: 0; transform: scaleX(1.813) skewY(-9.336deg); }
}
@keyframes la-door-closed-fx-bottom {
  0% { opacity: 0; transform: scaleX(1.635) skewY(7.181deg); animation-timing-function: steps(1, end); }
  6.36%, 9.09% { opacity: 1; transform: scaleX(1.635) skewY(7.181deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 52.73% { opacity: 1; transform: scaleX(0.746) skewY(-2.885deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.55% { opacity: 1; transform: scaleX(1.635) skewY(7.181deg); animation-timing-function: steps(1, end); }
  94.64%, 100% { opacity: 0; transform: scaleX(1.635) skewY(7.181deg); }
}
@keyframes la-door-closed-fx-cut-top {
  0% { opacity: 0; transform: scaleX(1.685); animation-timing-function: steps(1, end); }
  6.36%, 9.09% { opacity: 1; transform: scaleX(1.685); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 52.73% { opacity: 1; transform: scaleX(0.726); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.55% { opacity: 1; transform: scaleX(1.685); animation-timing-function: steps(1, end); }
  94.64%, 100% { opacity: 0; transform: scaleX(1.685); }
}
@keyframes la-door-closed-fx-cut-floor {
  0% { opacity: 0; transform: scaleX(1.625); animation-timing-function: steps(1, end); }
  6.36%, 9.09% { opacity: 1; transform: scaleX(1.625); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 52.73% { opacity: 1; transform: scaleX(0.75); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.55% { opacity: 1; transform: scaleX(1.625); animation-timing-function: steps(1, end); }
  94.64%, 100% { opacity: 0; transform: scaleX(1.625); }
}
@keyframes la-door-closed-knob {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.09% { transform: translate(0px, 1.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 52.73% { transform: translate(7px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.55%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-door-closed .la-door-closed__fx-edge, .la-door-closed .la-door-closed__fx-top, .la-door-closed .la-door-closed__fx-bottom, .la-door-closed .la-door-closed__fx-cut-top, .la-door-closed .la-door-closed__fx-cut-floor, .la-door-closed .la-door-closed__knob { animation: none !important; } }
`

export function DoorClosedIcon({ size = 24, animate, className, ...props }: DoorClosedIconProps) {
  const id = `la-door-closed-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <mask id={`${id}-open`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-door-closed__fx-cut-top" x="10" y="1" width="7.3" height="4" fill="#000" stroke="none" />
          <rect className="la-door-closed__fx-cut-floor" x="10" y="19.5" width="8" height="3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-open)`}>
        <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
        <path d="M2 21h20" />
      </g>
      <path className="la-door-closed__fx-top" d="M17.325 3.026l-6.163-1.013" />
      <path className="la-door-closed__fx-bottom" d="M19 21l-7.876.992" />
      <path className="la-door-closed__fx-edge" d="M11.162 2.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992" />
      <path className="la-door-closed__knob" d="M9 12h.01" />
    </svg>
  )
}

export default DoorClosedIcon
