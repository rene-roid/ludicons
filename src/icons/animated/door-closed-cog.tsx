import type { SVGProps } from 'react'
import { useId } from 'react'

export interface DoorClosedCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Automatic door: the cog turns in two hard clicks and each one cranks the door a notch further open on its
// hinges; it stands open, then the cog is let go, spins back and the door slams shut.
const css = `
.la-door-closed-cog .la-door-closed-cog__fx-edge { transform-box: view-box; transform-origin: 10px 12px; opacity: 0; }
.la-door-closed-cog .la-door-closed-cog__fx-top { transform-box: view-box; transform-origin: 17.325px 3.026px; opacity: 0; }
.la-door-closed-cog .la-door-closed-cog__fx-bottom { transform-box: view-box; transform-origin: 19px 21px; opacity: 0; }
.la-door-closed-cog .la-door-closed-cog__fx-cut-top { transform-box: view-box; transform-origin: 17.3px 3px; opacity: 0; }
.la-door-closed-cog .la-door-closed-cog__fx-cut-floor { transform-box: view-box; transform-origin: 18px 21px; opacity: 0; }
.la-door-closed-cog .la-door-closed-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-door-closed-cog:hover .la-door-closed-cog__fx-edge, .la-door-closed-cog.la-on .la-door-closed-cog__fx-edge { animation: la-door-closed-cog-edge 1.2s both; }
.la-door-closed-cog:hover .la-door-closed-cog__fx-top, .la-door-closed-cog.la-on .la-door-closed-cog__fx-top { animation: la-door-closed-cog-top 1.2s both; }
.la-door-closed-cog:hover .la-door-closed-cog__fx-bottom, .la-door-closed-cog.la-on .la-door-closed-cog__fx-bottom { animation: la-door-closed-cog-bottom 1.2s both; }
.la-door-closed-cog:hover .la-door-closed-cog__fx-cut-top, .la-door-closed-cog.la-on .la-door-closed-cog__fx-cut-top { animation: la-door-closed-cog-cut-top 1.2s both; }
.la-door-closed-cog:hover .la-door-closed-cog__fx-cut-floor, .la-door-closed-cog.la-on .la-door-closed-cog__fx-cut-floor { animation: la-door-closed-cog-cut-floor 1.2s both; }
.la-door-closed-cog:hover .la-door-closed-cog__knob, .la-door-closed-cog.la-on .la-door-closed-cog__knob { animation: la-door-closed-cog-turn 1.2s both; }
.la-door-closed-cog:hover .la-door-closed-cog__frame, .la-door-closed-cog.la-on .la-door-closed-cog__frame { animation: la-door-closed-cog-slam 1.2s both; }
.la-door-closed-cog:hover .la-door-closed-cog__cog, .la-door-closed-cog.la-on .la-door-closed-cog__cog { animation: la-door-closed-cog-crank 1.2s both; }
@keyframes la-door-closed-cog-edge {
  0%, 12% { opacity: 0; transform: translateX(-2px) scaleY(.96); animation-timing-function: steps(1, end); }
  12.01% { opacity: 1; transform: translateX(-2.2px) scaleY(.956); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20%, 28% { opacity: 1; transform: translateX(-1.4px) scaleY(.972); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  43%, 57% { opacity: 1; transform: translateX(1px) scaleY(1.02); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { opacity: 1; transform: translateX(-2.2px) scaleY(.956); animation-timing-function: steps(1, end); }
  70.01%, 100% { opacity: 0; transform: translateX(-2px) scaleY(.96); }
}
@keyframes la-door-closed-cog-top {
  0%, 12% { opacity: 0; transform: scaleX(1.325) skewY(-3.762deg); animation-timing-function: steps(1, end); }
  12.01% { opacity: 1; transform: scaleX(1.357) skewY(-4.137deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20%, 28% { opacity: 1; transform: scaleX(1.227) skewY(-2.636deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  43%, 57% { opacity: 1; transform: scaleX(.838) skewY(1.883deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { opacity: 1; transform: scaleX(1.357) skewY(-4.137deg); animation-timing-function: steps(1, end); }
  70.01%, 100% { opacity: 0; transform: scaleX(1.325) skewY(-3.762deg); }
}
@keyframes la-door-closed-cog-bottom {
  0%, 12% { opacity: 0; transform: scaleX(1.254) skewY(2.885deg); animation-timing-function: steps(1, end); }
  12.01% { opacity: 1; transform: scaleX(1.279) skewY(3.173deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20%, 28% { opacity: 1; transform: scaleX(1.178) skewY(2.021deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  43%, 57% { opacity: 1; transform: scaleX(.873) skewY(-1.444deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { opacity: 1; transform: scaleX(1.279) skewY(3.173deg); animation-timing-function: steps(1, end); }
  70.01%, 100% { opacity: 0; transform: scaleX(1.254) skewY(2.885deg); }
}
@keyframes la-door-closed-cog-cut-top {
  0%, 12% { opacity: 0; transform: scaleX(1.274); animation-timing-function: steps(1, end); }
  12.01% { opacity: 1; transform: scaleX(1.301); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20%, 28% { opacity: 1; transform: scaleX(1.192); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  43%, 57% { opacity: 1; transform: scaleX(.863); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { opacity: 1; transform: scaleX(1.301); animation-timing-function: steps(1, end); }
  70.01%, 100% { opacity: 0; transform: scaleX(1.274); }
}
@keyframes la-door-closed-cog-cut-floor {
  0%, 12% { opacity: 0; transform: scaleX(1.25); animation-timing-function: steps(1, end); }
  12.01% { opacity: 1; transform: scaleX(1.275); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20%, 28% { opacity: 1; transform: scaleX(1.175); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  43%, 57% { opacity: 1; transform: scaleX(.875); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { opacity: 1; transform: scaleX(1.275); animation-timing-function: steps(1, end); }
  70.01%, 100% { opacity: 0; transform: scaleX(1.25); }
}
@keyframes la-door-closed-cog-turn {
  0%, 12% { transform: none; animation-timing-function: steps(1, end); }
  12.01% { transform: translateX(2.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20%, 28% { transform: translateX(2.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  43%, 57% { transform: translateX(4.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { transform: translateX(2.4px); animation-timing-function: steps(1, end); }
  70.01%, 100% { transform: none; }
}
@keyframes la-door-closed-cog-slam {
  0%, 70% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 78% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-door-closed-cog-crank {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20%, 28% { transform: rotate(67.5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  43%, 57% { transform: rotate(135deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-door-closed-cog .la-door-closed-cog__fx-edge, .la-door-closed-cog .la-door-closed-cog__fx-top, .la-door-closed-cog .la-door-closed-cog__fx-bottom, .la-door-closed-cog .la-door-closed-cog__fx-cut-top, .la-door-closed-cog .la-door-closed-cog__fx-cut-floor, .la-door-closed-cog .la-door-closed-cog__knob, .la-door-closed-cog .la-door-closed-cog__frame, .la-door-closed-cog .la-door-closed-cog__cog { animation: none !important; } }
`

