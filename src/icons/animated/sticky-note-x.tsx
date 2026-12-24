import type { SVGProps } from 'react'

export interface StickyNoteXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Struck off: the X is taken back while two lines are written on the note, then it is struck again, one stroke and
// then the other, and each one wipes a line away.
const css = `
.la-sticky-note-x__fx-line-1, .la-sticky-note-x__fx-line-2 { opacity: 0; }
.la-sticky-note-x:hover .la-sticky-note-x__note, .la-sticky-note-x.la-on .la-sticky-note-x__note { animation: la-sticky-note-x-note .88s both; }
.la-sticky-note-x:hover .la-sticky-note-x__stroke-1, .la-sticky-note-x.la-on .la-sticky-note-x__stroke-1 { animation: la-sticky-note-x-stroke-1 .88s both, la-sticky-note-x-stroke-1-hide .88s steps(1, end) both; }
.la-sticky-note-x:hover .la-sticky-note-x__stroke-2, .la-sticky-note-x.la-on .la-sticky-note-x__stroke-2 { animation: la-sticky-note-x-stroke-2 .88s both, la-sticky-note-x-stroke-2-hide .88s steps(1, end) both; }
.la-sticky-note-x:hover .la-sticky-note-x__fx-line-1, .la-sticky-note-x.la-on .la-sticky-note-x__fx-line-1 { animation: la-sticky-note-x-fx-line-1 .88s both, la-sticky-note-x-fx-line-1-show .88s steps(1, end) both; }
.la-sticky-note-x:hover .la-sticky-note-x__fx-line-2, .la-sticky-note-x.la-on .la-sticky-note-x__fx-line-2 { animation: la-sticky-note-x-fx-line-2 .88s both, la-sticky-note-x-fx-line-2-show .88s steps(1, end) both; }
@keyframes la-sticky-note-x-note {
  0%, 70.455% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  77%, 79% { transform: translateY(1px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-sticky-note-x-stroke-1 {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.636% { stroke-dasharray: .05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  48.864% { stroke-dasharray: .05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55.682%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-sticky-note-x-stroke-1-hide {
  0% { opacity: 1; }
  13.636% { opacity: 0; }
  48.864%, 100% { opacity: 1; }
}
@keyframes la-sticky-note-x-stroke-2 {
  0%, 6.818% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.455% { stroke-dasharray: .05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.636% { stroke-dasharray: .05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.455%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-sticky-note-x-stroke-2-hide {
  0% { opacity: 1; }
  20.455% { opacity: 0; }
  63.636%, 100% { opacity: 1; }
}
@keyframes la-sticky-note-x-fx-line-1 {
  0%, 11.364% { stroke-dasharray: .15 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  26.136%, 55.682% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  69.318%, 100% { stroke-dasharray: .15 3; stroke-dashoffset: 0; }
}
@keyframes la-sticky-note-x-fx-line-1-show {
  0% { opacity: 0; }
  11.364% { opacity: 1; }
  69.318%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-x-fx-line-2 {
  0%, 22.727% { stroke-dasharray: .15 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  37.5%, 70.455% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  84.091%, 100% { stroke-dasharray: .15 3; stroke-dashoffset: 0; }
}
@keyframes la-sticky-note-x-fx-line-2-show {
  0% { opacity: 0; }
  22.727% { opacity: 1; }
  84.091%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sticky-note-x .la-sticky-note-x__note, .la-sticky-note-x .la-sticky-note-x__stroke-1, .la-sticky-note-x .la-sticky-note-x__stroke-2, .la-sticky-note-x .la-sticky-note-x__fx-line-1, .la-sticky-note-x .la-sticky-note-x__fx-line-2 { animation: none !important; } }
`

export function StickyNoteXIcon({ size = 24, animate, className, ...props }: StickyNoteXIconProps) {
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
      className={`la-sticky-note-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sticky-note-x__note">
        <path d="M21 12V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7" />
        <path d="M15 3v5a1 1 0 0 0 1 1h5" />
        <path className="la-sticky-note-x__fx-line-1" pathLength={1} d="M7.5 12.5H14" />
        <path className="la-sticky-note-x__fx-line-2" pathLength={1} d="M7.5 16.5h3.5" />
      </g>
      <path className="la-sticky-note-x__stroke-1" pathLength={1} d="m16 16 5 5" />
      <path className="la-sticky-note-x__stroke-2" pathLength={1} d="m21 16-5 5" />
    </svg>
  )
}

export default StickyNoteXIcon
