import type { SVGProps } from 'react'
import { useId } from 'react'

export interface DoorOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Caught by the draught: the open door is blown wider, then slams shut on its right-hand hinges and knocks the
// frame aside; the handle is pressed down and it is opened again. The leaf is Lucide's own, split into its edges
// so it can swing without its strokes thinning.
const css = `
.la-door-open .la-door-open__fx-edge { transform-box: view-box; transform-origin: 10px 12px; opacity: 0; }
.la-door-open .la-door-open__fx-top { transform-box: view-box; transform-origin: 17.325px 3.026px; opacity: 0; }
.la-door-open .la-door-open__fx-bottom { transform-box: view-box; transform-origin: 19px 21px; opacity: 0; }
.la-door-open .la-door-open__fx-cut-top { transform-box: view-box; transform-origin: 17.3px 3px; opacity: 0; }
.la-door-open .la-door-open__fx-cut-floor { transform-box: view-box; transform-origin: 18px 21px; opacity: 0; }
.la-door-open .la-door-open__fx-frame { opacity: 0; }
.la-door-open:hover .la-door-open__fx-edge, .la-door-open.la-on .la-door-open__fx-edge { animation: la-door-open-edge 1.15s both; }
.la-door-open:hover .la-door-open__fx-top, .la-door-open.la-on .la-door-open__fx-top { animation: la-door-open-top 1.15s both; }
.la-door-open:hover .la-door-open__fx-bottom, .la-door-open.la-on .la-door-open__fx-bottom { animation: la-door-open-bottom 1.15s both; }
.la-door-open:hover .la-door-open__fx-cut-top, .la-door-open.la-on .la-door-open__fx-cut-top { animation: la-door-open-cut-top 1.15s both; }
.la-door-open:hover .la-door-open__fx-cut-floor, .la-door-open.la-on .la-door-open__fx-cut-floor { animation: la-door-open-cut-floor 1.15s both; }
.la-door-open:hover .la-door-open__fx-frame, .la-door-open.la-on .la-door-open__fx-frame { animation: la-door-open-stand-in 1.15s both; }
.la-door-open:hover .la-door-open__leaf, .la-door-open.la-on .la-door-open__leaf { animation: la-door-open-hand-over 1.15s both; }
.la-door-open:hover .la-door-open__knob, .la-door-open.la-on .la-door-open__knob { animation: la-door-open-turn 1.15s both; }
.la-door-open:hover .la-door-open__house, .la-door-open.la-on .la-door-open__house { animation: la-door-open-slam 1.15s both; }
@keyframes la-door-open-edge {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1%, 2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17%, 20% { opacity: 1; transform: translateX(2.4px) scaleY(1.048); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { opacity: 1; transform: translateX(-2.2px) scaleY(.956); animation-timing-function: steps(1, end); }
  36.01%, 60% { opacity: 0; transform: translateX(-2px) scaleY(.96); animation-timing-function: steps(1, end); }
  60.01% { opacity: 1; transform: translateX(-2.2px) scaleY(.956); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  94%, 97% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  97.01%, 100% { opacity: 0; transform: none; }
}
@keyframes la-door-open-top {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1%, 2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17%, 20% { opacity: 1; transform: scaleX(.611) skewY(4.512deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { opacity: 1; transform: scaleX(1.357) skewY(-4.137deg); animation-timing-function: steps(1, end); }
  36.01%, 60% { opacity: 0; transform: scaleX(1.325) skewY(-3.762deg); animation-timing-function: steps(1, end); }
  60.01% { opacity: 1; transform: scaleX(1.357) skewY(-4.137deg); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  94%, 97% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  97.01%, 100% { opacity: 0; transform: none; }
}
@keyframes la-door-open-bottom {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1%, 2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17%, 20% { opacity: 1; transform: scaleX(.695) skewY(-3.461deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { opacity: 1; transform: scaleX(1.279) skewY(3.173deg); animation-timing-function: steps(1, end); }
  36.01%, 60% { opacity: 0; transform: scaleX(1.254) skewY(2.885deg); animation-timing-function: steps(1, end); }
  60.01% { opacity: 1; transform: scaleX(1.279) skewY(3.173deg); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  94%, 97% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  97.01%, 100% { opacity: 0; transform: none; }
}
@keyframes la-door-open-cut-top {
  0%, 2% { opacity: 1; transform: scaleX(1); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17%, 20% { opacity: 1; transform: scaleX(.671); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { opacity: 1; transform: scaleX(1.301); animation-timing-function: steps(1, end); }
  36.01%, 60% { opacity: 0; transform: scaleX(1.274); animation-timing-function: steps(1, end); }
  60.01% { opacity: 1; transform: scaleX(1.301); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  94%, 97% { opacity: 1; transform: scaleX(1); animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: scaleX(1); }
}
@keyframes la-door-open-cut-floor {
  0%, 2% { opacity: 1; transform: scaleX(1); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17%, 20% { opacity: 1; transform: scaleX(.7); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { opacity: 1; transform: scaleX(1.275); animation-timing-function: steps(1, end); }
  36.01%, 60% { opacity: 0; transform: scaleX(1.25); animation-timing-function: steps(1, end); }
  60.01% { opacity: 1; transform: scaleX(1.275); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  94%, 97% { opacity: 1; transform: scaleX(1); animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: scaleX(1); }
}
@keyframes la-door-open-stand-in {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1%, 97% { opacity: 1; animation-timing-function: steps(1, end); }
  97.01%, 100% { opacity: 0; }
}
@keyframes la-door-open-hand-over {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1%, 97% { opacity: 0; animation-timing-function: steps(1, end); }
  97.01%, 100% { opacity: 1; }
}
@keyframes la-door-open-turn {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17%, 20% { transform: translateX(2.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { transform: translateX(-2.2px); animation-timing-function: steps(1, end); }
  36.01%, 47% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54%, 60% { transform: translate(-5px, 1.5px); animation-timing-function: steps(1, end); }
  60.01% { transform: translate(-2.2px, 1.5px); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-door-open-slam {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 43% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  56%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-door-open .la-door-open__fx-edge, .la-door-open .la-door-open__fx-top, .la-door-open .la-door-open__fx-bottom, .la-door-open .la-door-open__fx-cut-top, .la-door-open .la-door-open__fx-cut-floor, .la-door-open .la-door-open__fx-frame, .la-door-open .la-door-open__leaf, .la-door-open .la-door-open__knob, .la-door-open .la-door-open__house { animation: none !important; } }
`

export function DoorOpenIcon({ size = 24, animate, className, ...props }: DoorOpenIconProps) {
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
      className={`la-door-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-door-open-open`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-door-open__fx-cut-top" x="10" y="1" width="7.3" height="4" fill="#000" stroke="none" />
          <rect className="la-door-open__fx-cut-floor" x="10" y="19.5" width="8" height="3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-door-open__house">
        <path d="M10 21H2" />
        <path d="M10 3H7a2 2 0 0 0-2 2v16" />
        <path d="M22 21h-3" />
        <path className="la-door-open__leaf" d="M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z" />
        <g mask={`url(#${id}-door-open-open)`}>
          <path className="la-door-open__fx-frame" d="M7 3h10a2 2 0 0 1 2 2v16M2 21h20" />
        </g>
        <path className="la-door-open__fx-top" d="M17.325 3.026l-6.163-1.013" />
        <path className="la-door-open__fx-bottom" d="M19 21l-7.876.992" />
        <path className="la-door-open__fx-edge" d="M11.162 2.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992" />
        <path className="la-door-open__knob" d="M14 12h.01" />
      </g>
    </svg>
  )
}

export default DoorOpenIcon