export function DoorClosedCogIcon({ size = 24, animate, className, ...props }: DoorClosedCogIconProps) {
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
      className={`la-door-closed-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-door-closed-cog-open`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-door-closed-cog__fx-cut-top" x="10" y="1" width="7.3" height="4" fill="#000" stroke="none" />
          <rect className="la-door-closed-cog__fx-cut-floor" x="10" y="19.5" width="8" height="3" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-door-closed-cog-clear`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <circle cx="18" cy="18" r="6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-door-closed-cog__frame">
        <g mask={`url(#${id}-door-closed-cog-open)`}>
          <path d="M19 10.35V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
          <path d="M2 21h8.58" />
        </g>
        <g mask={`url(#${id}-door-closed-cog-clear)`}>
          <path className="la-door-closed-cog__fx-top" d="M17.325 3.026l-6.163-1.013" />
          <path className="la-door-closed-cog__fx-bottom" d="M19 21l-7.876.992" />
          <path className="la-door-closed-cog__fx-edge" d="M11.162 2.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992" />
        </g>
        <path className="la-door-closed-cog__knob" d="M9 12h.01" />
      </g>
      <g className="la-door-closed-cog__cog">
        <path d="m14.305 19.53.923-.382" />
        <path d="m15.229 16.852-.924-.383" />
        <path d="m16.852 15.228-.383-.923" />
        <path d="m16.852 20.773-.383.924" />
        <path d="m19.148 15.228.383-.923" />
        <path d="m19.53 21.697-.382-.924" />
        <path d="m20.773 16.852.922-.383" />
        <path d="m20.773 19.148.922.383" />
        <circle cx="18" cy="18" r="3" />
      </g>
    </svg>
  )
}

export default DoorClosedCogIcon
