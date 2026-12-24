import { type SVGProps, useId } from 'react'

export interface DoorClosedLockedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unlocked and locked again: the shackle springs open, the door swings open on its hinges and is drawn shut, and the
// shackle clicks closed.
const css = `
.la-door-closed-locked .la-door-closed-locked__fx-edge { transform-box: view-box; transform-origin: 10px 12px; opacity: 0; }
.la-door-closed-locked .la-door-closed-locked__fx-top { transform-box: view-box; transform-origin: 17.325px 3.026px; opacity: 0; }
.la-door-closed-locked .la-door-closed-locked__fx-bottom { transform-box: view-box; transform-origin: 19px 21px; opacity: 0; }
.la-door-closed-locked .la-door-closed-locked__fx-cut-top { transform-box: view-box; transform-origin: 17.3px 3px; opacity: 0; }
.la-door-closed-locked .la-door-closed-locked__fx-cut-floor { transform-box: view-box; transform-origin: 18px 21px; opacity: 0; }
.la-door-closed-locked .la-door-closed-locked__shackle { transform-box: view-box; transform-origin: 20px 16px; }
.la-door-closed-locked:hover .la-door-closed-locked__fx-edge, .la-door-closed-locked.la-on .la-door-closed-locked__fx-edge { animation: la-door-closed-locked-fx-edge 1.2s both; }
.la-door-closed-locked:hover .la-door-closed-locked__fx-top, .la-door-closed-locked.la-on .la-door-closed-locked__fx-top { animation: la-door-closed-locked-fx-top 1.2s both; }
.la-door-closed-locked:hover .la-door-closed-locked__fx-bottom, .la-door-closed-locked.la-on .la-door-closed-locked__fx-bottom { animation: la-door-closed-locked-fx-bottom 1.2s both; }
.la-door-closed-locked:hover .la-door-closed-locked__fx-cut-top, .la-door-closed-locked.la-on .la-door-closed-locked__fx-cut-top { animation: la-door-closed-locked-fx-cut-top 1.2s both; }
.la-door-closed-locked:hover .la-door-closed-locked__fx-cut-floor, .la-door-closed-locked.la-on .la-door-closed-locked__fx-cut-floor { animation: la-door-closed-locked-fx-cut-floor 1.2s both; }
.la-door-closed-locked:hover .la-door-closed-locked__knob, .la-door-closed-locked.la-on .la-door-closed-locked__knob { animation: la-door-closed-locked-knob 1.2s both; }
.la-door-closed-locked:hover .la-door-closed-locked__shackle, .la-door-closed-locked.la-on .la-door-closed-locked__shackle { animation: la-door-closed-locked-shackle 1.2s both; }
.la-door-closed-locked:hover .la-door-closed-locked__lock, .la-door-closed-locked.la-on .la-door-closed-locked__lock { animation: la-door-closed-locked-lock 1.2s both; }
@keyframes la-door-closed-locked-fx-edge {
  0% { opacity: 0; transform: translateX(-5px) scaleY(0.9); animation-timing-function: steps(1, end); }
  11.67%, 14.17% { opacity: 1; transform: translateX(-5px) scaleY(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.67%, 49.17% { opacity: 1; transform: translateX(0.6px) scaleY(1.012); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78.33% { opacity: 1; transform: translateX(-5px) scaleY(0.9); animation-timing-function: steps(1, end); }
  78.42%, 100% { opacity: 0; transform: translateX(-5px) scaleY(0.9); }
}
@keyframes la-door-closed-locked-fx-top {
  0% { opacity: 0; transform: scaleX(1.813) skewY(-9.336deg); animation-timing-function: steps(1, end); }
  11.67%, 14.17% { opacity: 1; transform: scaleX(1.813) skewY(-9.336deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.67%, 49.17% { opacity: 1; transform: scaleX(0.903) skewY(1.13deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78.33% { opacity: 1; transform: scaleX(1.813) skewY(-9.336deg); animation-timing-function: steps(1, end); }
  78.42%, 100% { opacity: 0; transform: scaleX(1.813) skewY(-9.336deg); }
}
@keyframes la-door-closed-locked-fx-bottom {
  0% { opacity: 0; transform: scaleX(1.635) skewY(7.181deg); animation-timing-function: steps(1, end); }
  11.67%, 14.17% { opacity: 1; transform: scaleX(1.635) skewY(7.181deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.67%, 49.17% { opacity: 1; transform: scaleX(0.924) skewY(-0.866deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78.33% { opacity: 1; transform: scaleX(1.635) skewY(7.181deg); animation-timing-function: steps(1, end); }
  78.42%, 100% { opacity: 0; transform: scaleX(1.635) skewY(7.181deg); }
}
@keyframes la-door-closed-locked-fx-cut-top {
  0% { opacity: 0; transform: scaleX(1.685); animation-timing-function: steps(1, end); }
  11.67%, 14.17% { opacity: 1; transform: scaleX(1.685); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.67%, 49.17% { opacity: 1; transform: scaleX(0.918); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78.33% { opacity: 1; transform: scaleX(1.685); animation-timing-function: steps(1, end); }
  78.42%, 100% { opacity: 0; transform: scaleX(1.685); }
}
@keyframes la-door-closed-locked-fx-cut-floor {
  0% { opacity: 0; transform: scaleX(1.625); animation-timing-function: steps(1, end); }
  11.67%, 14.17% { opacity: 1; transform: scaleX(1.625); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.67%, 49.17% { opacity: 1; transform: scaleX(0.925); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78.33% { opacity: 1; transform: scaleX(1.625); animation-timing-function: steps(1, end); }
  78.42%, 100% { opacity: 0; transform: scaleX(1.625); }
}
@keyframes la-door-closed-locked-knob {
  0%, 14.17% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.67%, 49.17% { transform: translate(5.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78.33%, 100% { transform: none; }
}
@keyframes la-door-closed-locked-shackle {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.17%, 75% { transform: translateY(-1.2px) rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-door-closed-locked-lock {
  0%, 88.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.5% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99.17%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-door-closed-locked .la-door-closed-locked__fx-edge, .la-door-closed-locked .la-door-closed-locked__fx-top, .la-door-closed-locked .la-door-closed-locked__fx-bottom, .la-door-closed-locked .la-door-closed-locked__fx-cut-top, .la-door-closed-locked .la-door-closed-locked__fx-cut-floor, .la-door-closed-locked .la-door-closed-locked__knob, .la-door-closed-locked .la-door-closed-locked__shackle, .la-door-closed-locked .la-door-closed-locked__lock { animation: none !important; } }
`

