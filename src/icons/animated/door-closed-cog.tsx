import { type SVGProps, useId } from 'react'

export interface DoorClosedCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Automatic door: the cog turns and winds the door open on its hinges, and after a moment it turns back and draws the
// door shut again.
const css = `
.la-door-closed-cog .la-door-closed-cog__fx-edge { transform-box: view-box; transform-origin: 10px 12px; opacity: 0; }
.la-door-closed-cog .la-door-closed-cog__fx-top { transform-box: view-box; transform-origin: 17.325px 3.026px; opacity: 0; }
.la-door-closed-cog .la-door-closed-cog__fx-bottom { transform-box: view-box; transform-origin: 19px 21px; opacity: 0; }
.la-door-closed-cog .la-door-closed-cog__fx-cut-top { transform-box: view-box; transform-origin: 17.3px 3px; opacity: 0; }
.la-door-closed-cog .la-door-closed-cog__fx-cut-floor { transform-box: view-box; transform-origin: 18px 21px; opacity: 0; }
.la-door-closed-cog .la-door-closed-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-door-closed-cog:hover .la-door-closed-cog__fx-edge, .la-door-closed-cog.la-on .la-door-closed-cog__fx-edge { animation: la-door-closed-cog-fx-edge 1.15s both; }
.la-door-closed-cog:hover .la-door-closed-cog__fx-top, .la-door-closed-cog.la-on .la-door-closed-cog__fx-top { animation: la-door-closed-cog-fx-top 1.15s both; }
.la-door-closed-cog:hover .la-door-closed-cog__fx-bottom, .la-door-closed-cog.la-on .la-door-closed-cog__fx-bottom { animation: la-door-closed-cog-fx-bottom 1.15s both; }
.la-door-closed-cog:hover .la-door-closed-cog__fx-cut-top, .la-door-closed-cog.la-on .la-door-closed-cog__fx-cut-top { animation: la-door-closed-cog-fx-cut-top 1.15s both; }
.la-door-closed-cog:hover .la-door-closed-cog__fx-cut-floor, .la-door-closed-cog.la-on .la-door-closed-cog__fx-cut-floor { animation: la-door-closed-cog-fx-cut-floor 1.15s both; }
.la-door-closed-cog:hover .la-door-closed-cog__knob, .la-door-closed-cog.la-on .la-door-closed-cog__knob { animation: la-door-closed-cog-knob 1.15s both; }
.la-door-closed-cog:hover .la-door-closed-cog__cog, .la-door-closed-cog.la-on .la-door-closed-cog__cog { animation: la-door-closed-cog-cog 1.15s both; }
@keyframes la-door-closed-cog-fx-edge {
  0% { opacity: 0; transform: translateX(-5px) scaleY(0.9); animation-timing-function: steps(1, end); }
  1.74%, 5.22% { opacity: 1; transform: translateX(-5px) scaleY(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.74%, 52.17% { opacity: 1; transform: translateX(1px) scaleY(1.02); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.91% { opacity: 1; transform: translateX(-5px) scaleY(0.9); animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; transform: translateX(-5px) scaleY(0.9); }
}
@keyframes la-door-closed-cog-fx-top {
  0% { opacity: 0; transform: scaleX(1.813) skewY(-9.336deg); animation-timing-function: steps(1, end); }
  1.74%, 5.22% { opacity: 1; transform: scaleX(1.813) skewY(-9.336deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.74%, 52.17% { opacity: 1; transform: scaleX(0.838) skewY(1.883deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.91% { opacity: 1; transform: scaleX(1.813) skewY(-9.336deg); animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; transform: scaleX(1.813) skewY(-9.336deg); }
}
@keyframes la-door-closed-cog-fx-bottom {
  0% { opacity: 0; transform: scaleX(1.635) skewY(7.181deg); animation-timing-function: steps(1, end); }
  1.74%, 5.22% { opacity: 1; transform: scaleX(1.635) skewY(7.181deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.74%, 52.17% { opacity: 1; transform: scaleX(0.873) skewY(-1.444deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.91% { opacity: 1; transform: scaleX(1.635) skewY(7.181deg); animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; transform: scaleX(1.635) skewY(7.181deg); }
}
@keyframes la-door-closed-cog-fx-cut-top {
  0% { opacity: 0; transform: scaleX(1.685); animation-timing-function: steps(1, end); }
  1.74%, 5.22% { opacity: 1; transform: scaleX(1.685); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.74%, 52.17% { opacity: 1; transform: scaleX(0.863); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.91% { opacity: 1; transform: scaleX(1.685); animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; transform: scaleX(1.685); }
}
@keyframes la-door-closed-cog-fx-cut-floor {
  0% { opacity: 0; transform: scaleX(1.625); animation-timing-function: steps(1, end); }
  1.74%, 5.22% { opacity: 1; transform: scaleX(1.625); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.74%, 52.17% { opacity: 1; transform: scaleX(0.875); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.91% { opacity: 1; transform: scaleX(1.625); animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; transform: scaleX(1.625); }
}
@keyframes la-door-closed-cog-knob {
  0%, 5.22% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.74%, 52.17% { transform: translate(6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.91%, 100% { transform: none; }
}
@keyframes la-door-closed-cog-cog {
  0%, 5.22% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.74%, 52.17% { transform: rotate(135deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-door-closed-cog .la-door-closed-cog__fx-edge, .la-door-closed-cog .la-door-closed-cog__fx-top, .la-door-closed-cog .la-door-closed-cog__fx-bottom, .la-door-closed-cog .la-door-closed-cog__fx-cut-top, .la-door-closed-cog .la-door-closed-cog__fx-cut-floor, .la-door-closed-cog .la-door-closed-cog__knob, .la-door-closed-cog .la-door-closed-cog__cog { animation: none !important; } }
`

export function DoorClosedCogIcon({ size = 24, animate, className, ...props }: DoorClosedCogIconProps) {
  const id = `la-door-closed-cog-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <mask id={`${id}-open`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-door-closed-cog__fx-cut-top" x="10" y="1" width="7.3" height="4" fill="#000" stroke="none" />
          <rect className="la-door-closed-cog__fx-cut-floor" x="10" y="19.5" width="8" height="3" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-clear`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="18" cy="18" r="6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-open)`}>
        <path d="M19 10.35V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
        <path d="M2 21h8.58" />
      </g>
      <g mask={`url(#${id}-clear)`}>
        <path className="la-door-closed-cog__fx-top" d="M17.325 3.026l-6.163-1.013" />
        <path className="la-door-closed-cog__fx-bottom" d="M19 21l-7.876.992" />
        <path className="la-door-closed-cog__fx-edge" d="M11.162 2.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992" />
      </g>
      <path className="la-door-closed-cog__knob" d="M9 12h.01" />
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