export function DoorClosedLockedIcon({ size = 24, animate, className, ...props }: DoorClosedLockedIconProps) {
  const id = `la-door-closed-locked-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <mask id={`${id}-open`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-door-closed-locked__fx-cut-top" x="10" y="1" width="7.3" height="4" fill="#000" stroke="none" />
          <rect className="la-door-closed-locked__fx-cut-floor" x="10" y="19.5" width="8" height="3" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-clear`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect x="12.2" y="9" width="14" height="16" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-open)`}>
        <path d="M19 8V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
        <path d="M2 21h8" />
      </g>
      <g mask={`url(#${id}-clear)`}>
        <path className="la-door-closed-locked__fx-top" d="M17.325 3.026l-6.163-1.013" />
        <path className="la-door-closed-locked__fx-bottom" d="M19 21l-7.876.992" />
        <path className="la-door-closed-locked__fx-edge" d="M11.162 2.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992" />
      </g>
      <path className="la-door-closed-locked__knob" d="M9 12h.01" />
      <g className="la-door-closed-locked__lock">
        <path className="la-door-closed-locked__shackle" d="M20 16v-2a2 2 0 0 0-4 0v2" />
        <rect x="14" y="16" width="8" height="5" rx="1" />
      </g>
    </svg>
  )
}

export default DoorClosedLockedIcon
